import { useEffect, useState, type FormEvent } from 'react'
import { listFiches } from '@/fiches/api'
import type { SavedFiche } from '@/fiches/recipe'
import { isA5DoubleFormat } from '@/components/generator/sheet-format'
import { TCF_COMPETENCES, TCF_COMPETENCE_DETAILS, TEST_TYPES, exerciseCompetence, formatNumber, isTcfCompetence,
  type Exercise, type Results, type Test, type TestType } from './model'
import { SearchableSelect } from './SearchableSelect'

const newExercise = (index: number): Exercise => ({ id: crypto.randomUUID(), label: 'Exercice ' + index, semester: null, max: 1 })
const newTest = (): Test => ({ id: crypto.randomUUID(), title: '', kind: 'TCM', threshold: 60, date: '', exercises: [newExercise(1)] })

export function TestsPanel({ data, activeId, onOpen, save, busy }: {
  data: Results; activeId: string; onOpen: (id: string) => void; save: (next: Results) => Promise<boolean>; busy: boolean
}) {
  const [form, setForm] = useState(newTest)
  const [sources, setSources] = useState<SavedFiche[]>()
  const [sourceId, setSourceId] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const editing = data.tests.some(test => test.id === form.id)
  const marks = Object.values(data.marks[form.id] ?? {})
  const used = (id: string) => marks.some(mark => mark.points[id] !== undefined)
  const source = sources?.find(fiche => fiche.id === sourceId)
  const isTcf = form.kind === 'TCF'
  useEffect(() => {
    const test = data.tests.find(row => row.id === activeId)
    if (test) setForm(test)
  }, [activeId, data.tests])

  function changeExercise(index: number, updates: Partial<Exercise>) {
    setForm({ ...form, exercises: form.exercises.map((item, i) => i === index ? { ...item, ...updates } : item) })
  }

  async function loadSources() {
    setMessage('')
    setLoading(true)
    try {
      const { recipeTestType } = await import('./prepare')
      setSources((await listFiches()).filter(fiche => recipeTestType(fiche.recipe)))
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Les fiches enregistrées sont indisponibles.')
    } finally {
      setLoading(false)
    }
  }

  async function fill(level?: 'CSC' | 'CFR') {
    setMessage('')
    setLoading(true)
    try {
      const { exercisesFromRecipe, exercisesFromTcm, recipeTestType } = await import('./prepare')
      const items = level ? exercisesFromTcm(level) : source ? exercisesFromRecipe(source.recipe) : []
      if (!items.length) { setMessage('Aucun exercice avec des points n’a été trouvé dans cette fiche.'); return }
      setForm({ ...form, kind: level ? 'TCM' : recipeTestType(source!.recipe)!, title: level ? 'TCM ' + level : source!.name, exercises: items })
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Le barème est indisponible.')
    } finally {
      setLoading(false)
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    setMessage('')
    const next = { ...form, title: form.title.trim(), exercises: form.exercises.map(item => ({
      ...item, label: item.label.trim(), ...(isTcf && { competence: exerciseCompetence(item) ?? null }),
    })) }
    if (next.exercises.some(item => !item.label || marks.some(mark =>
      (mark.points[item.id] ?? 0) > item.max && mark.confirmedOverMax?.[item.id] !== mark.points[item.id]))) {
      setMessage('Vérifiez les libellés et le barème des points déjà saisis.')
      return
    }
    const tests = editing ? data.tests.map(item => item.id === form.id ? next : item) : [...data.tests, next]
    if (await save({ ...data, tests })) {
      setForm(next)
      onOpen(next.id)
      setMessage('Barème enregistré.')
    }
  }

  return <section className="results-panel">
    <div className="results-heading"><h2>{editing ? 'Barème du test' : 'Créer un test'}</h2>
      {editing && <button type="button" className="topbar-text-btn" onClick={() => { setForm(newTest()); setMessage('') }}>Nouveau test</button>}
    </div>
    {!editing && <details className="results-import">
      <summary>Reprendre un barème existant</summary>
      <div className="results-actions">
        <button type="button" className="topbar-text-btn" disabled={loading || busy} onClick={() => void fill('CSC')}>TCM CSC</button>
        <button type="button" className="topbar-text-btn" disabled={loading || busy} onClick={() => void fill('CFR')}>TCM CFR</button>
        {sources === undefined && <button type="button" className="topbar-text-btn" disabled={loading || busy} onClick={() => void loadSources()}>Choisir une fiche enregistrée</button>}
      </div>
      {sources && (sources.length ? <div className="results-actions">
        <label>Fiche TCF ou TCM<SearchableSelect label="Fiche TCF ou TCM" value={sourceId} onChange={setSourceId}>
          <option value="">Choisir…</option>{sources.map(fiche => <option key={fiche.id} value={fiche.id}>{fiche.name}</option>)}
        </SearchableSelect></label>
        <button type="button" className="button small" disabled={!source || loading || busy} onClick={() => void fill()}>Reprendre les points</button>
        {source && isA5DoubleFormat(source.recipe.sheetFormat) && <p>Les points sont repris de l’exemplaire A5 de gauche.</p>}
      </div> : <p>Aucune fiche TCF ou TCM disponible.</p>)}
      {loading && <p role="status">Lecture du barème…</p>}
    </details>}
    <form onSubmit={event => void submit(event)}>
      <div className="results-form">
        <label>Nom du test<input required maxLength={100} value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} /></label>
        <label>Famille du test<SearchableSelect label="Famille du test" value={form.kind} onChange={value => setForm({ ...form, kind: value as TestType })}>
          {TEST_TYPES.map(kind => <option key={kind} value={kind}>{kind}</option>)}
        </SearchableSelect></label>
        <label>Date du test<input type="date" value={form.date} onChange={event => setForm({ ...form, date: event.target.value })} /></label>
        <label>Seuil d’acquisition (%)<input type="number" min={1} max={100} required value={form.threshold || ''} onChange={event => setForm({ ...form, threshold: Number(event.target.value) })} /></label>
      </div>
      <p>{isTcf ? 'Attribuez une compétence à chaque exercice. Les exercices à classer comptent dans le résultat global.'
        : 'Attribuez le semestre où la compétence est attendue. Les exercices à classer comptent dans le résultat global.'}</p>
      <div className="results-table-scroll"><table className="results-table results-exercises">
        <thead><tr><th scope="col">Exercice ou compétence</th><th scope="col">Points maximum</th><th scope="col">{isTcf ? 'Compétence' : 'Semestre'}</th><th scope="col">Action</th></tr></thead>
        <tbody>{form.exercises.map((item, index) => <tr key={item.id}>
          <td><input aria-label={'Libellé de l’exercice ' + (index + 1)} required maxLength={80} value={item.label} onChange={event => changeExercise(index, { label: event.target.value })} /></td>
          <td><input aria-label={'Points maximum de l’exercice ' + (index + 1)} type="number" step=".01" min=".01" max="999" required
            value={item.max || ''} onChange={event => changeExercise(index, { max: Number(event.target.value) })} /></td>
          <td>{isTcf ? <SearchableSelect label={'Compétence de l’exercice ' + (index + 1)} value={exerciseCompetence(item) ?? ''} onChange={value => {
            changeExercise(index, { competence: isTcfCompetence(value) ? value : null })
          }}>
            <option value="">À classer</option>
            {TCF_COMPETENCES.map(competence => <option key={competence} value={competence}>{TCF_COMPETENCE_DETAILS[competence].label}</option>)}
          </SearchableSelect> : <SearchableSelect label={'Semestre de l’exercice ' + (index + 1)} value={item.semester ?? ''} onChange={value => changeExercise(index, { semester: value === '1' ? 1 : value === '2' ? 2 : null })}>
            <option value="">À classer</option><option value="1">Semestre 1</option><option value="2">Semestre 2</option>
          </SearchableSelect>}</td>
          <td><button type="button" className="topbar-text-btn" disabled={form.exercises.length === 1 || used(item.id)} title={used(item.id) ? 'Des points ont été saisis pour cet exercice' : undefined}
            onClick={() => setForm({ ...form, exercises: form.exercises.filter(row => row.id !== item.id) })}>Retirer</button></td>
        </tr>)}</tbody>
      </table></div>
      {message && <p role="status">{message}</p>}
      <div className="results-actions">
        <button type="button" className="topbar-text-btn" disabled={form.exercises.length >= 160} onClick={() => setForm({ ...form, exercises: [...form.exercises, newExercise(form.exercises.length + 1)] })}>Ajouter un exercice</button>
        <span>Total · {formatNumber(form.exercises.reduce((sum, row) => sum + row.max, 0))} pt</span>
        <button className="button small" disabled={busy || loading}>Enregistrer le barème</button>
      </div>
    </form>
  </section>
}
