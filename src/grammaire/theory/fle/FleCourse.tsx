import { accordPages, accordTitles, accordTopics, accordViews, type Accord, type AccordPage } from '@/fle/enchante/accords'
import { lessonBank, skills as encounterSkills, type Draw, type Exercise } from '@/fle/enchante/bank'
import { vocabularyAudio, vocabularySection, isVocabularyPage, isLexicon, hasVocabulary, type VocabularyPage } from '@/fle/vocabulaire'
import { healthActivities } from '@/fle/health'
import { schoolActivities } from '@/fle/school'
import type { LessonActivity } from '@/fle/lesson-activity'
import { healthUnits, healthCourse, isHealthPage } from '@/fle/health-units'
import { isPilotPage, people, personFor, shortCourse } from '@/fle/enchante/inscription'
import { EncounterFields } from '@/fle/enchante/EncounterFields'
import { EncounterPage } from '@/fle/enchante/EncounterPage'
import { randomSeed } from '@/math/rng'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { courses, pages, partsFor, sequence, type Course, type Page, type Sheet } from './course'
import { FlePage } from './FlePage'
import { FleWordAudio } from './FleWordAudio'
import { FleBank } from './FleBank'
import { grammarChoices, skills, type FleChoice } from './banks'
import type { GrammarSkill } from '../../exercises/skill-banks'
import './fle-course.css'

function drawKey(topic: string, exercise: Exercise, avoir: boolean, accord?: Accord, sheetId?: string) {
  const linked = hasVocabulary(topic) && !accord && exercise === 'images' ? 'words' : exercise
  return [topic, accord, linked, avoir, sheetId].join('-')
}

function lessonSteps(lesson: Course): { page: Page; sheet: Sheet; accord?: Accord }[] {
  const steps = sequence(lesson)
  if (lesson.id !== 'a1-l01') return steps
  // Les situations de communication réutilisent les trois sous-thèmes en fin de dossier.
  const practice = accordTopics.flatMap(accord => accordViews.map(page => ({ accord, page, sheet: lesson.sheets[0]! })))
  const communication = steps.findIndex(s => s.page === 'dialogue')
  return [...steps.slice(0, communication), ...practice, ...steps.slice(communication)]
}

const isQuestion = (page: Page) => !isLexicon(page) && !['guide', 'words', 'theory'].includes(page)

const presentation = [
  ['scene', 'Je découvre'],
  ['first', 'Je comprends · 1'],
  ['second', 'Je comprends · 2'],
  ['rule', 'Je comprends · 3'],
  ['forms', 'Je forme'],
  ['questions', 'J’utilise'],
  ['answer', 'Je vérifie'],
] as const

export type FlePosition = { lessonId: string; index: number; skill: GrammarSkill; b1: boolean; selection: string; wholeLevel: boolean }
type CourseProps = {
  initialLesson?: Course
  initialB1?: GrammarSkill
  initialDraw?: Draw
  initialVocabularyPage?: VocabularyPage
  position?: FlePosition
  onActivity?: (item: LessonActivity) => void
  onUse?: (choice: FleChoice, position: FlePosition) => void
}

function LessonPicker({ label, items, onUse }: { label: string; items: LessonActivity[]; onUse: (item: LessonActivity) => void }) {
  const [id, setId] = useState('')
  const selected = items.find(item => item.type.id === id)
  const categories = ['Vocabulaire', 'Grammaire', 'Communication']
  return <>
    <label>{label}
      <select value={selected?.type.id ?? ''} onChange={event => setId(event.target.value)}>
        <option value="">Choisir parmi {items.length} exercices</option>
        {categories.map(category => {
          const rows = items.filter(item => item.category === category)
          return rows.length > 0 && <optgroup key={category} label={category}>
            {rows.map(({ type }) => <option key={type.id} value={type.id}>{type.label}</option>)}
          </optgroup>
        })}
      </select>
    </label>
    {selected?.source.startsWith('vie-scolaire-') && <p>{selected.type.description}</p>}
    {selected && <button type="button" className="fle-primary" onClick={() => onUse(selected)}>
      Utiliser cet exercice dans la fiche
    </button>}
  </>
}

