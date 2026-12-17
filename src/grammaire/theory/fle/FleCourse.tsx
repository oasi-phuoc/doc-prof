import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { courses, pages, parts, sequence, type Course, type Page, type Sheet } from './course'
import { FlePage } from './FlePage'
import { FleWordAudio } from './FleWordAudio'
import './fle-course.css'

const isQuestion = (page: Page) => !['guide', 'words', 'theory'].includes(page)

export function FleCourse({ onClose }: { onClose?: () => void }) {
  const [lesson, setLesson] = useState(courses[0])
  const [focus, setFocus] = useState('')
  const [index, setIndex] = useState(0)
  const [variant, setVariant] = useState(0)
  const [correction, setCorrection] = useState(false)
  const [printAll, setPrintAll] = useState(false)
  const [printing, setPrinting] = useState(false)
  const [error, setError] = useState('')
  const viewport = useRef<HTMLDivElement>(null)
  const steps = sequence(lesson)
  const { page, sheet } = steps[index]
  const part = parts.find(p => p.views.includes(page))!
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
  useEffect(() => { viewport.current?.scrollTo(0, 0) }, [lesson, index, correction])

  function changeLesson(next: Course) {
    setLesson(next)
    setFocus('')
    setIndex(0)
    setVariant(0)
    setCorrection(false)
    setError('')
  }

  function changeView(view: Page, notion?: Sheet) {
    const i = steps.findIndex(s => s.page === view && (!notion || s.sheet === notion))
    if (i !== -1) setIndex(i)
  }

  async function print(whole: boolean) {
    setPrinting(true)
    setError('')
    setPrintAll(whole)
    try {
      // Attendre le montage des pages et le décodage des images avant l’impression.
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      await document.fonts.ready
      await Promise.all(Array.from(viewport.current!.querySelectorAll('img'), img => img.decode()))
      window.print()
    } catch {
      setError('Une illustration manque. Réessaie avant d’imprimer.')
    } finally {
      setPrintAll(false)
      setPrinting(false)
    }
  }

  const showAnswers = correction && isQuestion(page)
  return (
    <div className="fle-course">
      <div className="fle-toolbar">
        <div className="fle-title"><strong>Cours FLE</strong>
          {onClose && <button type="button" onClick={onClose}>Fermer</button>}
        </div>
        <div className="fle-switch">
          {['A1', 'A2'].map(level => <button type="button" key={level} aria-pressed={lesson.level === level}
            onClick={() => { if (level !== lesson.level) changeLesson(courses.find(l => l.level === level)!) }}>FLE {level}</button>)}
        </div>
        <label>Leçon
          <select value={lesson.id} onChange={event => changeLesson(levels.find(l => l.id === event.target.value)!)}>
            {levels.map(l => <option key={l.id} value={l.id}>{l.n}. {l.title}</option>)}
          </select>
        </label>
        <p>{lesson.topic}</p>
        <nav aria-label="Parties de la leçon">
          {parts.map(p => <button type="button" key={p.label} aria-pressed={part === p}
            onClick={() => changeView(p.views[0])}>{p.label}</button>)}
        </nav>
        {part.views.includes('theory') && lesson.sheets.length > 1 &&
          <label>Notion
            <select value={sheet.id} onChange={event => changeView(page, lesson.sheets.find(s => s.id === event.target.value))}>
              {lesson.sheets.map(s => <option value={s.id} key={s.id}>{s.titre}</option>)}
            </select>
          </label>}
        <label>Fiche
          <select value={page} onChange={event => changeView(event.target.value as Page, sheet)}>
            {part.views.map(view => <option key={view} value={view}>{pages[view]}</option>)}
          </select>
        </label>
        {page === 'task' && <label>Compétence
          <select value={focus} onChange={event => setFocus(event.target.value)}>
            <option value="">Parcours complet</option>
            <option value="CO">Compréhension orale</option>
            <option value="CE">Compréhension écrite</option>
            <option value="PO">Production orale</option>
            <option value="PE">Production écrite</option>
          </select>
        </label>}
        <div className="fle-pager">
          <button type="button" aria-label="Fiche précédente" disabled={!index} onClick={() => setIndex(index - 1)}>←</button>
          <span aria-live="polite">{index + 1} / {steps.length}</span>
          <button type="button" aria-label="Fiche suivante" disabled={index === steps.length - 1} onClick={() => setIndex(index + 1)}>→</button>
        </div>
        {page === 'words' && <FleWordAudio key={lesson.id} words={lesson.words} />}
        {isQuestion(page) && <button type="button" aria-pressed={showAnswers} onClick={() => setCorrection(!correction)}>
          {showAnswers ? 'Voir la fiche élève' : 'Voir le corrigé'}
        </button>}
        {['images', 'scenes', 'text', 'dialogue'].includes(page) && <button type="button" onClick={() => setVariant(variant + 1)}>Mélanger les choix</button>}
        <button type="button" className="fle-primary" disabled={printing} onClick={() => print(false)}>
          Imprimer {page === 'guide' ? 'le guide' : showAnswers ? 'le corrigé' : 'la fiche'}
        </button>
        <button type="button" disabled={printing} onClick={() => print(true)}>Imprimer le dossier élève</button>
        {error && <p role="alert">{error}</p>}
      </div>
      <div className="fle-viewport" ref={viewport}>
        <div className="fle-stack">
          {(printAll ? steps.slice(1) : [steps[index]]).map(s =>
            <FlePage key={s.sheet.id + s.page} {...s} lesson={lesson} focus={printAll ? undefined : focus} variant={variant} correction={!printAll && showAnswers} />)}
        </div>
      </div>
    </div>
  )
}

export default function FleCourseDialog({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return createPortal(
    <dialog className="fle-modal" ref={dialog} aria-label="Cours FLE" onCancel={close}>
      <FleCourse onClose={close} />
    </dialog>, document.body)
}
