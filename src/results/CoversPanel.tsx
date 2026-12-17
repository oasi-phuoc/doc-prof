import { useCallback, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { DEFAULT_INSTITUTIONAL_LOGO } from '@/components/math/PrintDocumentChrome'
import { AudiencePicker } from './AudiencePicker'
import { coverDrawing, coverScale, type Cover } from './cover'
import { fullName, type Results, type Test, type TestType } from './model'
import { chronologicalTests, showDate } from './progress'
import { SearchableSelect } from './SearchableSelect'
import { everyone, rosterNumbers, selectRoster, type Audience } from './selection'

function CoverPage({ cover }: { cover: Cover }) {
  const context = useMemo(() => typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d'), [])
  return <svg viewBox="0 0 420 297" width="420mm" height="297mm" role="img"
    aria-label={'Page de garde de ' + fullName(cover.person) + ', n° ' + cover.number + ', ' + cover.person.className + ', ' + cover.person.level}
    xmlns="http://www.w3.org/2000/svg" fontFamily="Arial, sans-serif" fill="#17171a">
    {coverDrawing(cover).map((item, i) => {
      if (item.type === 'logo') return <image key={i} href={DEFAULT_INSTITUTIONAL_LOGO} x={item.x} y={item.y} width={item.width} height={item.height} />
      if (item.type === 'line') return <line key={i} x1={item.x} x2={item.x2} y1={item.y} y2={item.y2} stroke="#242429" strokeWidth={item.stroke} />
      let size = item.size
      if (context) {
        context.font = (item.bold ? 'bold ' : '') + '100px Arial, sans-serif'
        size = Math.min(item.size, item.width * 99 / context.measureText(item.value).width)
      }
      return <text key={i} x={item.x} y={item.y} fontSize={size} fontWeight={item.bold ? 700 : 400}>{item.value}</text>
    })}
  </svg>
}

// Un document d’impression indépendant évite que les marges A4 du générateur s’appliquent à l’A3.
function CoverPrint({ frame, covers, onDone }: { frame: HTMLIFrameElement; covers: Cover[]; onDone: (error?: boolean) => void }) {
  useEffect(() => {
    const target = frame.contentWindow
    if (!target) { onDone(true); return }
    const logo = new Image()
    logo.src = DEFAULT_INSTITUTIONAL_LOGO
    let active = true
    const done = () => onDone()
    target.addEventListener('afterprint', done)
    void logo.decode().then(() => {
      if (active) target.print()
    }).catch(() => { if (active) onDone(true) })
    return () => {
      active = false
      target.removeEventListener('afterprint', done)
    }
  }, [frame, onDone])
  return createPortal(<>
    <style>{`
      @page { size: A3 landscape; margin: 0; }
      html,body { margin: 0; padding: 0; }
      svg { display: block; break-inside: avoid; }
      svg + svg { break-before: page; }
    `}</style>
    {covers.map(cover => <CoverPage key={cover.person.id} cover={cover} />)}
  </>, frame.contentDocument!.body)
}

function ScalePicker({ tests, kind, value, onChange }: {
  tests: Test[]; kind: TestType; value: string; onChange: (id: string) => void
}) {
  const label = kind === 'TCF' ? 'Français (TCF)' : 'Mathématiques (TCM)'
  return <label>{label}<SearchableSelect label={label} value={value} onChange={onChange}>
    <option value="">Remplir à la main</option>
    {tests.filter(test => test.kind === kind).map(test =>
      <option key={test.id} value={test.id}>{test.title} · {showDate(test.date)}</option>)}
  </SearchableSelect></label>
}

export function CoversPanel({ data, initialAudience = everyone, activeTest }: {
  data: Results; initialAudience?: Audience; activeTest?: Test
}) {
  const tests = chronologicalTests(data.tests).reverse()
  const defaultTest = (kind: TestType) => activeTest?.kind === kind ? activeTest.id : tests.find(test => test.kind === kind && test.date)?.id
    ?? tests.find(test => test.kind === kind)?.id ?? ''
  const [audience, setAudience] = useState(initialAudience)
  const [frenchId, setFrench] = useState(() => defaultTest('TCF'))
  const [mathsId, setMaths] = useState(() => defaultTest('TCM'))
  const [index, setIndex] = useState(0)
  const [exporting, setExporting] = useState(false)
  const [printing, setPrinting] = useState<Cover[]>()
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null)
  const [message, setMessage] = useState('')
  const roster = selectRoster(data.candidates, audience)
  const numbers = rosterNumbers(data.candidates)
  const french = tests.find(test => test.id === frenchId)
  const maths = tests.find(test => test.id === mathsId)
  const scale = coverScale(french, maths)
  const covers = roster.map(person => ({ person, number: numbers.get(person.id)!, year: data.year, french, maths }))
  const current = Math.min(index, covers.length - 1)
  const active = covers[current]
  const onDone = useCallback((error?: boolean) => {
    setPrinting(undefined)
    if (error) setMessage('L’impression est indisponible. Téléchargez le PDF et imprimez-le en A3 paysage.')
  }, [])

  async function download() {
    setMessage('')
    setExporting(true)
    try {
      const { downloadCovers } = await import('./coverPdf')
      await downloadCovers(covers)
      setMessage('PDF A3 téléchargé.')
    } catch {
      setMessage('Le PDF n’a pas pu être créé. Essayez le bouton « Imprimer ».')
    } finally { setExporting(false) }
  }

  return <section className="results-panel">
    <h2>Pages de garde</h2>
    <p className="results-hint">Une feuille A3 paysage par élève. Après le pliage, la couverture se trouve à droite. La moitié gauche reste blanche.</p>
    <AudiencePicker candidates={data.candidates} value={audience} roster={roster}
      onChange={value => { setAudience(value); setIndex(0); setMessage('') }} />
    {!active ? <p>Choisissez les élèves à imprimer.</p> : <div className="results-covers">
      <div>
        <h3>Barèmes à imprimer</h3>
        <p className="results-hint">Seuls les maximums sont repris. Les points obtenus et les observations sont à écrire à la main.</p>
        <ScalePicker kind="TCF" tests={tests} value={frenchId} onChange={id => { setFrench(id); setMessage('') }} />
        <ScalePicker kind="TCM" tests={tests} value={mathsId} onChange={id => { setMaths(id); setMessage('') }} />
        {scale.unassigned > 0 && <p role="status" className="results-hint">Les exercices de français sans compétence figurent sur une ligne supplémentaire. Vous pouvez les classer dans « Tests et barèmes ».</p>}
        {scale.rows.some(row => row.max === null) && <p className="results-hint">Les maximums manquants restent à compléter à la main.</p>}
        <h3 aria-live="polite">{covers.length} feuille{covers.length > 1 && 's'} à imprimer</h3>
        <p className="results-hint">Choisissez le papier A3, le mode paysage et l’impression recto. Les numéros correspondent à la liste des candidats.</p>
        <div className="results-actions">
          <button type="button" className="button small" disabled={Boolean(printing)} onClick={() => { setMessage(''); setPrinting(covers) }}>Imprimer</button>
          <button type="button" className="button secondary small" disabled={exporting} onClick={() => void download()}>
            {exporting ? 'Préparation…' : 'Télécharger le PDF A3'}
          </button>
        </div>
        {message && <p role="status">{message}</p>}
      </div>
      <figure>
        <figcaption><strong>{fullName(active.person)}</strong> · {active.person.className} · {active.person.level} · N° {active.number}</figcaption>
        <div className="results-cover-preview"><CoverPage cover={active} /></div>
        <div className="results-actions">
          <button type="button" className="topbar-text-btn" disabled={!current} onClick={() => setIndex(current - 1)}>Précédente</button>
          <span aria-live="polite">Feuille {current + 1} sur {covers.length}</span>
          <button type="button" className="topbar-text-btn" disabled={current === covers.length - 1} onClick={() => setIndex(current + 1)}>Suivante</button>
        </div>
      </figure>
    </div>}
    {printing && <iframe title="Impression A3" className="results-print-frame" tabIndex={-1} aria-hidden="true" ref={setFrame} />}
    {printing && frame?.contentDocument?.body && <CoverPrint frame={frame} covers={printing} onDone={onDone} />}
  </section>
}
