import assert from 'node:assert/strict'
import { test } from 'node:test'
import { access } from 'node:fs/promises'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const { TCM_CSC_MAX_SCORE, cscCorrectionRule } = await server.ssrLoadModule('/src/tcm-csc/test.ts')
  const { TCM_CSC_STEPS, buildTcmCscTestPages } = await server.ssrLoadModule('/src/tcm-csc/pages.ts')
  const { generateCscExercise, CSC_PLUS_AUDIO, CSC_MINUS_AUDIO } = await server.ssrLoadModule('/src/tcm-csc/items.ts')
  const { CSC_PROBLEM_BANK, CSC_DEFAULT_PROBLEMS, buildCscProblem, rollCscProblem } = await server.ssrLoadModule('/src/tcm-csc/problems.ts')
  const { recalculateCsc } = await server.ssrLoadModule('/src/tcm-csc/recalculate.ts')
  const { createRng } = await server.ssrLoadModule('/src/math/rng.ts')
  const { buildWorksheets } = await server.ssrLoadModule('/src/math/generate.ts')
  const { logiqueBankOptions, logiqueItemById } = await server.ssrLoadModule('/src/logique/generate.ts')
  const { cscAudioGroups, cscAudioPrompts } = await server.ssrLoadModule('/src/tcm-csc/audio.ts')
  const { mathAudioPrompts } = await server.ssrLoadModule('/src/math/audio-prompts.ts')
  const { tryGenerateTcmCfrItems } = await server.ssrLoadModule('/src/tcm-cfr/items.ts')
  const { recalcTpmLibreItem } = await server.ssrLoadModule('/src/tpm/libre-recalc.ts')
  const samples = Array.from({ length: 100 }, (_, seed) => new Map(TCM_CSC_STEPS.map((step) => [step.number, generateCscExercise(`tcm-csc-ex${String(step.number).padStart(2, '0')}`, step.count, seed + 1)])))
  await test('CSC test contains the 24 requested exercises, including the inserted ordering exercise', () => {
    const pages = buildTcmCscTestPages(), blocks = pages.flatMap((page) => [page, ...(page.extraBlocks ?? [])])
    assert.equal(TCM_CSC_MAX_SCORE, TCM_CSC_STEPS.reduce((total, step) => total + (step.number === 14 ? step.points : step.count * ('points' in step ? step.points : 1)), 0))
    assert.equal(blocks[0].exerciseType, 'tcm-csc-consignes')
    assert.deepEqual(blocks.slice(1).map((block) => block.exerciseNo), Array.from({ length: 24 }, (_, i) => i + 1))
    assert.equal(blocks.filter((block) => block.exerciseNo === 21).length, 1)
    assert.equal(blocks.slice(1).reduce((sum, block) => sum + (block.exerciseType === 'tcm-csc-ex14' ? block.pointsPerQuestion : block.count * block.pointsPerQuestion), 0), TCM_CSC_MAX_SCORE)
    assert.equal(TCM_CSC_MAX_SCORE, 100)
    const sheets=buildWorksheets(pages,77)
    const renderedBlocks = sheets.flatMap(sheet => sheet.blocks)
    for (const [number, points] of [[4, 1.5], [10, 2], [11, 2]]) {
      const block = renderedBlocks.find(block => block.exerciseIndex === number)
      assert.equal(block.items.length, 1)
      assert.equal(block.items[0].points ?? block.pointsPerQuestion, points)
      if (number !== 4) assert.match(cscCorrectionRule(block.exerciseType, points), /^2 points\./)
    }
    for (const number of [8, 9]) {
      const block = renderedBlocks.find(block => block.exerciseIndex === number)
      assert.equal(block.items.length, 4)
      assert.equal(block.pointsPerQuestion, 1.5)
      assert.equal(cscCorrectionRule(block.exerciseType, 1.5), '1,5 pt par ligne · −0,5 pt par erreur')
    }
    assert.equal(cscCorrectionRule('tcm-csc-ex14', 5), '1 pt par réponse. Marge d’erreur de ± 1 mm.')
    const patterns = renderedBlocks.find(block => block.exerciseIndex === 14)
    assert.equal(patterns.items.length * patterns.pointsPerQuestion, 3)
    assert.equal(cscCorrectionRule(patterns.exerciseType, patterns.pointsPerQuestion), '1,5 pt par réponse.')
    const problemLines = ['1 point pour le calcul', '0,5 point pour le résultat', '0,5 point pour la réponse']
    for (const number of [22, 23, 24]) assert.deepEqual(cscCorrectionRule(`tcm-csc-ex${number}`, 2).split('\n'), problemLines)
    assert.deepEqual(sheets.slice(1).map(sheet => sheet.blocks.map(block => Number(block.exerciseType.slice(-2)))), [
      [3], [1, 2], [18, 8], [12, 13], [4, 5], [6, 25, 7], [9, 16],
      [10], [11], [14, 15], [17], [19], [20], [22, 23], [24],
    ])
    assert.equal(sheets[4].blocks[1].instruction, 'Reproduisez la figure sur le grand quadrillage de droite.')
    const problemPage=number=>sheets.findIndex(sheet=>sheet.blocks.some(block=>block.exerciseIndex===number))
    assert.equal(problemPage(22),problemPage(23));assert.equal(problemPage(24),problemPage(23)+1)
    const oneDrawing = new Set([3, 14, 15, 17, 18, 19, 20])
    for (const sample of samples) for (const step of TCM_CSC_STEPS) assert.equal(sample.get(step.number).length, oneDrawing.has(step.number) ? 1 : step.count)
  })
  await test('CSC announces a fixed 100 points while the test scoring and other domains stay independent', async () => {
    const {generateTpmInformations}=await server.ssrLoadModule('/src/tpm/informations.ts')
    const score=(variant,points)=>generateTpmInformations(variant,points).find(item=>item.prompt==='consigne-1').theoryBlock.text
    for(const points of [1,82,150])assert.equal(score('tcm-csc',points),'Le score maximum est de 100 points.')
    assert.equal(score('tcm-cfr',42),'Le score maximum est de 42 points.')
    assert.equal(score('tpm',1),'Le score maximum est de 1 point.')
  })
  await test('five numbers and five spoken calculations stay within CSC bounds across 100 seeds', async () => {
    const assets = new Set()
    for (const sample of samples) {
      const numbers = sample.get(1)
      assert.equal(new Set(numbers.map((item) => item.answer)).size, 5)
      for (const item of numbers) { assert.ok(Number(item.answer) >= 1 && Number(item.answer) <= 100); assert.equal(item.audioParts[0], `/lib/audio/nombre/${item.answer}.mp3`); assets.add(item.audioParts[0]) }
      const operations = sample.get(2).map((item) => item.cscTask.operation)
      assert.ok(operations.filter((operation) => operation === '+').length >= 2)
      assert.ok(operations.filter((operation) => operation === '−').length >= 2)
      for (const item of sample.get(2)) {
        const { a, b, operation } = item.cscTask
        assert.equal(Number(item.answer), operation === '+' ? a + b : a - b)
        assert.ok(Number(item.answer) >= 0 && Number(item.answer) <= 100)
        assert.ok(item.audioParts.includes(operation === '+' ? CSC_PLUS_AUDIO : CSC_MINUS_AUDIO))
        assert.deepEqual(item.audioParts,[`/lib/audio/nombre/${a}.mp3`,operation === '+' ? CSC_PLUS_AUDIO : CSC_MINUS_AUDIO,`/lib/audio/nombre/${b}.mp3`])
        item.audioParts.forEach((src) => assets.add(src))
      }
    }
    const seen = new Set()
    for (let seed = 1; seed <= 500; seed++) {
      const operations = generateCscExercise('tcm-csc-ex02', 5, seed).map((item) => item.cscTask.operation)
      const plus = operations.filter((operation) => operation === '+').length
      assert.ok(plus === 2 || plus === 3)
      seen.add(operations.join(''))
    }
    assert.equal(seen.size, 20)
    for (const src of assets) await access(`public${src}`)
  })
  await test('the listening grid keeps one to one hundred in order and six audible targets', () => {
    for (const sample of samples) {
      const item = sample.get(3)[0], { numbers, heard } = item.cscTask
      assert.deepEqual(numbers, Array.from({ length: 100 }, (_, i) => i + 1))
      assert.equal(new Set(heard).size, 6); assert.ok(heard.every((n) => numbers.includes(n)))
      assert.equal(item.audioParts.filter((src) => src.endsWith('silence-6s.mp3')).length, 5)
    }
    const item = structuredClone(samples[0].get(3)[0]); item.cscTask.heard = [1, 2, 3, 4, 5]
    const edited = recalculateCsc(item, 'tcm-csc-ex03')
    assert.equal(edited.libreError, undefined); assert.equal(edited.answer, '1 ; 2 ; 3 ; 4 ; 5')
    const zero = structuredClone(samples[0].get(3)[0]); zero.cscTask.heard = [0, 1, 2, 3, 4]
    assert.match(recalculateCsc(zero, 'tcm-csc-ex03').libreError, /présents dans la grille/)
  })
  await test('sequence exercises contain six terms with four blanks, or eight terms with five blanks', () => {
    const placements = { 4: new Set(), 5: new Set() }
    for (const sample of samples) for (const exercise of [4, 5]) for (const item of sample.get(exercise)) {
      const values = item.sequence.map(Number), step = values[1] - values[0]
      assert.equal(values.length, exercise === 4 ? 6 : 8)
      assert.ok(values.every((n, i) => Number.isInteger(n) && n >= 0 && n <= 100 && (i === 0 || n - values[i - 1] === step)))
      assert.ok(step !== 0); assert.equal(item.blankIndexes.length, exercise === 4 ? 4 : 5)
      assert.deepEqual(item.blankIndexes, [...item.blankIndexes].sort((a, b) => a - b))
      const shown = values.map((_, i) => i).filter((i) => !item.blankIndexes.includes(i))
      assert.equal(shown.length, exercise === 4 ? 2 : 3)
      placements[exercise].add(shown.join(','))
      assert.equal(item.answer, item.blankIndexes.map((i) => item.sequence[i]).join(' ; '))
      assert.equal(Boolean(item.prompt), exercise === 4)
      if (exercise === 4) { assert.doesNotMatch(item.prompt,/aide/i); assert.equal(item.cscTask.kind,'sequence-hint'); assert.equal(item.cscTask.step,step) }
    }
    assert.ok(placements[4].size > 1 && ![...placements[4]].every((place) => place === '0,1'))
    assert.ok(placements[5].size > 1 && ![...placements[5]].every((place) => place === '0,1,2'))
  })
  await test('sorting contains integers only and ten comparisons balance the three signs', () => {
    for (const sample of samples) {
      for (const item of [...sample.get(6), ...sample.get(25)]) {
        assert.equal(new Set(item.sequence).size, 7)
        assert.ok(item.sequence.every((value) => /^\d+$/.test(value) && Number(value) <= 100))
        const sorted = item.sequence.map(Number).sort((a, b) => item.orderOp === '<' ? a - b : b - a)
        assert.equal(item.answer, sorted.join(` ${item.orderOp} `))
      }
      const paired = buildWorksheets(buildTcmCscTestPages(), sample === samples[0] ? 1 : 2).flatMap((sheet) => sheet.blocks).filter((block) => block.exerciseType === 'tcm-csc-ex06' || block.exerciseType === 'tcm-csc-ex25')
      if (sample === samples[0] || sample === samples[1]) {
        assert.equal(paired.length, 2)
        assert.notEqual(paired[0].items[0].orderOp, paired[1].items[0].orderOp)
        assert.notEqual(paired[0].instruction.includes('plus grand au plus petit'), paired[1].instruction.includes('plus grand au plus petit'))
      }
      for (const exercise of [7]) {
        const items = sample.get(exercise)
        assert.equal(items.length,10)
        assert.deepEqual(['<', '=', '>'].map(sign=>items.filter(item=>item.answer===sign).length).sort(),[3,3,4])
        for (const item of items) {
          const a = Number(item.left), b = Number(item.right)
          assert.ok([a, b].every((n) => Number.isInteger(n) && n >= 0 && n <= (exercise === 7 ? 100 : 999)))
          assert.equal(item.answer, a === b ? '=' : a < b ? '<' : '>')
        }
      }
      assert.deepEqual(sample.get(9).map((item) => item.prompt).sort(), ['+', '=', '−'].sort())
      assert.deepEqual(sample.get(9).map((item) => item.answer).sort(), ['plus','moins','égal'].sort())
    }
  })
  await test('posed columns group additions before subtractions and preserve the requested digit progression', () => {
    for (const sample of samples) for (const exercise of [10, 11]) sample.get(exercise).forEach((item, i) => {
      const perSign=sample.get(exercise).length/2
      assert.equal(item.op,i<perSign?'+':'−')
      assert.equal(Number(item.answer), item.op === '+' ? item.a + item.b : item.a - item.b)
      assert.ok([item.a, item.b].every((n) => Number.isInteger(n) && n >= 1 && n <= 999))
      const row = i%perSign, expectedDigits = exercise === 10 ? row === 3 ? 3 : 2 : row === 0 ? 2 : 3
      assert.equal(String(item.a).length, expectedDigits)
      assert.equal(String(item.b).length, exercise === 10 && row === 0 ? 1 : expectedDigits)
      assert.equal(Boolean(item.blankOperands), exercise === 11)
      for (const key of ['digitsA','digitsB','digitsResult','carries']) assert.equal(item[key].length,5)
      const edited = recalcTpmLibreItem({...item,a:35,b:12},`tcm-csc-ex${exercise}`)
      assert.equal(edited.digitsA.length,5); assert.equal(edited.digitsResult.length,5)
    })
  })
  await test('geometry retains source figures, four names, a single large counting frame and six coordinates', () => {
    for (const sample of samples) {
      const colors=sample.get(14)[0].cscTask.colors
      assert.equal(colors.length,3);assert.equal(new Set(colors).size,3);assert.ok(colors.every(color=>Number.isInteger(color)&&color>=0&&color<=3))
      assert.equal(sample.get(12)[0].cscTask.scale, 1); assert.equal(sample.get(13)[0].cscTask.scale, 2)
      for (const number of [12, 13]) assert.ok(sample.get(number)[0].symmetryFigure.polylines.length)
      const names = sample.get(17)[0]
      assert.equal(names.cscTask.figures.length, 4); assert.equal(new Set(names.cscTask.figures).size, 4); assert.equal(names.answer.split(' ; ').length, 4)
      assert.deepEqual([...names.cscTask.figures].sort(),['square','rectangle','circle','triangle'].sort())
      const count = sample.get(18)[0]
      assert.equal(count.cscTask.kind, 'large-count'); assert.equal(count.countIcons.tokens.filter((token) => token.kind === count.countIcons.targetKind).length, Number(count.answer))
      for (const number of [19, 20]) {
        const item = sample.get(number)[0]
        assert.equal(item.coordScene.marks.length, 6); assert.equal(item.coordQuestions.length, 6); assert.equal(item.cscTask.kind, 'coordinates-left')
        assert.equal(item.coordTask, number === 19 ? 'read' : 'place')
      }
      const segments = sample.get(14)[0]
      assert.equal(new Set(segments.segments.map((s) => s.mm)).size, 3)
      const values = segments.segments.map((s) => s.mm)
      assert.equal(segments.answer, `${String.fromCharCode(65 + values.indexOf(Math.max(...values)))} ; ${String.fromCharCode(65 + values.indexOf(Math.min(...values)))}`)
    }
  })
  await test('two distinct logic questions can be selected explicitly without altering their source bank', () => {
    for (const sample of samples) assert.equal(new Set(sample.get(16).map((item) => item.logique.id)).size, 2)
    const options = logiqueBankOptions('logique-suite-graphique'), original = structuredClone(options)
    for (const option of options) {
      const item = logiqueItemById('logique-suite-graphique', option.id, createRng(7))
      assert.equal(item.logique.id, option.id); assert.deepEqual(item.logique.stem, option.stem)
      assert.equal(item.answer, item.logique.choiceLabels[item.logique.correctIndex])
    }
    assert.deepEqual(logiqueBankOptions('logique-suite-graphique'), original)
  })
  await test('113 distinct problem templates preserve the original defaults and produce correct variable results', () => {
    assert.equal(CSC_PROBLEM_BANK.length, 113); assert.equal(new Set(CSC_PROBLEM_BANK.map((p) => p.id)).size, 113)
    assert.equal(CSC_PROBLEM_BANK.filter((p) => p.operation === '+').length, 52); assert.equal(CSC_PROBLEM_BANK.filter((p) => p.operation === '−').length, 51)
    assert.equal(CSC_PROBLEM_BANK.filter((p) => p.operation === '+−').length, 10)
    assert.deepEqual(CSC_DEFAULT_PROBLEMS.map((id) => { const p = CSC_PROBLEM_BANK.find((p) => p.id === id); return buildCscProblem(id, ...p.defaults).result }), [36, 37, 44])
    for (const template of CSC_PROBLEM_BANK) for (let seed = 0; seed < 20; seed++) {
      const p = rollCscProblem(template.id, createRng(seed + 1))
      assert.equal(p.result, template.operation === '−' ? p.a - p.b : p.a + p.b - (p.c ?? 0))
      assert.ok(p.result >= 0 && p.result <= 100); assert.ok(!/[{}]/.test(p.statement))
    }
    assert.throws(() => buildCscProblem('perles-patricia', 10, 11))
    assert.throws(() => buildCscProblem('unknown', 10, 5))
    assert.throws(() => buildCscProblem('perles-patricia', 3.5, 1))
    assert.throws(() => buildCscProblem('mixte-01', 10, 5, 16))
    assert.throws(() => buildCscProblem('mixte-01', 10, 5))
    assert.equal(buildCscProblem('mixte-01', 10, 5, 6).calculation, '10 + 5 − 6 = 9')
    const singular = buildCscProblem('addition-01', 21, 1)
    assert.match(singular.statement, /21 livres/); assert.match(singular.statement, /1 livre le mardi/)
  })
  await test('CSC problems alternate one addition and one subtraction while the last problem combines both', () => {
    const orders = new Set()
    for (const sample of samples) {
      const problems = [22, 23, 24].map(number => sample.get(number)[0])
      const variants = problems.map(({ cscTask }) => CSC_PROBLEM_BANK.find(({ id }) => id === cscTask.templateId))
      assert.deepEqual(variants.slice(0, 2).map(({ operation }) => operation).sort(), ['+', '−'])
      assert.equal(variants[2].operation, '+−')
      orders.add(variants[0].operation)
      const { a, b, c } = problems[2].cscTask
      const edited = recalculateCsc({ ...problems[2], cscTask: { ...problems[2].cscTask, c: c - 1 } }, 'tcm-csc-ex24')
      assert.equal(edited.calcAnswer, `${a} + ${b} − ${c - 1} = ${a + b - c + 1}`)
    }
    assert.equal(orders.size, 2)
    for (const number of [22, 23, 24]) {
      const variants = generateCscExercise(`tcm-csc-ex${number}`, 10, 42)
      assert.equal(new Set(variants.map(({ cscTask }) => cscTask.templateId)).size, 10)
    }
    const page = buildTcmCscTestPages().find(({ exerciseType }) => exerciseType === 'tcm-csc-ex22')
    page.extraBlocks[0].contentSeed = 34
    const [sheet] = buildWorksheets([page], 13)
    assert.match(sheet.blocks[0].items[0].calcAnswer, /−/)
    assert.match(sheet.blocks[1].items[0].calcAnswer, /\+/)
  })
  await test('free edits recompute answers and audio, while invalid tasks report an error instead of guessing', () => {
    const item = structuredClone(samples[0].get(2)[0]); item.answer = '999'; item.cscTask = { kind: 'calculation-audio', a: 21, b: 7, operation: '−' }
    const fixed = recalculateCsc(item, 'tcm-csc-ex02')
    assert.equal(fixed.answer, '14'); assert.ok(fixed.audioParts.includes(CSC_MINUS_AUDIO))
    const bad = recalculateCsc({ ...item, cscTask: { ...item.cscTask, b: 50 } }, 'tcm-csc-ex02')
    assert.ok(bad.libreError); assert.equal(bad.answer, '')
    const story = recalculateCsc({ layout: 'algebra', answer: 'stale', cscTask: { kind: 'problem', templateId: 'perles-patricia', a: 98, b: 54 } }, 'tcm-csc-ex24')
    assert.equal(story.answer, '44 perles'); assert.match(story.prompt, /98 perles/); assert.match(story.prompt, /54 perles/)
  })
  await test('the complete worksheet is deterministic, renews its numbers and groups three separately named audio exercises', () => {
    const pages = buildTcmCscTestPages(), before = structuredClone(pages)
    const first = buildWorksheets(pages, 21), again = buildWorksheets(pages, 21), next = buildWorksheets(pages, 22)
    assert.deepEqual(first, again); assert.notDeepEqual(first, next); assert.deepEqual(pages, before)
    const blocks = first.flatMap((sheet) => sheet.blocks)
    assert.equal(new Set(blocks.filter(block=>block.exerciseIndex>0).map(block=>block.exerciseIndex)).size,24)
    assert.ok(blocks.some((block) => block.exerciseIndex === 21))
    assert.deepEqual(cscAudioGroups(first).map((g) => [g.number, g.type, g.parts.length, g.name]), [
      [1, 3, 6, 'TCM-CSC_EXERCICE-01_ENTOURER.wav'],
      [2, 1, 5, 'TCM-CSC_EXERCICE-02_NOMBRES.wav'],
      [3, 2, 5, 'TCM-CSC_EXERCICE-03_CALCULS.wav'],
    ])
    const altered = structuredClone(first)
    for (const block of altered.flatMap(sheet=>sheet.blocks).filter(block=>block.exerciseType==='tcm-csc-ex02')) for (const item of block.items) item.audioParts.push(`/lib/audio/nombre/${item.answer}.mp3`)
    assert.deepEqual(cscAudioGroups(altered).find(group=>group.type===2).parts,cscAudioGroups(first).find(group=>group.type===2).parts,'The exported calculation never appends its result, including for a stale saved playlist.')
  })

  await test('CSC decomposition has two two-digit and two three-digit values, retaining CFR place-value rendering and legacy edits', () => {
    for (let seed=1;seed<=100;seed++) {
      const items=generateCscExercise('tcm-csc-ex08',4,seed)
      assert.equal(items.length,4)
      items.forEach((item,index)=>{
        const value=Number(item.prompt.replace(/['’\s]/g,''))
        assert.ok(index<2?value>=11&&value<=99:value>=101&&value<=999)
        assert.equal(item.placeParts.length,index<2?2:3)
        assert.equal(item.placeParts.map(Number).reduce((sum,n)=>sum+n,0),value)
      })
    }
    const item = generateCscExercise('tcm-csc-ex08',2,1)[0]
    const edited = recalculateCsc({...item,prompt:'4 070'},'tcm-csc-ex08')
    assert.deepEqual(edited.placeParts,['4000','0','70','0']); assert.equal(edited.answer,'4000 + 0 + 70 + 0')
    const small=recalculateCsc({...item,prompt:'57'},'tcm-csc-ex08')
    assert.deepEqual(small.labels,['dizaines','unités']);assert.deepEqual(small.placeParts,['50','7']);assert.equal(small.libreError,undefined)
    assert.ok(recalculateCsc({...item,prompt:'4,5'},'tcm-csc-ex08').libreError)
  })
  await test('connecting points use unique random letters and retain matching colored pairs in saved sheets', () => {
    const quadrants = Array.from({ length: 4 }, () => new Set())
    const pairings = new Set()
    let nonConsecutive = 0
    for (const sample of samples) {
      const item = sample.get(15)[0]
      const points = item.cscTask.points
      assert.equal(new Set(points.map(point => point.label)).size, points.length)
      assert(points.every(point => /^[A-Z]$/.test(point.label)))
      points.forEach((point, index) => {
        quadrants[index].add(`${point.x < 80}:${point.y < 40}`)
        for (const other of points.slice(index + 1)) {
          assert(Math.hypot(point.x - other.x, point.y - other.y) >= 16)
        }
      })
      const [a, b, c, d] = points.map(point => point.label)
      if (Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) > 1 &&
          Math.abs(c.charCodeAt(0) - d.charCodeAt(0)) > 1) nonConsecutive++
      assert.equal(item.answer, `${a} à ${b} en vert ; ${c} à ${d} en rouge`)
      pairings.add(item.answer)
      assert.equal(recalculateCsc(item, 'tcm-csc-ex15').libreError, undefined)
    }
    assert(quadrants.every(positions => positions.size === 4))
    assert(pairings.size > 90)
    assert(nonConsecutive > 70)

    const original = samples[0].get(15)[0]
    for (const labels of [['A', 'T', 'U', 'C'], ['A', 'B', 'C', 'D']]) {
      const item = { ...original, answer: '', cscTask: {
        ...original.cscTask, points: original.cscTask.points.map((point, i) => ({ ...point, label: labels[i] })),
      } }
      const answer = `${labels[0]} à ${labels[1]} en vert ; ${labels[2]} à ${labels[3]} en rouge`
      assert.equal(recalculateCsc(item, 'tcm-csc-ex15').answer, answer)
      const page = buildTcmCscTestPages().find(page => page.extraBlocks?.some(block => block.exerciseNo === 18))
      page.extraBlocks[0].libreItems = [item]
      const block = buildWorksheets([page], 77).flatMap(sheet => sheet.blocks).find(block => block.exerciseIndex === 18)
      assert.equal(block.items[0].answer, answer)
      assert.deepEqual(block.items[0].cscTask.points, item.cscTask.points)
    }
  })
  await test('large CSC column grids split across pages without losing questions, ordering, source offsets or operands', () => {
    const pages = buildTcmCscTestPages(), sheets = buildWorksheets(pages,77)
    const parts = sheets.flatMap(sheet=>sheet.blocks).filter(block=>block.exerciseType==='tcm-csc-ex10')
    assert.equal(parts.length,1)
    assert.deepEqual(parts.flatMap(block=>block.items),generateCscExercise('tcm-csc-ex10',8,77+pages.findIndex(page=>page.exerciseType==='tcm-csc-ex10')*7919))
    assert.equal(parts[0].items.length,8)
    assert.ok(parts[0].items.slice(0,4).every(item=>item.op==='+'));assert.ok(parts[0].items.slice(4).every(item=>item.op==='−'))
    const extended=structuredClone(pages);extended.find(page=>page.exerciseType==='tcm-csc-ex10').count=16
    const extra=buildWorksheets(extended,77).flatMap(sheet=>sheet.blocks).filter(block=>block.exerciseType==='tcm-csc-ex10')
    assert.deepEqual(extra.map(block=>block.itemOffset),[0,8]);assert.ok(extra.every(block=>block.items.length===8))
    for (const page of pages) for (const block of [page,...(page.extraBlocks??[])]) if (/ex(?:22|23|24)$/.test(block.exerciseType)) assert.deepEqual(block.problemDraftGrids,[true])
  })
  await test('screen audio exposes complete prompts without a result clip or a silence player',()=>{
    for(const sample of samples){
      const calculations=cscAudioPrompts('tcm-csc-ex02',sample.get(2))
      assert.equal(calculations.length,5)
      calculations.forEach((parts,index)=>assert.deepEqual(parts,sample.get(2)[index].audioParts))
      const numbers=cscAudioPrompts('tcm-csc-ex03',sample.get(3))
      assert.equal(numbers.length,6)
      assert.deepEqual(numbers,sample.get(3)[0].cscTask.heard.map(n=>[`/lib/audio/nombre/${n}.mp3`]))
      assert.ok(numbers.every(parts=>parts.length===1&&!parts[0].includes('silence')))
    }
    const stale=structuredClone(samples[0].get(2));stale.forEach(item=>item.audioParts.push(`/lib/audio/nombre/${item.answer}.mp3`))
    const before=structuredClone(stale),prompts=mathAudioPrompts({exerciseType:'tcm-csc-ex02',items:stale})
    assert.ok(prompts.every(parts=>parts.length===3));assert.deepEqual(stale,before)
    assert.throws(()=>cscAudioPrompts('tcm-csc-ex02',[{layout:'audio-dictation',answer:'7'}]))
    assert.throws(()=>cscAudioPrompts('tcm-csc-ex03',[{layout:'csc-task',answer:'7'}]))
    const cfr=tryGenerateTcmCfrItems('tcm-cfr-ex02',5,createRng(11),11)
    assert.deepEqual(mathAudioPrompts({exerciseType:'tcm-cfr-ex02',items:cfr}),cfr.map(item=>item.audioParts))
    assert.equal(cfr.length,5);assert.ok(cfr.every(item=>item.audioParts.length===3))
    assert.equal(mathAudioPrompts({exerciseType:'addition-ligne',items:[]}),undefined)
  })
} finally { await server.close() }
