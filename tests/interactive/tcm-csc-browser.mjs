import { generatorButton } from '../generator-controls.mjs'
import {gameControl} from './browser-actions.mjs'
import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { chromium } from 'playwright'

const base = 'http://127.0.0.1:5182'
const server = await createServer({ cacheDir: '/tmp/clairfle-csc-browser-vite', server: { host: '127.0.0.1', port: 5182, strictPort: true } })
await server.listen()
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined, args: ['--no-sandbox'] })
const errors = [], results = []
const button = (page, name) => gameControl(page,name)
const preview = (page) => page.locator('.sheet-stage:not(.print-only-sheets) .worksheet-sheet:visible').first()
function zipEntries(buffer) {
  const entries = []; let offset = 0
  while (buffer.readUInt32LE(offset) === 0x04034b50) {
    assert.equal(buffer.readUInt16LE(offset + 8), 0)
    const length = buffer.readUInt32LE(offset + 18), nameLength = buffer.readUInt16LE(offset + 26), extra = buffer.readUInt16LE(offset + 28)
    const name = buffer.toString('utf8', offset + 30, offset + 30 + nameLength), start = offset + 30 + nameLength + extra
    entries.push({ name, data: buffer.subarray(start, start + length) }); offset = start + length
  }
  return entries
}
async function checkGridEdges(page, grids) {
  let checked=0
  for(const grid of await grids.all()) {
    const cell=grid.locator('.digit-cell:not(.carry)').last()
    const style=await cell.evaluate(node=>{const s=getComputedStyle(node);return {right:s.borderRightWidth,bottom:s.borderBottomWidth,margin:s.margin}})
    assert.deepEqual(style,{right:'1px',bottom:'1px',margin:'0px'})
    const png=await cell.screenshot()
    const ink=await page.evaluate(async data=>{
      const image=new Image();image.src='data:image/png;base64,'+data;await image.decode()
      const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height
      const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0)
      const {width:w,height:h}=canvas,{data:p}=ctx.getImageData(0,0,w,h)
      const dark=(x,y)=>p[(y*w+x)*4]<230&&p[(y*w+x)*4+1]<230&&p[(y*w+x)*4+2]<230
      let bottom=0,right=0
      for(let x=2;x<w-2;x++)if(dark(x,h-1)||dark(x,h-2))bottom++
      for(let y=2;y<h-2;y++)if(dark(w-1,y)||dark(w-2,y))right++
      return {bottom:bottom/(w-4),right:right/(h-4)}
    },png.toString('base64'))
    assert.ok(ink.bottom>.95&&ink.right>.95,JSON.stringify(ink));checked++
  }
  return checked
}
async function checkPlayers(page, type, label, multipart) {
  const block=preview(page).locator(`[data-exercise-type="${type}"]`)
  const players=block.locator('.math-exercise-audios audio[aria-label^="Nombre"], .math-exercise-audios audio[aria-label^="Calcul"]')
  assert.equal(await players.count(),5)
  assert.equal(await block.locator('.exercise-heading-audio').count(),0)
  for(let index=0;index<5;index++) {
    const player=players.nth(index)
    const lettered=/^tcm-(?:csc-ex0[12]|cfr-ex0[12])$/.test(type)
    assert.equal(await player.getAttribute('aria-label'),`${label} ${lettered?String.fromCharCode(65+index):index+1}`)
    const parts=JSON.parse(await player.getAttribute('data-audio-parts'))
    assert.ok(parts.every(src=>!src.includes('silence')))
    if(lettered) assert.match(parts[0], new RegExp(`/lettre-${String.fromCharCode(97+index)}\\.mp3$`))
    if(multipart) { assert.equal(parts.length, lettered?4:3); assert.match(parts[lettered?2:1], /\/(?:plus|moins|fois)\.mp3$/) }
    else assert.equal(parts.length, lettered?2:1)
    await player.scrollIntoViewIfNeeded()
    if(parts.length>1) await player.evaluate(node=>new Promise((resolve,reject)=>{const check=()=>{if(node.readyState>=1&&node.src.startsWith('blob:'))resolve();else setTimeout(check,100)};setTimeout(()=>reject(new Error('Composed audio not ready')),30000);check()}))
  }
  await players.first().evaluate(async node=>{await node.play()})
  await page.waitForFunction(type=>{const audio=document.querySelector(`.sheet-stage:not(.print-only-sheets) [data-exercise-type="${type}"] audio[aria-label^="Nombre"],.sheet-stage:not(.print-only-sheets) [data-exercise-type="${type}"] audio[aria-label^="Calcul"]`);return audio?.currentTime>0.1},type)
  await players.first().evaluate(node=>node.pause())
}
async function setFont(page,value) {
  const slider=page.getByRole('slider',{name:'Taille du corps du texte',exact:true})
  await slider.press('Home')
  for(let n=10;n<value;n++)await slider.press('ArrowRight')
  assert.equal(await slider.inputValue(),String(value))
}
async function checkTypography(page,expected) {
  await page.getByText('Mise en page de la fiche',{exact:true}).click()
  const slider=page.getByRole('slider',{name:'Taille du corps du texte',exact:true})
  assert.equal(await slider.inputValue(),String(expected))
  const chrome=preview(page).locator('.doc-header,.doc-header *,.doc-footer,.doc-footer *')
  const fonts=()=>chrome.evaluateAll(nodes=>nodes.map(node=>({font:getComputedStyle(node).fontSize,line:getComputedStyle(node).lineHeight})))
  const before=await fonts(),body=preview(page).locator('.sheet-body').first()
  const original=await body.evaluate(node=>parseFloat(getComputedStyle(node).fontSize))
  for(const value of [24,10]) {
    await setFont(page,value)
    assert.deepEqual(await fonts(),before,'Headers and footers keep their type sizes')
    const size=await body.evaluate(node=>parseFloat(getComputedStyle(node).fontSize))
    assert.ok(Math.abs(size-original*value/expected)<.01)
  }
  await setFont(page,expected);await page.getByText('Mise en page de la fiche',{exact:true}).click()
}
try {
  await mkdir('docs/tcm-csc/screenshots', { recursive: true })
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
  let page = await context.newPage()
  page.on('pageerror', (error) => errors.push(error.message))
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  await page.goto(`${base}/generateur`)
  await generatorButton(page, 'Domaine').click({ timeout: 120000 })
  await page.getByRole('option', { name: 'TCM CSC', exact: true }).click()
  await page.getByLabel('Page 17', { exact: true }).waitFor()
  assert.match(await preview(page).innerText(), /24 exercices/)
  assert.equal(await page.getByRole('spinbutton', { name: 'Points par question de l’exercice sélectionné', exact: true }).count(), 0)
  console.log('CSC : test complet chargé depuis le menu Domaine.')
  await checkTypography(page,20)
  await page.getByText('Mise en page de la fiche',{exact:true}).click();await setFont(page,22);await page.getByText('Mise en page de la fiche',{exact:true}).click()
  await page.reload()
  await generatorButton(page, 'Domaine').click({timeout:120000});await page.getByRole('option',{name:'TCM CSC',exact:true}).click()
  await page.getByText('Mise en page de la fiche',{exact:true}).click();assert.equal(await page.getByRole('slider',{name:'Taille du corps du texte',exact:true}).inputValue(),'22');await setFont(page,20)
  await page.getByRole('radio',{name:/Paysage — double A5/}).click();await page.getByText('Mise en page de la fiche',{exact:true}).click()
  await checkTypography(page,20)
  await page.getByText('Mise en page de la fiche',{exact:true}).click();await page.getByRole('radio',{name:/Portrait A4/}).click();await page.getByText('Mise en page de la fiche',{exact:true}).click()
  results.push({typography:'CSC base size defaults to 20px; only body text changes at 10–24px; A4/A5 headers and footers stay fixed; custom CSC setting survives reload'})

  await page.getByLabel('Page 2', { exact: true }).click()
  await button(page,'Fiche élève (cliquer pour corrigé)').click()
  await checkPlayers(page,'tcm-csc-ex03','Nombre',false)
  await page.getByLabel('Page 3', { exact: true }).click()
  await checkPlayers(page,'tcm-csc-ex02','Calcul',true)
  await button(page,'Corrigé (cliquer pour fiche élève)').click()
  results.push({players:'CSC 2: five complete operand/operator/operand recordings, no result; CSC 3: five number recordings, no silence player; real playback verified'})

  await page.getByLabel('Page 2', { exact: true }).click()
  await preview(page).locator('.csc-number-grid').waitFor()
  assert.match(await preview(page).locator('[data-exercise-type="tcm-csc-ex03"] .exercise-instruction').innerText(), /Entourez les nombres que vous entendez/)
  assert.equal(await preview(page).locator('.csc-number-grid td').count(), 100)
  assert.equal(await preview(page).locator('.csc-number-grid tr').count(), 10)
  assert.equal((await preview(page).locator('.csc-number-grid td').first().textContent())?.trim(), '1')
  assert.equal((await preview(page).locator('.csc-number-grid td').last().textContent())?.trim(), '100')
  const gridCells = await preview(page).locator('.csc-number-grid td').evaluateAll(nodes=>nodes.map(node=>({width:node.getBoundingClientRect().width,height:node.getBoundingClientRect().height})))
  assert.ok(gridCells.every(cell=>Math.abs(cell.width-cell.height)<1))
  assert.equal(await preview(page).locator('.csc-number-grid td').first().evaluate(node=>getComputedStyle(node).fontWeight),'700')
  assert.equal(await preview(page).locator('.csc-heard').count(), 0)
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 120000 }), button(page, 'Télécharger tous les audios de la fiche').click()])
  assert.equal(download.suggestedFilename(), 'TCM-CSC_AUDIOS.zip')
  const entries = zipEntries(await readFile(await download.path()))
  assert.equal(entries.length, 3)
  const audio = entries.map(({ name, data }) => {
    assert.equal(data.toString('ascii', 0, 4), 'RIFF'); assert.equal(data.toString('ascii', 8, 12), 'WAVE')
    const seconds = data.readUInt32LE(40) / data.readUInt32LE(28)
    assert.ok(seconds > 24)
    return { name, seconds: Math.round(seconds * 10) / 10 }
  })
  results.push({ audio: 'three real decoded WAV files, five prompts each and six-second gaps', files: audio })
  console.log('CSC : trois pistes WAV décodées et téléchargées.')
  await page.getByRole('dialog',{name:'Préparation audio',exact:true}).getByRole('button',{name:'Fermer',exact:true}).click()

  await page.emulateMedia({ media: 'print' })
  await page.evaluate(async () => { for (const image of document.images) image.loading = 'eager'; await document.fonts.ready; await Promise.all([...document.images].map((image) => image.decode().catch(() => {}))) })
  const printed = page.locator('.print-only-sheets .worksheet-sheet')
  const pages = await printed.count()
  assert.ok(pages === 17 || pages === 34, `Unexpected print page count ${pages}`)
  const copiesCount=pages/17
  const bounds = await printed.evaluateAll((sheets) => sheets.map((sheet, i) => {
    const footer = sheet.querySelector('.doc-footer').getBoundingClientRect()
    const blocks = [...sheet.querySelectorAll('.exercise-block')].map((block) => ({ label: block.querySelector('.exercise-heading')?.textContent?.trim().slice(0, 90), bottom: block.getBoundingClientRect().bottom }))
    return { page: i + 1, footer: footer.top, blocks }
  }))
  const overflow = bounds.flatMap((sheet) => sheet.blocks.filter((block) => block.bottom > sheet.footer + 1).map((block) => ({ page: sheet.page, label: block.label, overflow: Math.round(block.bottom - sheet.footer) })))
  assert.deepEqual(overflow, [], 'Every printed exercise stays above its footer.')
  assert.equal(await printed.locator('.csc-copy').count(), copiesCount*2)
  const copies = await printed.locator('.csc-copy').evaluateAll(pairs => pairs.map(pair => [...pair.querySelectorAll('svg')].map(svg => {
    const scale = Number(svg.dataset.copyScale), figurePaths = [...svg.querySelectorAll('[data-copy-figure]')]
    const lines = [...svg.querySelectorAll('.csc-copy-grid')]
    const vertical = lines.filter(line => line.getAttribute('x1') === line.getAttribute('x2'))
    const rendered = svg.parentElement.querySelector('img.worksheet-diagram-png') ?? svg
    const cell = Number(vertical[1].getAttribute('x1')) - Number(vertical[0].getAttribute('x1'))
    return {
      cols: vertical.length - 1, rows: lines.length - vertical.length - 1, scale,
      cellMm: rendered.getBoundingClientRect().width * cell / svg.viewBox.baseVal.width * 25.4 / 96,
      paths: figurePaths.length, colors: figurePaths.map(path => getComputedStyle(path).stroke),
    }
  })))
  assert.deepEqual(copies[0].map((grid) => grid.scale), [1, 1]); assert.deepEqual(copies[1].map((grid) => grid.scale), [1, 2])
  for (const pair of copies.slice(0, 2)) {
    assert.ok(pair[0].paths > 0)
    assert.equal(pair[1].paths, 0)
    assert.equal(pair[1].cols, pair[0].cols)
    assert.equal(pair[1].rows, pair[0].rows)
  }
  for (const pair of copies) for (const grid of pair) {
    assert.ok(Math.abs(grid.cellMm - 4.6 * grid.scale) < .01)
    assert.ok(grid.colors.every(color => color !== 'rgb(24, 34, 56)' && color !== 'rgb(23, 78, 174)'))
  }
  if (pages === 34) for (const pair of copies.slice(2)) assert.ok(pair[0].paths > 0)
  const coords = await printed.locator('.coord-block.is-csc-left').evaluateAll((blocks) => blocks.map((block) => ({ questions: block.querySelectorAll('.coord-question').length, columns: getComputedStyle(block.querySelector('.coord-questions')).gridTemplateColumns.split(' ').length, side: block.querySelector('.coord-side').getBoundingClientRect().x, grid: block.querySelector('.coord-grid').getBoundingClientRect().x, gridWidth: block.querySelector('.coord-grid').getBoundingClientRect().width, legendRight:Math.max(...[...block.querySelectorAll('.coord-question')].map(node=>node.lastElementChild.getBoundingClientRect().right)), names:block.querySelectorAll('.coord-question-label').length, colors:[...new Set([...block.querySelectorAll('.coord-question-icon')].map(node=>getComputedStyle(node).color))], inline:[...block.querySelectorAll('.coord-question')].every(node=>{const icon=node.querySelector('.coord-question-icon').getBoundingClientRect(),pair=node.querySelector('.coord-pair,.coord-given,.filled-answer').getBoundingClientRect();return Math.abs((icon.y+icon.height/2)-(pair.y+pair.height/2))<3}) })))
  for (const coord of coords) { assert.equal(coord.questions, 6); assert.equal(coord.columns, 1); assert.ok(coord.side < coord.grid); assert.ok(Math.abs(coord.gridWidth-140*96/25.4)<1); assert.ok(coord.legendRight<=coord.grid-1,JSON.stringify(coord)); assert.equal(coord.names,0); assert.equal(coord.colors.length,6); assert.equal(coord.inline,true) }
  const frameHeight = await printed.locator('.is-csc-large .count-icons-frame').first().evaluate((node) => node.getBoundingClientRect().height)
  assert.ok(Math.abs(frameHeight - 97.5 * 96 / 25.4) < 1)
  assert.equal(await printed.locator('.csc-shape-row').count(), copiesCount*4)
  assert.equal(await printed.locator('.csc-length-table tbody tr').count(), copiesCount*2)
  const exercise = number=>printed.locator(`[data-exercise-type="tcm-csc-ex${String(number).padStart(2,'0')}"]`)
  for(const number of [1,2]) {
    assert.deepEqual(await exercise(number).first().locator('.item-number').allTextContents(),['A.','B.','C.','D.','E.'])
    assert.ok((await exercise(number).first().locator('.item-number').evaluateAll(nodes=>nodes.map(node=>({weight:Number(getComputedStyle(node).fontWeight),color:getComputedStyle(node).color})))).every(label=>label.weight>=700&&label.color!=='rgb(0, 0, 0)'))
  }
  if(copiesCount===2)for(const answer of await exercise(2).last().locator('.tcm-cfr-audio-dictation .answer-line-field').allTextContents())assert.match(answer,/\d+ [+−] \d+ = \d+/)
  const series=exercise(6).first()
  assert.equal(await series.locator('.tcf-audio-frame-head').count(),0)
  assert.equal(await series.locator('.exercise-item').count(),1)
  assert.equal(await series.evaluate(node=>!!node.closest('.worksheet-sheet').querySelector('[data-exercise-type="tcm-csc-ex25"]')&&!!node.closest('.worksheet-sheet').querySelector('[data-exercise-type="tcm-csc-ex07"]')),true)
  assert.equal(await exercise(4).locator('.exercise-item').count(),copiesCount*4)
  assert.equal(await exercise(5).locator('.exercise-item').count(),copiesCount*4)
  for(const number of [4,5]) {
    const centers=await exercise(number).locator('.exercise-item').evaluateAll(items=>items.map(item=>{const number=item.querySelector('.item-number').getBoundingClientRect(),box=item.querySelector('.sequence-term').getBoundingClientRect();return Math.abs(number.y+number.height/2-box.y-box.height/2)}))
    assert.ok(centers.every(delta=>delta<1),JSON.stringify(centers))
  }
  const boxes=await printed.locator('[data-exercise-type="tcm-csc-ex04"] .sequence-term,[data-exercise-type="tcm-csc-ex05"] .sequence-term').evaluateAll(nodes=>nodes.map(node=>({top:parseFloat(getComputedStyle(node).borderTopWidth),bottom:parseFloat(getComputedStyle(node).borderBottomWidth),left:parseFloat(getComputedStyle(node).borderLeftWidth)})))
  const squares=await printed.locator('[data-exercise-type="tcm-csc-ex04"] :is(.sequence-term,.csc-step-hint),[data-exercise-type="tcm-csc-ex05"] .sequence-term').evaluateAll(nodes=>nodes.map(node=>({w:node.getBoundingClientRect().width,h:node.getBoundingClientRect().height})))
  assert.ok(squares.every(box=>Math.abs(box.w-box.h)<.1&&Math.abs(box.w-squares[0].w)<.1),JSON.stringify(squares))
  assert.equal(boxes.length,copiesCount*56);assert.ok(boxes.every(box=>box.top>0&&box.top===box.bottom&&box.left===box.top))
  assert.equal(await exercise(7).locator('.exercise-item').count(),copiesCount*10)
  assert.match((await exercise(7).first().locator('.exercise-instruction').innerText()).replace(/\s+/g,' ').trim(),/Comparez les nombres et écrivez <, > ou =\./)
  assert.equal(await exercise(7).first().locator('.compare-choice').count(),0)
  assert.equal(await exercise(7).first().locator('.compare-write').count(),10)
  const hints=await exercise(4).locator('.csc-step-hint').evaluateAll(nodes=>nodes.map(node=>({text:node.textContent,border:parseFloat(getComputedStyle(node).borderWidth),hint:node.getBoundingClientRect().toJSON(),row:node.nextElementSibling.getBoundingClientRect().toJSON()})))
  for(const hint of hints){assert.match(hint.text,/^[+−]\d+$/);assert.ok(hint.border>0);assert.ok(hint.hint.right<=hint.row.x);assert.ok(Math.abs(hint.hint.y+hint.hint.height/2-hint.row.y-hint.row.height/2)<3)}
  assert.equal(await exercise(8).locator('.place-value-row').count(),copiesCount*4)
  const decomposition=await exercise(8).first().locator('.place-value-num').allTextContents()
  assert.equal(decomposition.length,4)
  results.push({decomposition:'Four questions: two between 11 and 99, then two between 101 and 999',values:decomposition})
  assert.equal(await exercise(9).locator('.op-name-row').count(),copiesCount*3)
  assert.deepEqual((await exercise(9).first().locator('.op-name-box').allTextContents()).sort(),['+','−','='].sort())
  const digitRows=await printed.locator('[data-exercise-type="tcm-csc-ex10"] .digit-row, [data-exercise-type="tcm-csc-ex11"] .digit-row').evaluateAll(rows=>rows.map(row=>({count:row.children.length,sizes:[...row.children].map(cell=>({w:cell.getBoundingClientRect().width,h:cell.getBoundingClientRect().height,carry:cell.classList.contains('carry')}))})))
  for(const number of [10,11]) {
    assert.equal(await exercise(number).locator('.item-number').count(),0)
    const sheets=await exercise(number).evaluateAll(blocks=>blocks.map(block=>({grids:block.querySelectorAll('.column-grid').length,groups:[...block.querySelectorAll('.csc-operation-group')].map(group=>group.querySelectorAll('.column-grid').length)})))
    assert.ok(sheets.every(sheet=>sheet.grids===(number===10?8:4)&&sheet.groups.length===2&&sheet.groups.every(count=>count===(number===10?4:2))),JSON.stringify(sheets))
  }
  for(const row of digitRows){assert.equal(row.count,5);for(const cell of row.sizes){assert.ok(Math.abs(cell.w-39)<1);assert.ok(Math.abs(cell.h-(cell.carry?25:39))<1)}}
  const spacing=await exercise(4).first().evaluate(node=>({rows:parseFloat(getComputedStyle(node.querySelector('.exercise-grid')).rowGap),numbers:parseFloat(getComputedStyle(node.querySelector('.sequence-row')).gap)}))
  assert.ok(Math.abs(spacing.rows-(2*96/25.4+10))<.1);assert.equal(spacing.numbers,16)
  const cscEdges=await checkGridEdges(page,exercise(10).first().locator('.column-grid'))+await checkGridEdges(page,exercise(11).first().locator('.column-grid'))
  const largeDigits=await exercise(10).first().locator('.digit-cell:not(.carry)').first().evaluate(node=>({font:parseFloat(getComputedStyle(node).fontSize),height:node.getBoundingClientRect().height}))
  assert.ok(Math.abs(largeDigits.font-28.05)<.01);assert.equal(largeDigits.height,39)
  const bottomClearance=await printed.locator('.csc-operation-group').evaluateAll(groups=>groups.map(group=>{const bottom=Math.max(...[...group.querySelectorAll('.column-grid')].map(grid=>grid.getBoundingClientRect().bottom));return group.getBoundingClientRect().bottom-bottom}))
  assert.ok(bottomClearance.every(gap=>gap>=25),JSON.stringify(bottomClearance))
  const calculation=await exercise(11).first().locator('.column-prompt').first().evaluate(node=>({size:parseFloat(getComputedStyle(node).fontSize),body:parseFloat(getComputedStyle(node.closest('.item-content')).fontSize),color:getComputedStyle(node).color}))
  assert.ok(Math.abs(calculation.size-1.5*calculation.body)<.1);assert.notEqual(calculation.color,'rgb(0, 0, 0)')
  const calculationCenters=await exercise(11).locator('.column-op').evaluateAll(nodes=>nodes.map(node=>{const prompt=node.querySelector('.column-prompt'),range=document.createRange();range.selectNodeContents(prompt);const text=range.getBoundingClientRect(),grid=node.querySelector('.digit-row').getBoundingClientRect();return {delta:Math.abs(text.x+text.width/2-grid.x-grid.width/2),align:getComputedStyle(prompt).textAlign}}))
  assert.ok(calculationCenters.every(value=>value.delta<1&&value.align==='center'),JSON.stringify(calculationCenters))
  assert.equal((await exercise(13).first().locator('.exercise-instruction').innerText()).trim(), 'Reproduisez la figure sur le grand quadrillage de droite.')
  assert.match((await exercise(12).first().locator('.exercise-instruction').innerText()).trim(),/Reproduisez la même figure sur le quadrillage de droite\./)
  assert.doesNotMatch(await exercise(13).first().innerText(),/un carré du modèle correspond/)
  assert.equal(await exercise(14).first().locator('.tcf-audio-frame-head').count(),0)
  assert.deepEqual(await exercise(14).first().locator('.csc-part-instruction').allTextContents(),['Mesurez les segments avec la règle.','Cochez la bonne réponse.'])
  assert.deepEqual(await exercise(14).first().locator('.csc-numbered-label').allTextContents(),['1.Quel est le plus long segment ?','2.Quel est le plus court segment ?'])
  const measured=await exercise(14).locator('.tcm-cfr-segment-line').evaluateAll(nodes=>nodes.map(node=>{const line=node.querySelector('line');return {mm:Number(node.getAttribute('data-length-mm')),length:line?line.getTotalLength():NaN}}))
  assert.ok(measured.every(line=>Math.abs(line.length-line.mm)<.6),'Measurable segments keep their exact physical lengths')
  const segmentColors=await exercise(14).first().locator('.tcm-cfr-segment-line line').evaluateAll(nodes=>nodes.map(node=>getComputedStyle(node).stroke))
  assert.equal(new Set(segmentColors).size,3)
  for (const diagram of await exercise(15).locator('.csc-connect').all()) {
    const labels = await diagram.locator('.csc-connect-letter').allTextContents()
    assert.equal(labels.length, 4)
    assert.equal(new Set(labels).size, 4)
    assert.deepEqual(await diagram.locator('.csc-connect-point').allTextContents(), labels)
  }
  const frames = await exercise(16).locator('.csc-logic-series').evaluateAll(nodes => nodes.map(node => {
    const head = node.querySelector('.tcf-audio-frame-head').getBoundingClientRect()
    const body = node.querySelector('.tcf-audio-frame-body')
    const content = body.getBoundingClientRect()
    return { border: parseFloat(getComputedStyle(node).borderWidth), padding: parseFloat(getComputedStyle(body).paddingTop),
      labelOnLeft: head.right <= content.left + 1 && Math.abs(head.top - content.top) < 1 }
  }))
  assert.equal(frames.length, copiesCount * 2)
  assert.ok(frames.every(frame => frame.border > 0 && frame.padding >= 9 && frame.labelOnLeft), JSON.stringify(frames))
  assert.deepEqual(await exercise(16).first().locator('.tcf-audio-frame-head').allTextContents(), ['1', '2'])
  assert.equal(await exercise(16).locator('.item-number').count(),0)
  for(const block of await exercise(17).locator('.csc-shape-names').all()){assert.equal(await block.evaluate(node=>getComputedStyle(node).flexDirection),'column');assert.equal(await block.locator('.answer-line-field').count(),4);assert.deepEqual(await block.locator('.csc-shape-num').allTextContents(),['1.','2.','3.','4.'])}
  assert.equal(await exercise(17).first().locator('.tcf-audio-frame-head').count(),0)
  assert.ok((await exercise(17).locator('.csc-shape-answer').evaluateAll(nodes=>nodes.map(node=>parseFloat(getComputedStyle(node).paddingTop)))).every(padding=>padding===12.5))
  const centered=await exercise(17).locator('.csc-name-figure').evaluateAll(nodes=>nodes.map(node=>{const frame=node.getBoundingClientRect(),svg=node.querySelector('svg').getBoundingClientRect();return Math.abs(frame.x+frame.width/2-svg.x-svg.width/2)}))
  assert.ok(centered.every(delta=>delta<1))
  assert.equal(await exercise(18).locator('.item-number').count(),0)
  const insidePadding=await exercise(18).locator('.count-icons-frame').evaluateAll(frames=>frames.map(frame=>{const bounds=frame.getBoundingClientRect(),style=getComputedStyle(frame);return {padding:[style.paddingTop,style.paddingRight,style.paddingBottom,style.paddingLeft],tokens:[...frame.querySelectorAll('.count-icon-token')].map(token=>{const r=token.getBoundingClientRect();return {left:r.left-bounds.left,right:bounds.right-r.right,top:r.top-bounds.top,bottom:bounds.bottom-r.bottom}})}}))
  for(const frame of insidePadding){assert.deepEqual(frame.padding,['25px','25px','25px','25px']);assert.ok(frame.tokens.every(t=>Object.values(t).every(gap=>gap>=24.9)),JSON.stringify(frame.tokens))}
  assert.equal(await exercise(18).first().locator('.count-icons-caption svg').count(),1)
  assert.match((await exercise(18).first().locator('.count-icons-caption').innerText()).trim(),/^Il y a\s*$/)
  assert.match(await exercise(18).first().locator('.csc-count-instruction').innerText(),/^Comptez les formes/)
  const countColors=await exercise(18).first().evaluate(node=>({target:getComputedStyle(node.querySelector('.csc-count-target')).color,tokens:[...new Set([...node.querySelectorAll('.count-icon-token')].map(token=>getComputedStyle(token).color))],captionPadding:parseFloat(getComputedStyle(node.querySelector('.count-icons-caption')).paddingTop)}))
  assert.notEqual(countColors.target,'rgb(0, 0, 0)');assert.deepEqual(countColors.tokens,['rgb(0, 0, 0)']);assert.equal(countColors.captionPadding,10)
  for(const number of [19,20]) {
    const details=await exercise(number).first().evaluate(node=>{
      const block=node.querySelector('.coord-block'),grid=node.querySelector('.coord-grid'),labels=[...grid.querySelectorAll('.axis-label')]
      const glyphs=[...node.querySelectorAll('.coord-question-icon')].map(icon=>{const legend=icon.querySelector('g').getBoundingClientRect(),shape=grid.querySelector(`[data-coord-shape="${icon.dataset.coordShape}"]`)?.getBoundingClientRect();return shape?{widthDelta:Math.abs(legend.width-shape.width),heightDelta:Math.abs(legend.height-shape.height)}:null})
      return {rightDelta:Math.abs(block.getBoundingClientRect().right-grid.getBoundingClientRect().right),gap:parseFloat(getComputedStyle(node.querySelector('.coord-questions')).rowGap),labels:labels.map(label=>({font:parseFloat(getComputedStyle(label).fontSize),weight:Number(getComputedStyle(label).fontWeight),color:getComputedStyle(label).fill})),glyphs}
    })
    assert.ok(details.rightDelta<1);assert.equal(details.gap,30);assert.equal(details.glyphs.length,6)
    for(const glyph of details.glyphs.filter(Boolean))assert.ok(glyph.widthDelta<.1&&glyph.heightDelta<.1,JSON.stringify(glyph))
    assert.ok(details.labels.every(label=>label.font>4&&label.weight>=700&&label.color!=='rgb(17, 17, 17)'))
  }
  assert.equal(await printed.locator('.csc-problem-text .draft-pad.with-grid').count(),copiesCount*3)
  const drafts=await printed.locator('.csc-problem-text .draft-pad').evaluateAll(nodes=>nodes.map(node=>{const box=node.getBoundingClientRect(),line=node.nextElementSibling;return {ratio:box.width/box.height,gap:parseFloat(getComputedStyle(line).marginTop),height:line.getBoundingClientRect().height}}))
  assert.ok(drafts.every(draft=>Math.abs(draft.ratio-4)<.01&&Math.abs(draft.gap-draft.height)<2),JSON.stringify(drafts))
  const lastProblemPage=await exercise(24).first().evaluate(node=>Number(node.closest('.worksheet-sheet').querySelector('.doc-footer-page').textContent.match(/Page (\d+)/)[1]))
  const busPage=await exercise(23).first().evaluate(node=>Number(node.closest('.worksheet-sheet').querySelector('.doc-footer-page').textContent.match(/Page (\d+)/)[1]))
  assert.equal(lastProblemPage,busPage+1)
  const pdf = await page.pdf({ path: 'docs/tcm-csc/tcm-csc-exemple.pdf', preferCSSPageSize: true, printBackground: true })
  assert.equal([...pdf.toString('latin1').matchAll(/\/Type\s*\/Page\b/g)].length, pages)
  results.push({ print: `${pages} portrait A4 pages; no exercise crosses its footer`, revisions:'20px CSC base body setting; fixed A4/A5 header/footer typography; bold A–E audio lines; equally sized square hint, number and answer boxes; Series 1/2 ordering next to exercise 7; new comparison instruction; 28.05px operation digits (-15%) in fixed 39px cells; exercise 11 calculations centered over the five digit columns excluding the sign gutter',gridEdges:{csc:cscEdges,check:'bottom and right strokes cover over 95% of the last cell in print-media screenshots; one-pixel borders, no negative margin'}, copies: '4.6mm model squares and 9.2mm enlargement squares with equal row and column counts; target figures hidden in student copies', geometry: 'Part 1/2 measuring frames preserve physical lengths; point zone with one instruction; Series 1/2 logic frames; Form 1–4 centered in 2x2 frames with 12.5px response padding and 15px below the answer; counting frame padded by 25px on all four sides with every rotated shape inside the padding; right-aligned coordinate grid, bold colored axes, same-size legend glyphs and 30px row gaps; double-height problem drafts and response spacing, exercise 24 on the next page' })
  console.log('CSC : impression et géométrie vérifiées.')
  await page.close()
  page = await context.newPage()
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(`${base}/generateur`)
  await generatorButton(page, 'Domaine').click({ timeout: 120000 })
  await page.getByRole('option', { name: 'TCM CSC', exact: true }).click()

  for(const pageNumber of [16,17]){
    await page.getByLabel(`Page ${pageNumber}`,{exact:true}).click()
    const axisEditor=page.getByRole('complementary',{name:'Paramètres de l’activité',exact:true})
    for(const xDirection of ['left-to-right','right-to-left'])for(const yDirection of ['bottom-to-top','top-to-bottom']){
      await axisEditor.getByLabel('Sens de l’axe horizontal',{exact:true}).selectOption(xDirection)
      await axisEditor.getByLabel('Sens de l’axe vertical',{exact:true}).selectOption(yDirection)
      await button(page,'Valider les changements').click()
      const grid=preview(page).locator('.coord-grid')
      assert.equal(await grid.getAttribute('data-column-direction'),xDirection==='right-to-left'?'rtl':'ltr')
      assert.equal(await grid.getAttribute('data-row-direction'),yDirection==='top-to-bottom'?'top-down':'bottom-up')
      const rowNumbers=await grid.locator('[data-axis="y"]').evaluateAll(labels=>labels.map(node=>({x:Number(node.getAttribute('x')),anchor:node.getAttribute('text-anchor')})))
      assert.ok(rowNumbers.every(label=>label.x===133&&label.anchor==='start'))
    }
    assert.equal(await axisEditor.getByLabel('Sens de l’axe horizontal',{exact:true}).inputValue(),'right-to-left')
    assert.equal(await axisEditor.getByLabel('Sens de l’axe vertical',{exact:true}).inputValue(),'top-to-bottom')
  }
  results.push({axes:'Both coordinate exercises expose independent horizontal and vertical directions in free mode; all four choices render and survive validation/reopening; row numbers stay on the right'})

  await page.getByLabel('Page 9', { exact: true }).click()
  const editor = page.getByRole('complementary', { name: 'Paramètres de l’activité', exact: true })
  const logic = editor.getByLabel('Choisir la suite graphique', { exact: true }).first()
  await logic.waitFor()
  const choices = await logic.locator('option').evaluateAll((options) => options.map((option) => option.value))
  const previous = await logic.inputValue(), selected = choices.find((value) => value !== previous)
  await logic.selectOption(selected)
  await button(page, 'Valider les changements').click()
  const current = await logic.inputValue(); assert.equal(current, selected)
  await page.getByLabel('Page 16', { exact: true }).click()
  const pads=preview(page).locator('.csc-problem-text .draft-pad')
  assert.equal(await pads.count(),2);assert.match(await pads.first().getAttribute('class'),/with-grid/)
  await preview(page).getByRole('button',{name:'Grille',exact:true}).first().click()
  assert.match(await pads.first().getAttribute('class'),/plain/)
  await preview(page).getByRole('button',{name:'Sans',exact:true}).first().click()
  assert.match(await pads.first().getAttribute('class'),/with-grid/)
  const problem = editor.getByLabel('Choisir le problème', { exact: true })
  await problem.waitFor(); assert.equal(await problem.locator('option').count(), 103)
  assert.match(await problem.inputValue(), /^(addition|soustraction)-\d{2}$/)
  await problem.selectOption('soustraction-01')
  await editor.getByLabel('Premier nombre', { exact: true }).fill('98'); await editor.getByLabel('Premier nombre', { exact: true }).blur()
  await editor.getByLabel('Deuxième nombre', { exact: true }).fill('54'); await editor.getByLabel('Deuxième nombre', { exact: true }).blur()
  await button(page, 'Valider les changements').click()
  assert.match(await preview(page).locator('.csc-problem-text').first().innerText(), /98 livres/)
  await button(page, 'Fiche élève (cliquer pour corrigé)').click()
  assert.match(await preview(page).locator('.csc-problem-text').first().innerText(), /44 livres/)
  await preview(page).screenshot({ path: 'docs/tcm-csc/screenshots/problemes-corriges.png' })
  results.push({ freeMode: 'source logic question selectable; 103 problem contexts available; changing to subtraction with 98 and 54 recomputes 44 books after validation', numbering: 'continuous numbering from 1 to 24; exercises 22, 23 and 24 kept' })
  await generatorButton(page, 'Domaine').click()
  await page.getByRole('option',{name:'TCM CFR',exact:true}).click()
  await page.getByLabel('Page 1',{exact:true}).click();await checkTypography(page,20)
  await page.getByLabel('Page 2',{exact:true}).click()
  await button(page,'Fiche élève (cliquer pour corrigé)').click()
  await checkPlayers(page,'tcm-cfr-ex02','Calcul',true)
  await page.emulateMedia({media:'print'})
  const cfrPrinted=page.locator('.print-only-sheets .worksheet-sheet')
  for(const number of ['01','02'])assert.deepEqual(await cfrPrinted.locator(`[data-exercise-type="tcm-cfr-ex${number}"]`).first().locator('.item-number').allTextContents(),['A.','B.','C.','D.','E.'])
  for(const answer of await cfrPrinted.locator('[data-exercise-type="tcm-cfr-ex02"]').last().locator('.tcm-cfr-audio-dictation .answer-line-field').allTextContents())assert.match(answer.replace(/\s+/g,''),/^\d+$/,'CFR still asks for the product, with no change to its exercise')
  const cfrGrid=cfrPrinted.locator('[data-exercise-type="tcm-cfr-ex07"] .column-grid, [data-exercise-type="tcm-cfr-ex08"] .column-grid')
  const cfrEdges=await checkGridEdges(page,cfrGrid)
  assert.ok(cfrEdges>=8)
  await page.pdf({path:'docs/tcm-csc/tcm-cfr-grilles-exemple.pdf',preferCSSPageSize:true,printBackground:true,pageRanges:'4'})
  results.push({cfr:'five whole multiplication recordings with real playback; A–E on number/multiplication lines and player labels; exercise values and numeric product corrections retained; fixed header/footer typography',gridEdges:{cfr:cfrEdges,check:'bottom and right strokes cover over 95% of the last cell in print-media screenshots'}})
  assert.deepEqual(errors, [])
  await writeFile('docs/tcm-csc/browser-results.json', JSON.stringify({ results, errors }, null, 2) + '\n')
  console.log(JSON.stringify(results, null, 2))
  await context.close()
} finally { await browser.close(); await server.close() }