export function FleCourse({ onClose, onUse, onActivity, position, initialLesson, initialDraw, initialVocabularyPage, initialB1 }: CourseProps & { onClose?: () => void }) {
  const [lesson, setLesson] = useState(initialLesson ?? courses.find(l => l.id === position?.lessonId) ?? courses[0])
  const [focus, setFocus] = useState<GrammarSkill | ''>('')
  const [index, setIndex] = useState(() => initialVocabularyPage
    ? Math.max(0, lessonSteps(lesson).findIndex(s => s.page === initialVocabularyPage))
    : initialDraw?.accord
    ? Math.max(0, lessonSteps(lesson).findIndex(s => s.accord === initialDraw.accord && s.page === initialDraw.exercise))
    : position?.index ?? 0)
  const [skill, setSkill] = useState<GrammarSkill>(initialB1 ?? position?.skill ?? 'CO')
  const [b1, setB1] = useState(Boolean(initialB1 || position?.b1))
  const [bank, setBank] = useState(!!position)
  const [variant, setVariant] = useState(0)
  const [draws, setDraws] = useState<Record<string, Draw>>(() => initialDraw
    ? { [drawKey(initialDraw.topic ?? 'fle-a1-l01', initialDraw.exercise, initialDraw.avoir, initialDraw.accord, initialDraw.sheetId)]: initialDraw } : {})
  const [correction, setCorrection] = useState(false)
  const [step, setStep] = useState(-1)
  const [printMode, setPrintMode] = useState<'page' | 'all' | 'answers' | 'short' | 'guide' | 'lexicon' | 'vocabulary' | 'vocabularyKey' | 'vocabularySheets' | 'vocabularyExercises'>('page')
  const printAll = printMode !== 'page'
  const teacher = printMode === 'vocabularyKey' || printMode === 'guide' || printMode === 'answers'
  const short = printMode === 'short' || printMode === 'guide'
  const [printing, setPrinting] = useState(false)
  const [error, setError] = useState('')
  const viewport = useRef<HTMLDivElement>(null)
  const steps = lessonSteps(lesson)
  const { page, sheet, accord } = steps[index]
  const parts = partsFor(lesson)
  const part = parts.find(p => p.views.includes(page))!
  const grammar = !accord && part.views.includes('theory')
  const showBank = bank || b1
  const presenting = page === 'theory' && !showBank && step >= 0
  const canBrowse = part.views.includes('task') || (grammar && grammarChoices(sheet).length > 0)
  const previous = position?.lessonId === lesson.id && position.b1 === b1 && position.index === index ? position : undefined
  const topic = 'fle-' + lesson.id
  const health = healthUnits[lesson.id]
  const schoolOptions = onActivity ? schoolActivities(topic).filter(item => page === 'guide' || item.category === part.label) : []
  const healthOptions = onActivity ? healthActivities(topic).filter(item => page === 'guide' || item.category === part.label) : []
  const enriched = lessonBank(topic)
  const other = !['fle-a1-l01','fle-a1-l10'].includes(topic)
  const shopping = topic === 'fle-a1-l10'
  const taskKey = drawKey(topic, 'task', false, undefined, lesson.sheets[0]!.id)
  const startId = personFor(initialDraw?.selection.id)?.id
  const chosenId = draws[taskKey]?.selection.id ?? (topic === 'fle-a1-l01' ? startId : undefined) ?? enriched?.firstSituation
  const registration = personFor(chosenId)
  function chooseRegistration(id: string) {
    setDraws(previous => ({ ...previous, [taskKey]: {
      topic, exercise: 'task', sheetId: lesson.sheets[0]!.id, avoir: false,
      selection: enriched!.drawSelection('task', variant, { ...previous[taskKey]?.selection, id }), seed: variant,
    } }))
  }
  function lessonDraw(view: Page, notion: Sheet, practice?: Accord): Draw | undefined {
    const source = lessonBank(topic, practice, notion.id)
    if (!source || isVocabularyPage(view) || isHealthPage(view) || view === 'guide' || view === 'theory') return
    const avoir = notion.id === 'a1-l01-2'
    if (isPilotPage(view)) return {
      topic, sheetId: notion.id, exercise: view, avoir, seed: variant, selection: { id: (registration ?? people[0]!).id },
    }
    const initial = view === 'task' ? { id: chosenId }
      : source.opening(view, avoir)
    const saved = draws[drawKey(topic, view, avoir, practice, notion.id)]
    if (saved) return { ...saved, exercise: view }
    return {
      topic, sheetId: notion.id, accord: practice, exercise: view, avoir, seed: variant, selection: source.drawSelection(view, variant, initial),
    }
  }
  const current = lessonDraw(page, sheet, accord)
  const task = lessonDraw('task', lesson.sheets[0]!)
  const scene = task && enriched?.situation(task.selection.id)
  const guide = scene && enriched ? {
    ...lesson, situation: scene.intro, goal: other ? lesson.goal : shopping ? 'Je demande un article ou un service avec politesse.' : 'Je me présente et je fais connaissance.',
    material: 'Les quatre pages du parcours et le message à lire deux fois.',
    audio: enriched.message(scene.id).text,
    help: 'Montrez la scène. Faites repérer les personnes et le lieu avant la première écoute.',
    criteria: other ? 'L’élève répond aux demandes des deux rôles et reprend les mots de la leçon.' : shopping ? 'L’élève précise sa demande, utilise une formule polie et vérifie la réponse.' : 'L’élève se présente, donne des informations exactes et utilise être et avoir.',
    transfer: scene.writing,
  } : lesson
  const levels = courses.filter(l => l.level === lesson.level)

  useEffect(() => {
    const view = viewport.current!
    const size = new ResizeObserver(() => {
      const width = view.clientWidth - 20
      view.style.setProperty('--fit', String(Math.min(1, width / 794)))
    })
    size.observe(view)
    return () => size.disconnect()
  }, [])
  useEffect(() => { viewport.current?.scrollTo(0, 0) }, [lesson, index, correction, showBank, skill, b1])

  useEffect(() => {
    if (!presenting || step === 0) {
      viewport.current?.scrollTo(0, 0)
      return
    }
    const targets = ['.fle-situation', '.fle-method li:first-child', '.fle-method li:nth-child(2)',
      '.fle-landmarks', '.fle-paradigm', '.fle-examples', '.is-summary']
    viewport.current?.querySelector(targets[step])?.scrollIntoView({ block: 'nearest' })
  }, [presenting, step])

  function changeLesson(next: Course) {
    setStep(-1)
    setBank(false)
    setB1(false)
    setSkill('CO')
    setLesson(next)
    setFocus('')
    setIndex(0)
    setVariant(0)
    setCorrection(false)
    setError('')
  }

  function changeView(view: Page, notion?: Sheet, practice?: Accord) {
    setStep(-1)
    setBank(false)
    const i = steps.findIndex(s => s.accord === practice && s.page === view && (!notion || s.sheet === notion))
    if (i !== -1) setIndex(i)
  }

  async function print(mode: typeof printMode) {
    setPrinting(true)
    setError('')
    setPrintMode(mode)
    try {
      // Attendre le montage des pages et le décodage des images avant l’impression.
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      await document.fonts.ready
      await Promise.all(Array.from(viewport.current!.querySelectorAll('img'), img => img.decode()))
      window.print()
    } catch {
      setError('Une illustration manque. Réessaie avant d’imprimer.')
    } finally {
      setPrintMode('page')
      setPrinting(false)
    }
  }

  const showAnswers = teacher || (!printAll && correction && isQuestion(page))
  const visible = !printAll ? [steps[index]] : steps.filter(s => {
    if (printMode === 'lexicon') return isLexicon(s.page)
    const practice = isPilotPage(s.page) && parts.find(p => p.label === 'Vocabulaire')?.views.includes(s.page)
    if (printMode === 'vocabularySheets') return isVocabularyPage(s.page) && vocabularySection(s.page) === 'Fiche'
    if (printMode === 'vocabularyExercises') return practice || (isVocabularyPage(s.page) && vocabularySection(s.page) === 'Exercice')
    if (printMode === 'vocabulary' || printMode === 'vocabularyKey') {
      return practice || (isVocabularyPage(s.page) && (!teacher || !isLexicon(s.page)))
    }
    return s.page === 'guide' ? teacher : !short || (health ? healthCourse : shortCourse).includes(s.page)
  })
  return (
    <div className="fle-course">
      <div className="fle-toolbar">
        <div className="fle-title"><strong>Cours FLE</strong>
          {onClose && <button type="button" onClick={onClose}>Fermer</button>}
        </div>
        {!initialLesson && !initialB1 && <div className="fle-switch">
          {['A1', 'A2'].map(level => <button type="button" key={level} aria-pressed={!b1 && lesson.level === level}
            onClick={() => { if (b1 || level !== lesson.level) changeLesson(courses.find(l => l.level === level)!) }}>FLE {level}</button>)}
          {onUse && <button type="button" aria-pressed={b1} onClick={() => {
            if (!b1) { setStep(-1); setB1(true); setSkill('CO') }
          }}>FLE B1</button>}
        </div>}
        {b1 ? <>
          <strong>Communication</strong>
          <p>Choisissez une compétence. Recherchez un support avec un mot de son titre.</p>
        </> : <>
          <label>Leçon
            <select value={lesson.id} onChange={event => changeLesson(levels.find(l => l.id === event.target.value)!)}>
              {levels.map(l => <option key={l.id} value={l.id}>{l.n}. {l.title}</option>)}
            </select>
          </label>
          <p>{health?.goal ?? (lesson.id === 'a1-l01' ? 'Se présenter et obtenir un badge au cours de français' : lesson.topic)}</p>
          {lesson.id === 'a1-l01' && <label>Sous-thème
            <select value={accord ?? 'identite'} onChange={event => {
              changeView(event.target.value === 'identite' ? 'alphabetWords' : 'words', undefined, accordTopics.find(id => id === event.target.value))
            }}>
              <option value="identite">1. L’identité</option>
              {accordTopics.map((id, i) => <option key={id} value={id}>{i + 2}. {accordTitles[id]}</option>)}
            </select>
          </label>}
          {!accord && <nav aria-label="Parties de la leçon">
            {parts.map(p => <button type="button" key={p.label} aria-pressed={part === p}
              onClick={() => changeView(p.views[0])}>{p.label}</button>)}
          </nav>}
          {grammar && lesson.sheets.length > 1 &&
            <label>Notion
              <select value={sheet.id} onChange={event => changeView(page === 'verbs' ? 'theory' : page, lesson.sheets.find(s => s.id === event.target.value))}>
                {lesson.sheets.map(s => <option value={s.id} key={s.id}>{s.titre}</option>)}
              </select>
            </label>}
          {onUse && canBrowse &&
            <button type="button" className="fle-extra" aria-pressed={bank} onClick={() => {
              if (!bank && page === 'task' && focus) setSkill(focus)
              setStep(-1)
              setBank(!bank)
            }}>{bank ? 'Retour aux fiches' : grammar ? 'Exercices de la notion' : 'Supports de la leçon'}</button>}
          {!bank && <>
            {onActivity && healthOptions.length > 0 &&
              <LessonPicker label="Exercices de santé" key={'health' + topic + part.label} items={healthOptions} onUse={onActivity} />}
            {onActivity && schoolOptions.length > 0 &&
              <LessonPicker label="Exercices de vie scolaire" key={'school' + topic + part.label} items={schoolOptions} onUse={onActivity} />}
            <label>Fiche
              <select value={page} onChange={event => changeView(event.target.value as Page, sheet, accord)}>
                {accord ? accordViews.map((view: AccordPage) => <option key={view} value={view}>{accordPages[view]}</option>)
                  : part.views.filter(view => view !== 'verbs' || sheet.id === 'a1-l01-2').map(view => <option key={view} value={view}>{isVocabularyPage(view) ? vocabularySection(view) + ' · ' : ''}{pages[view]}</option>)}
              </select>
            </label>
            {page === 'theory' && <>
              <button type="button" aria-pressed={presenting} onClick={() => setStep(presenting ? -1 : 0)}>
                {presenting ? 'Voir la fiche entière' : 'Présenter pas à pas'}
              </button>
              {presenting && <div className="fle-pager">
                <button type="button" aria-label="Étape précédente" disabled={!step} onClick={() => setStep(step - 1)}>←</button>
                <span aria-live="polite">{presentation[step][1]}</span>
                <button type="button" aria-label="Étape suivante" disabled={step === presentation.length - 1} onClick={() => setStep(step + 1)}>→</button>
              </div>}
            </>}
            {page === 'task' && <label>Compétence
              <select value={focus} onChange={event => setFocus(event.target.value as GrammarSkill | '')}>
                <option value="">Parcours complet</option>
                {Object.entries(skills).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
              </select>
            </label>}
            {!presenting && <div className="fle-pager">
              <button type="button" aria-label="Fiche précédente" disabled={!index} onClick={() => setIndex(index - 1)}>←</button>
              <span aria-live="polite">{index + 1} / {steps.length}</span>
              <button type="button" aria-label="Fiche suivante" disabled={index === steps.length - 1} onClick={() => setIndex(index + 1)}>→</button>
            </div>}
            {page === 'guide' && topic === 'fle-a1-l01' && <label>Lieu du cours
              <select value={registration?.id ?? ''} onChange={event => chooseRegistration(event.target.value)}>
                {!registration && <option value="" disabled>Autre situation</option>}
                {people.map(p => <option value={p.id} key={p.id}>{p.town} · {p.first}</option>)}
              </select>
            </label>}
            {current && <EncounterFields compact draw={current} onChange={(selection, renew) => {
              if (isPilotPage(current.exercise) && selection.id) return chooseRegistration(selection.id)
              setDraws(previous => ({ ...previous, [drawKey(current.topic, current.exercise, current.avoir, current.accord, current.sheetId)]: {
                ...current, selection, seed: renew ? randomSeed() : current.seed,
              } }))
            }} />}
            {isLexicon(page) && <FleWordAudio key={page} words={vocabularyAudio[page] ?? []} />}
            {!current && page === 'words' && <FleWordAudio key={lesson.id} words={lesson.words} />}
            {isQuestion(page) && <button type="button" aria-pressed={showAnswers} onClick={() => setCorrection(!correction)}>
              {showAnswers ? 'Voir la fiche élève' : 'Voir le corrigé'}
            </button>}
            {!current && ['images', 'scenes', 'text', 'dialogue'].includes(page) && <button type="button" onClick={() => setVariant(variant + 1)}>Mélanger les choix</button>}
            <button type="button" className="fle-primary" disabled={printing} onClick={() => print('page')}>
              Imprimer {page === 'guide' ? 'le guide' : showAnswers ? 'le corrigé' : 'la fiche'}
            </button>
            {hasVocabulary(topic) && !accord && part.label === 'Vocabulaire' && <>
              <button type="button" disabled={printing} onClick={() => print('lexicon')}>Imprimer les {part.views.filter(isLexicon).length} pages de vocabulaire</button>
              <button type="button" disabled={printing} onClick={() => print('vocabularySheets')}>Imprimer les fiches de vocabulaire</button>
              <button type="button" disabled={printing} onClick={() => print('vocabularyExercises')}>Imprimer les exercices de vocabulaire</button>
              <button type="button" disabled={printing} onClick={() => print('vocabulary')}>Imprimer le dossier de vocabulaire</button>
              <button type="button" disabled={printing} onClick={() => print('vocabularyKey')}>Imprimer les corrigés de vocabulaire</button>
            </>}
            {(registration || health) && <>
              <button type="button" disabled={printing} onClick={() => print('short')}>Imprimer le parcours de 75 min</button>
              <button type="button" disabled={printing} onClick={() => print('guide')}>Imprimer le guide et le corrigé du parcours</button>
            </>}
            <button type="button" disabled={printing} onClick={() => print('all')}>Imprimer le dossier élève</button>
            {(registration || health) && <button type="button" disabled={printing} onClick={() => print('answers')}>Imprimer le dossier enseignant</button>}
            {error && <p role="alert">{error}</p>}
          </>}
        </>}
      </div>
      <div className="fle-viewport" ref={viewport}>
        {showBank && onUse ? <FleBank key={b1 ? 'B1' : sheet.id} lesson={b1 ? 'B1' : lesson}
          sheet={!b1 && grammar ? sheet : undefined} skill={skill} onSkill={setSkill}
          initialSelection={previous?.selection} initialWholeLevel={previous?.wholeLevel}
          onUse={(choice, wholeLevel) => onUse(choice, { lessonId: lesson.id, index, skill, b1, selection: choice.key, wholeLevel })} />
          : <div className="fle-stack" data-short={short && !health || undefined} data-health-short={short && !!health || undefined} data-explain={presenting && !printing ? presentation[step][0] : undefined}>
          {visible.map(s => {
            const key = s.sheet.id + (s.accord ?? '') + s.page
            const draw = lessonDraw(s.page, s.sheet, s.accord)
            if (!draw) return <FlePage key={key} {...s} registrationId={chosenId} lesson={s.page === 'guide' ? guide : lesson} focus={printAll ? undefined : focus}
              variant={variant} correction={showAnswers} />
            const faces = draw.exercise === 'task' ? !printAll && focus ? [focus] : encounterSkills : [undefined]
            return faces.map(skill => <EncounterPage key={key + skill} draw={{
              ...draw, skill, exercise: !printAll && (focus === 'PO' || focus === 'PE') && skill ? skill : draw.exercise,
            }} correction={showAnswers} />)
          })}
        </div>}
      </div>
    </div>
  )
}

export default function FleCourseDialog({ close, ...props }: CourseProps & { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return createPortal(
    <dialog className="fle-modal" ref={dialog} aria-label="Cours FLE" onCancel={close}>
      <FleCourse onClose={close} {...props} />
    </dialog>, document.body)
}
