import { isLogistiqueDomain } from '@/logistique/catalog'
import { logistiqueQuestionImages } from '@/logistique/question-images'
import {phraseSentence,syntaxModel,interrogativePrefix} from '@/francais/phrase-forms'
import { buildPage } from '@/math/generate'
import { createRng, shuffle, PAGE_SEED_STEP } from '@/math/rng'
import type { FicheRecipe } from '@/fiches/recipe'
import type { MathItem, WorksheetBlock } from '@/math/types'
import type { TcfCadreQuestion, TcfSheetItem } from '@/tcf/types'
import type { Choice, Game, Question } from './types'
import { canonicalJson, deriveSeed, hash } from './seeds'
import { adaptSourceItem } from './source-adapters'
import { verifiedCscMath } from './csc-math'
import { verifiedNumericAudio } from './audio-math'
import { adaptNumeracy } from './numeracy'
import { verifiedWrittenArithmetic } from './written-arithmetic'
import { decimalChoices } from './decimal-choices'
import { verifiedFractions, fractionChoices } from './fractions'
import { readFractionFigure } from './read-fraction-figure'
import { adaptOrdering } from './ordering'
import { verifiedGeometry } from './geometry'
import { adaptRecognition } from './recognition'
import { adaptPrintablePairs } from './printable-pairs'
import { adaptPrintableDecks } from './printable-decks'
import { adaptPrintableRiddles } from './printable-riddles'
import { sourceTranscript } from './transcripts'
import { GRAMMAR_CO_BANK } from '@/grammaire/exercises/co-bank'
import { adaptWordClassification } from './word-classification'
import { adaptGuidedOral } from './guided-oral'
import { adaptLogistics } from './logistics'
import {PHRASE_COLORS} from '@/francais/phrase-banks'
import {MAX_PHRASE_IMAGE_CLUES} from '@/francais/phrase-images'
export { hash } from './seeds'
const normalized = (s: string) =>
  s
    .normalize('NFKC')
    .replace(/[\s\u202f]/g, '')
    .toLowerCase()
const numeric = (s: string) =>
  Number(s.replace(/[\s\u202f]/g, '').replace(',', '.'))

