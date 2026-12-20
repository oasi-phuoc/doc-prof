import { useState } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import type { Course } from '@/grammaire/theory/fle/course'
import type { Options } from './parcours'
import { stepId } from './worksheet'
import { RoleCards, rolePlay } from './RoleCards'

// Imprimer les deux faces seules pour que le verso ne tombe jamais sur la fiche de travail.
async function printPair(play: NonNullable<ReturnType<typeof rolePlay>>) {
  const { default: css } = await import('./role-cards.css?inline')
  const frame = document.createElement('iframe')
  frame.title = 'Cartes de production orale'
  frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:210mm;height:297mm;border:0'
  document.body.append(frame)
  const doc = frame.contentDocument!
  doc.title = 'Cartes · ' + play.title
  doc.documentElement.lang = 'fr'
  const styles = doc.createElement('style')
  styles.textContent = css + '\n@page{size:A4 portrait;margin:0} body{margin:0} .rc-page + .rc-page{break-before:page}'
  doc.head.append(styles)
  const root = createRoot(doc.body)
  const cleanup = () => {
    root.unmount()
    frame.remove()
  }
  try {
    flushSync(() => root.render(<>
      <RoleCards play={play} side="recto"/>
      <RoleCards play={play} side="verso"/>
    </>))
    await Promise.all(Array.from(doc.images, image => image.decode()))
    const win = frame.contentWindow!
    win.addEventListener('afterprint', cleanup, { once: true })
    win.print()
  } catch (error) {
    cleanup()
    throw error
  }
}

export function CardOptions({ lesson, unit, options, update }: {
  lesson: Course | 'B1', unit: string, options: Options, update: (next: Options) => void
}) {
  const [printing, setPrinting] = useState(false)
  const [error, setError] = useState(false)
  const enabled = options.oralCards !== false
  async function print() {
    setPrinting(true)
    setError(false)
    try {
      const step = { part:'PO', index:0, count:1, unit } as const
      const play = rolePlay(lesson, { ...step,
        options:{ ...options, draw: options.draws?.[stepId(step)] ?? options.draw } })
      if (!play) throw new Error('Scène indisponible')
      await printPair(play)
    } catch {
      setError(true)
    } finally {
      setPrinting(false)
    }
  }
  return <div className="fd-oral-options">
    <label><input type="checkbox" checked={enabled}
      onChange={e => update({ ...options, oralCards:e.target.checked })}/> Inclure l’annexe à découper</label>
    {enabled && <>
      <p className="fd-limit">Imprimez les deux faces sur une feuille A4 en recto verso. Choisissez le retournement sur le bord long.</p>
      <button type="button" className="button secondary" disabled={printing} onClick={print}>
        {printing ? 'Préparation des cartes…' : 'Imprimer les cartes seules'}
      </button>
      {error && <p role="alert">Impossible de préparer les cartes. Vérifiez le chargement de l’image et réessayez.</p>}
    </>}
  </div>
}