/** Integer distractors only: deterministic, unique, bounded and verified. */
export function numberChoices(
  value: number,
  seed: number,
  unit = '',
  distractors?: number[],
): { choices: Choice[]; correctId: string } {
  if (!Number.isSafeInteger(value))
    throw new Error('Réponse numérique non entière')
  const candidates = [
    value,
    ...(distractors ?? [
      value + 1,
      value - 1,
      value + 10,
      value - 10,
      value + 100,
    ]),
  ]
  const distinct = [...new Set(candidates)].filter(
    (n) => Number.isSafeInteger(n) && (value < 0 || n >= 0),
  )
  const rng = createRng(seed)
  const ordered = shuffle(rng, [value, ...shuffle(rng, distinct.filter((n) => n !== value)).slice(0, 5)])
  return {
    choices: ordered.map((n) => ({
      id: `n${n}`,
      text: `${n.toLocaleString('fr-CH')}${unit ? ` ${unit}` : ''}`,
    })),
    correctId: `n${value}`,
  }
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object'
    ? (value as Record<string, unknown>)
    : {}
}
export function convertRecipe(
  recipe: FicheRecipe,
  title = 'Séance collective',
  handleWorkshop?: (block: WorksheetBlock, page: number, index: number) => boolean,
): Game {
  const game: Game = {
    id: `g${hash(canonicalJson(recipe))}`,
    seed: recipe.seed,
    title,
    questions: [],
    corrections: {},
    issues: [],
  }
  if (recipe.bookKind) {
    game.issues.push({
      source: 'Dossier complet',
      reason:
        'Les livres complets ne sont pas encore convertis. Ouvrez une fiche individuelle pour jouer.',
    })
    return game
  }
  let exerciseNo = 1
  recipe.pages.forEach((config, pageIndex) => {
    try {
      // Same source seed as buildWorksheets; convert before its print pagination.
      const page = buildPage(
        config,
        recipe.seed + pageIndex * PAGE_SEED_STEP,
        exerciseNo,
        recipe.seed,
        recipe.evalMode,
      )
      exerciseNo += page.blocks.length
      page.blocks.forEach((block, blockIndex) => {
        if (handleWorkshop?.(block, pageIndex, blockIndex)) return
        const support = block.items.find((i) => i.tcf?.kind === 'support')?.tcf
        const exercise =
          support?.kind === 'support' ? support.exercise : undefined
        const media = record(exercise?.support)
        const context =
          typeof media.texte === 'string' ? media.texte : block.document?.text
        const sharedAudio =
          typeof media.audio === 'string'
            ? media.audio
            : block.document?.audioSrc
        const pairSeed=(item:number,part:number)=>deriveSeed({originalSeed:recipe.seed,sourceKey:canonicalJson({page:pageIndex,block:blockIndex,item,part,exerciseType:block.exerciseType}),purpose:'distractors'})
        const pairImage=(src:string)=>recipe.imageOverrides?.[src]??src
        const printablePairs=adaptPrintablePairs(block.items,block.exerciseType,pairSeed,pairImage)??adaptPrintableDecks(block.items,block.exerciseType,pairSeed,pairImage)
        const printableRiddles=adaptPrintableRiddles(block.items,block.exerciseType,
          (item,part)=>deriveSeed({originalSeed:recipe.seed,sourceKey:canonicalJson({page:pageIndex,block:blockIndex,item,part,exerciseType:block.exerciseType}),purpose:'distractors'}))
        block.items.forEach((item, itemIndex) => {
          const statementAudio = item.grammarCoTrueFalse && item.audioSrc
          const transcriptSupport = statementAudio
            ? GRAMMAR_CO_BANK.find(({ exercise: co }) =>
              co.support.audio === statementAudio || co.support.audios?.includes(statementAudio))?.exercise.support
            : exercise?.competence === 'CO' ? exercise.support : undefined
          const base = (part = 0): Question => ({
            id: `p${pageIndex}b${blockIndex}i${itemIndex}s${part}-${hash(`${recipe.seed}:${block.exerciseType}:${canonicalJson(item)}`)}`,
            source: {
              page: pageIndex,
              block: blockIndex,
              item: itemIndex,
              part,
              exerciseType: block.exerciseType,
            },
            title: block.title,
            instruction: block.instruction,
            prompt: item.prompt ?? '',
            context,
            audio: item.audioSrc ?? sharedAudio,
            images: [],
            choices: [],
            mode: 'choice',
            compatibility: 'auto',
          })
          const reject = (reason: string) =>
            game.issues.push({
              source: `${pageIndex + 1}/${blockIndex + 1}/${itemIndex + 1} ${block.exerciseType}`,
              reason,
            })
          const add = (q: Question, text: string, choiceId?: string) => {
            if (!q.prompt.trim()) {
              reject('Énoncé absent : adaptation nécessaire.')
              return
            }
            if (
              q.mode === 'choice' &&
              (q.choices.length < 2 ||
                q.choices.length > 6 ||
                q.choices.some((c) => !c.text.trim() && !c.image) ||
                new Set(
                  q.choices.map(
                    (c) => `${normalized(c.text)}|${c.image ?? ''}`,
                  ),
                ).size !== q.choices.length ||
                !choiceId ||
                !q.choices.some((c) => c.id === choiceId))
            ) {
              reject('Il faut 2 à 6 choix et une seule réponse vérifiée.')
              return
            }
            const image = (src: string) => recipe.imageOverrides?.[src] ?? src
            q.images = q.images.map(image)
            if(q.phraseImages)q.phraseImages=q.phraseImages.map(clue=>({...clue,...(clue.imageSrc?{imageSrc:image(clue.imageSrc)}:{})}))
            q.choices = q.choices.map((c) => ({
              ...c,
              image: c.image ? image(c.image) : undefined,
            }))
            game.questions.push(q)
            const transcript = transcriptSupport ? sourceTranscript(record(transcriptSupport), q.audio, q.audioParts) : undefined
            game.corrections[q.id] = { text, choiceId, ...(transcript ? { transcript } : {}) }
          }
          const tcfQuestion = (
            t:
              | Extract<TcfSheetItem, { kind: 'qcm' | 'lignes' }>
              | TcfCadreQuestion,
            part = 0,
            audio?: string,
          ) => {
            const q = base(part)
            q.prompt = t.enonce
            q.audio =
              audio ?? ('audioSrc' in t ? t.audioSrc : undefined) ?? q.audio
            q.images = [...(t.image ? [t.image] : []), ...(t.images ?? [])]
            // The paper form can be "write" while the bank still supplies a real
            // image QCM. Preserve those images instead of turning them into text.
            const variant =
              t.formSelect?.variants.qcm_image ??
              (t.kind === 'lignes'
                ? t.formSelect?.variants.qcm_texte
                : undefined)
            const options =
              variant?.choix ?? (t.kind === 'qcm' ? t.choix : undefined)
            if (options) {
              if (options.filter((c) => c.correct).length !== 1) {
                reject('QCM sans réponse unique.')
                return
              }
              q.choices = options.map((c, i) => ({
                id: `c${i}`,
                text: c.texte ?? '',
                image: c.image,
              }))
              const index = options.findIndex((c) => c.correct)
              add(q, options[index]?.texte ?? '', `c${index}`)
            } else {
              q.mode = 'oral'
              q.compatibility = 'teacher-led'
              add(
                q,
                ('reponseModele' in t ? t.reponseModele : undefined) ??
                  item.answer ??
                  'Évaluation orale par l’enseignant.',
              )
            }
          }
          if (item.libreError) {
            reject(item.libreError)
            return
          }
          const pairs=printablePairs?.get(itemIndex)
          if(pairs){
            pairs.issues.forEach(reject)
            for(const entry of pairs.items){
              const q=base(entry.part)
              q.prompt='Quel mot correspond à cette image ?';q.instruction='Choisis le mot associé à l’image.'
              q.images=[entry.image];q.choices=entry.choices;q.mode=entry.teacherLed?'oral':'choice'
              q.compatibility=entry.teacherLed?'teacher-led':'assisted'
              if(entry.group)q.matchingGroup={groupId:`pairs-p${pageIndex}b${blockIndex}i${itemIndex}g${entry.group.number}`, ...entry.group}
              add(q,entry.model,entry.correctId)
            }
            return
          }
          const riddles = printableRiddles?.get(itemIndex)
          if (riddles) {
            riddles.issues.forEach(reject)
            for (const entry of riddles.items) {
              const q = base(entry.part)
              q.prompt = entry.prompt; q.instruction = entry.instruction; q.choices = entry.choices
              q.mode = entry.teacherLed ? 'oral' : 'choice'
              q.compatibility = entry.teacherLed ? 'teacher-led' : 'assisted'
              add(q, entry.model, entry.correctId)
            }
            return
          }
          if(item.layout==='phrase-svc'){
            if(!item.tokens?.length){reject('Phrase S-V-C absente.');return}
            const q=base();q.mode='oral';q.compatibility='teacher-led';q.prompt=phraseSentence(item.tokens,item.phraseQuestion,!!item.phraseQuestionForm);q.instruction='Entourez le sujet et soulignez le verbe.';add(q,syntaxModel(item.tokens));return
          }
          if(item.layout==='phrase-images'){
            const clues=item.phraseImages
            if(!Array.isArray(clues)||clues.length<2||clues.length>MAX_PHRASE_IMAGE_CLUES||clues.some(clue=>!clue||!Object.hasOwn(PHRASE_COLORS,clue.category)||typeof clue.label!=='string'||!clue.label.trim()||clue.label.length>200||clue.imageSrc!==undefined&&(typeof clue.imageSrc!=='string'||!clue.imageSrc.trim()))||!clues.some(clue=>clue.imageSrc)){
              reject('Vérifiez les images, indices et catégories de cette phrase.');return
            }
            const q=base();q.mode='oral';q.compatibility='teacher-led';q.prompt='Écrivez une phrase à partir des images.'
            q.phraseImages=clues.map(({category,label,imageSrc})=>({category,label,...(imageSrc?{imageSrc}:{})}))
            q.phraseImageLabels=item.phraseImageLabels===true;q.phraseImageShownCategories=item.phraseImageShownCategories;if(item.phraseQuestion&&!item.phraseQuestionForm)q.phraseImagePrefix=interrogativePrefix(item.tokens??[]);q.images=clues.flatMap(clue=>clue.imageSrc?[clue.imageSrc]:[])
            add(q,item.responseAnswer??item.answer??'Aucun exemple fourni. L’enseignant apprécie la phrase.');return
          }
          const ordering = adaptOrdering(item, (part) => deriveSeed({ originalSeed: recipe.seed, sourceKey: base(part).id, purpose: 'distractors' }))
          if (ordering) {
            ordering.issues.forEach(reject)
            ordering.items.forEach((entry) => {
              const q = base(entry.part)
              q.prompt = entry.prompt
              q.context = [q.context, entry.context].filter(Boolean).join('\n\n')
              q.choices = entry.choices
              add(q, entry.model, entry.correctId)
            })
            return
          }
          const fractionFigure = readFractionFigure(item, block.exerciseType, deriveSeed({ originalSeed: recipe.seed, sourceKey: base().id, purpose: 'distractors' }))
          if (fractionFigure) {
            if ('reason' in fractionFigure) { reject(fractionFigure.reason); return }
            const q = base()
            q.prompt = 'Quelle fraction est coloriée ?'
            q.instruction = 'Observe la figure et choisis la fraction correspondante.'
            q.fractionFigure = fractionFigure.figure
            q.choices = fractionFigure.choices
            q.compatibility = 'assisted'
            add(q, fractionFigure.model, fractionFigure.correctId)
            return
          }
          const fractions = verifiedFractions(item, block.exerciseType)
          if (fractions) {
            if ('reason' in fractions) { reject(fractions.reason); return }
            const q = base()
            q.prompt = fractions.prompt
            q.compatibility = 'assisted'
            const choices = fractionChoices(fractions.value, fractions.correctText, deriveSeed({ originalSeed: recipe.seed, sourceKey: q.id, purpose: 'distractors' }), fractions.integer, fractions.distractors)
            q.choices = choices.choices
            add(q, fractions.model, choices.correctId)
            return
          }
          const numeracy = adaptNumeracy(item, (part) => deriveSeed({ originalSeed: recipe.seed, sourceKey: base(part).id, purpose: 'distractors' }))
          if (numeracy) {
            numeracy.issues.forEach(reject)
            numeracy.items.forEach((entry) => {
              const q = base(entry.part)
              q.prompt = entry.prompt
              q.choices = entry.choices
              q.compatibility = entry.compatibility
              if (entry.numberSequence) q.numberSequence = entry.numberSequence
              add(q, entry.model, entry.correctId)
            })
            return
          }
          const numericAudio = verifiedNumericAudio(item)
          if (numericAudio) {
            if ('reason' in numericAudio) { reject(numericAudio.reason); return }
            const q = base()
            q.prompt = numericAudio.prompt
            q.audio = numericAudio.parts[0]
            q.audioGrouping = 'individual'
            if (numericAudio.parts.length > 1) q.audioParts = numericAudio.parts
            q.compatibility = 'assisted'
            const choices = numberChoices(numericAudio.value, deriveSeed({ originalSeed: recipe.seed, sourceKey: q.id, purpose: 'distractors' }))
            q.choices = choices.choices
            add(q, numericAudio.model, choices.correctId)
            return
          }
          const recognition=adaptRecognition(item,block.exerciseType,part=>deriveSeed({originalSeed:recipe.seed,sourceKey:base(part).id,purpose:'distractors'}))
          if (recognition) {
            recognition.issues.forEach(reject)
            for (const entry of recognition.items) {
              const q=base(entry.part)
              q.prompt=entry.prompt; q.figure=entry.figure; q.choices=entry.choices; q.compatibility='assisted'
              add(q,entry.model,entry.correctId)
            }
            return
          }
          const csc = verifiedCscMath(item)
          if (csc) {
            if (csc.kind === 'invalid') { reject(csc.reason); return }
            const q = base()
            q.prompt = csc.prompt
            if (csc.kind !== 'problem') {
              q.instruction = csc.kind === 'sign-name' ? 'Choisis le nom du signe.' : 'Choisis le signe qui complète l’égalité.'
              q.choices = csc.choices
              add(q, csc.model, csc.correctId)
            } else {
              q.instruction = 'Lis la situation puis choisis le résultat.'
              q.context = csc.context
              q.compatibility = 'assisted'
              const choices = numberChoices(csc.result, deriveSeed({ originalSeed: recipe.seed, sourceKey: q.id, purpose: 'distractors' }))
              q.choices = choices.choices
              add(q, csc.model, choices.correctId)
            }
            return
          }
          const classification = adaptWordClassification(item)
          if (classification) {
            classification.issues.forEach(reject)
            for (const entry of classification.items) {
              const q = base(entry.part)
              q.prompt = entry.prompt
              q.instruction = 'Classez l’élément encadré dans sa catégorie. Une catégorie peut servir plusieurs fois.'
              q.context = undefined
              q.wordClassification = entry.classification
              q.choices = entry.choices
              q.choiceOrderPolicy = 'fixed'
              q.mode = entry.teacherLed ? 'oral' : 'choice'
              q.compatibility = entry.teacherLed ? 'teacher-led' : 'assisted'
              if (q.audio) q.audioGrouping = 'individual'
              add(q, entry.model, entry.correctId)
              game.corrections[q.id]!.classificationCategory = entry.category
            }
            return
          }
          const adapted = adaptSourceItem(item, block.exerciseType, block.instruction)
          if (adapted) {
            adapted.issues.forEach(reject)
            adapted.items.forEach((item) => {
              const q = base(item.part)
              q.prompt = item.prompt; q.instruction = `${block.instruction}\n${item.instruction}`; q.choices = item.choices
              q.mode = item.mode ?? 'choice'; q.audio = item.audio ?? q.audio; q.images = item.images ?? []
              if (item.audioGrouping) q.audioGrouping = item.audioGrouping
              if (item.context!==undefined) q.context=item.context
              if (item.documentId!==undefined) q.source.documentId=item.documentId
              if (item.scenarioId!==undefined) q.source.scenarioId=item.scenarioId
              if (item.grammarImages!==undefined) q.grammarImages=item.grammarImages
              if (item.grammarCountryGender!==undefined) q.grammarCountryGender=item.grammarCountryGender
              if (item.words) q.words = item.words
              if (item.wordLabels) q.wordLabels = item.wordLabels
              if (item.wordBlank) q.wordBlank = item.wordBlank
              if (item.wordSorting) q.wordSorting = item.wordSorting
              if (item.choiceOrderPolicy) q.choiceOrderPolicy = item.choiceOrderPolicy
              if (item.teacherLed) q.compatibility = 'teacher-led'
              add(q, item.model, item.correctId)
              if(item.sortingTargets)game.corrections[q.id]!.sortingTargets=[...item.sortingTargets]
            })
            return
          }
          const t = item.tcf
          if (t) {
            if (t.kind === 'support') {
              if (exercise?.competence === 'PO') {
                const oral=adaptGuidedOral(exercise,block.instruction)
                oral?.issues.forEach(reject)
                if(oral?.question){
                  const q={...base(),...oral.question,compatibility:'teacher-led' as const}
                  add(q,oral.model!)
                }
              }
              return
            }
            if (t.kind === 'qcm' || t.kind === 'lignes') {
              tcfQuestion(t)
              return
            }
            if (t.kind === 'audio_cadre') {
              t.questions.forEach((question, i) =>
                tcfQuestion(question, i, t.audioSrc),
              )
              return
            }
            if (t.kind === 'ecriture') {
              const q = base()
              q.mode = 'oral'
              q.compatibility = 'teacher-led'
              q.prompt = block.instruction
              add(q, t.reponseModele ?? 'Production évaluée par l’enseignant.')
              return
            }
            reject(t.kind === 'vide' ? 'Aucun exercice dans la banque pour cet emplacement et ce niveau.' :
              `Format TCF « ${t.kind} » à adapter.`)
            return
          }
          if (
            item.options &&
            item.layout === 'select'
          ) {
            const q = base()
            if (item.optionAudioSrcs?.some(Boolean)) {
              reject('Choix audio individuels à adapter.')
              return
            }
            if (
              new Set(item.options.map(normalized)).size !== item.options.length
            ) {
              reject('Choix dupliqués.')
              return
            }
            const matches = item.options
              .map((c, i) =>
                normalized(c) === normalized(item.answer) ? i : -1,
              )
              .filter((i) => i >= 0)
            if (matches.length !== 1) {
              reject('Réponse du QCM non vérifiable.')
              return
            }
            q.choices = item.options.map((text, i) => ({
              id: `c${i}`,
              text,
              image: item.optionImages?.[i],
              audio: item.optionAudioSrcs?.[i],
            }))
            add(q, item.answer, `c${matches[0]}`)
            return
          }
          const logistics = isLogistiqueDomain(config.domain) ? adaptLogistics(item) : undefined
          if (logistics) {
            if ('reason' in logistics) {
              reject(logistics.reason)
              return
            }
            const q = base()
            q.mode = 'oral'
            q.compatibility = 'teacher-led'
            const images = logistiqueQuestionImages(item).filter(({ visibility }) => visibility === 'both')
            if (images.length) q.images = images.map(({ src }) => src)
            q.context = [q.context, ...images.map(({ caption }) => caption), logistics.context].filter(Boolean).join('\n\n') || undefined
            add(q, logistics.model)
            return
          }
          const result = verifiedArithmetic(item)
          if (result !== undefined) {
            const q = base()
            q.prompt = `${item.a} ${item.op} ${item.b} = ?`
            q.compatibility = 'assisted'
            const choices = numberChoices(result, deriveSeed({ originalSeed: recipe.seed, sourceKey: q.id, purpose: 'distractors' }))
            q.choices = choices.choices
            add(
              q,
              `${item.a} ${item.op} ${item.b} = ${result.toLocaleString('fr-CH')}`,
              choices.correctId,
            )
            return
          }
          const written = verifiedWrittenArithmetic(item)
          if (written) {
            if ('reason' in written) { reject(written.reason); return }
            const q = base()
            q.prompt = written.prompt
            q.compatibility = 'assisted'
            const choices = decimalChoices(written.value.units, written.value.precision, 10n ** BigInt(written.value.precision), written.correctText, deriveSeed({ originalSeed: recipe.seed, sourceKey: q.id, purpose: 'distractors' }), written.signed)
            q.choices = choices.choices
            add(q, written.model, choices.correctId)
            return
          }
          const geometry = verifiedGeometry(item)
          if (geometry) {
            if ('reason' in geometry) { reject(geometry.reason); return }
            const q = base()
            q.prompt = geometry.prompt
            q.context = [q.context,geometry.context].filter(Boolean).join('\n\n') || undefined
            q.figure = geometry.figure
            q.compatibility = 'assisted'
            const options = decimalChoices(geometry.value.units,geometry.value.precision,10n**BigInt(geometry.value.precision),geometry.correctText,
              deriveSeed({originalSeed:recipe.seed,sourceKey:q.id,purpose:'distractors'}))
            const unit = geometry.correctText.split(' ').at(-1)!
            q.choices = options.choices.map(choice=>({...choice,text:choice.id===options.correctId?choice.text:`${choice.text} ${unit}`}))
            add(q,geometry.model,options.correctId)
            return
          }
          reject(
            `Rendu « ${item.layout} » non pris en charge dans ce premier prototype.`,
          )
        })
      })
    } catch (error) {
      game.issues.push({
        source: `Page ${pageIndex + 1}`,
        reason:
          error instanceof Error ? error.message : 'Génération impossible.',
      })
    }
  })
  return game
}

function verifiedArithmetic(item: MathItem): number | undefined {
  if (
    !['inline', 'column', 'column-empty'].includes(item.layout) ||
    item.a === undefined ||
    item.b === undefined ||
    item.blankOperands ||
    (item.missing && item.missing !== 'result')
  )
    return
  const result =
    item.op === '+'
      ? item.a + item.b
      : item.op === '−'
        ? item.a - item.b
        : item.op === '×'
          ? item.a * item.b
          : NaN
  return Number.isSafeInteger(result) && numeric(item.answer) === result
    ? result
    : undefined
}
