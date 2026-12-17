import { useState, type FormEvent } from 'react'
import { classesOf, fullName, LEVELS, parseRoster, sortedCandidates, type Candidate, type Level, type Results } from './model'
import { rosterNumbers } from './selection'
import { SearchableSelect } from './SearchableSelect'
import type { SpreadsheetFormat } from './spreadsheet'

const blank = () => ({ givenName: '', familyName: '', className: '', level: 'CSC' as Level })
const identity = (person: Omit<Candidate, 'id'>) =>
  [person.familyName, person.givenName, person.className, person.level].join('\n').normalize('NFKC').toLocaleLowerCase('fr-CH')

export function Filters({ candidates, className, level, onClass, onLevel }: {
  candidates: Candidate[]; className: string; level: string; onClass: (value: string) => void; onLevel: (value: string) => void
}) {
  return <>
    <label>Classe<SearchableSelect label="Classe" value={className} onChange={onClass}>
      <option value="">Toutes les classes</option>{classesOf(candidates).map(name => <option key={name} value={name}>{name}</option>)}
    </SearchableSelect></label>
    <label>Niveau<SearchableSelect label="Niveau" value={level} onChange={onLevel}>
      <option value="">Tous les niveaux</option>{LEVELS.map(name => <option key={name} value={name}>{name}</option>)}
    </SearchableSelect></label>
  </>
}

export function Roster({ data, busy, save, onProgress, onCovers }: {
  data: Results; busy: boolean; save: (next: Results) => Promise<boolean>
  onProgress: (id: string) => void; onCovers: (ids: string[]) => void
}) {
  const [person, setPerson] = useState(blank)
  const [editing, setEditing] = useState('')
  const [csv, setCsv] = useState('')
  const [feedback, setFeedback] = useState('')
  const [format, setFormat] = useState<SpreadsheetFormat>('xlsx')
  const [fileBusy, setFileBusy] = useState(false)
  const [className, setClassName] = useState('')
  const [level, setLevel] = useState('')
  const numbers = rosterNumbers(data.candidates)
  const shown = sortedCandidates(data.candidates.filter(c => (!className || c.className === className) && (!level || c.level === level)))
  const preview = parseRoster(csv)
  const ids = new Set(data.candidates.map(identity))
  const imports = preview.rows.filter(row => {
    const key = identity(row)
    if (ids.has(key)) return false
    ids.add(key)
    return true
  })

  async function saveCandidate(event: FormEvent) {
    event.preventDefault()
    const entry = { ...person, givenName: person.givenName.trim(), familyName: person.familyName.trim(), className: person.className.trim(), id: editing || crypto.randomUUID() }
    if (!entry.givenName || !entry.familyName || !entry.className) return
    const candidates = editing ? data.candidates.map(row => row.id === editing ? entry : row) : [...data.candidates, entry]
    if (await save({ ...data, candidates })) {
      setFeedback(editing ? 'Candidat mis à jour.' : 'Candidat ajouté.')
      setEditing('')
      setPerson(blank())
    }
  }

  async function remove(row: Candidate) {
    if (!window.confirm('Retirer ' + fullName(row) + ' et ses résultats de cette année ?')) return
    const marks = Object.fromEntries(Object.entries(data.marks).map(([testId, entries]) => [
      testId, Object.fromEntries(Object.entries(entries).filter(([id]) => id !== row.id)),
    ]))
    if (await save({ ...data, marks, candidates: data.candidates.filter(c => c.id !== row.id) })) setFeedback('Candidat retiré.')
  }

  async function openFile(file: File) {
    setFileBusy(true)
    setFeedback('')
    try {
      if (file.size > 5 * 1024 * 1024) throw Error('Le fichier doit faire moins de 5 Mo.')
      if (/\.xlsx$/i.test(file.name)) {
        const { readRosterExcel } = await import('./spreadsheet')
        setCsv(await readRosterExcel(await file.arrayBuffer()))
      } else if (/\.(csv|tsv|txt)$/i.test(file.name)) setCsv(await file.text())
      else throw Error('Choisissez un fichier CSV ou Excel (.xlsx).')
    } catch (caught) { setFeedback(caught instanceof Error ? caught.message : 'Le fichier n’a pas pu être lu.') }
    finally { setFileBusy(false) }
  }

  async function exportRoster() {
    setFileBusy(true)
    setFeedback('')
    try {
      const { downloadSpreadsheet, rosterSpreadsheet } = await import('./spreadsheet')
      await downloadSpreadsheet('candidats', format, rosterSpreadsheet(shown))
    } catch { setFeedback('Le fichier n’a pas pu être exporté.') }
    finally { setFileBusy(false) }
  }

  return <section className="results-panel" aria-labelledby="results-roster-title">
    <div className="results-heading"><h2 id="results-roster-title">Liste des candidats</h2><span>{data.candidates.length} candidats</span></div>
    <p className="results-hint">Ajoutez les élèves ici ou importez une liste. Préparez ensuite les tests et leurs barèmes pour saisir les points et suivre les progrès.</p>
    <form className="results-form" onSubmit={event => void saveCandidate(event)}>
      <label>Prénom<input required maxLength={60} value={person.givenName} onChange={event => setPerson({ ...person, givenName: event.target.value })} /></label>
      <label>Nom<input required maxLength={60} value={person.familyName} onChange={event => setPerson({ ...person, familyName: event.target.value })} /></label>
      <label>Classe<SearchableSelect label="Classe" allowCustom required maxLength={50} value={person.className}
        onChange={className => setPerson({ ...person, className })}>
        {classesOf(data.candidates).map(name => <option key={name} value={name}>{name}</option>)}
      </SearchableSelect></label>
      <label>Niveau<SearchableSelect label="Niveau" value={person.level} onChange={value => setPerson({ ...person, level: value as Level })}>
        {LEVELS.map(name => <option key={name} value={name}>{name}</option>)}
      </SearchableSelect></label>
      <div className="results-actions">
        <button className="button small" disabled={busy}>{editing ? 'Enregistrer le candidat' : 'Ajouter le candidat'}</button>
        {editing && <button type="button" className="topbar-text-btn" onClick={() => { setEditing(''); setPerson(blank()) }}>Annuler</button>}
      </div>
    </form>
    <details className="results-import">
      <summary>Importer une liste CSV ou Excel</summary>
      <p>Collez les quatre colonnes Nom, Prénom, Classe et Niveau, ou ouvrez un fichier CSV ou Excel.</p>
      <label>Liste de candidats<textarea rows={5} value={csv} placeholder={'Nom;Prénom;Classe;Niveau\nMartin;Camille;1C;CSC'}
        onChange={event => setCsv(event.target.value)} /></label>
      <label>Fichier CSV ou Excel<input type="file" accept=".csv,.tsv,.txt,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" disabled={fileBusy || busy} onChange={event => {
        const file = event.target.files?.[0]
        if (file) void openFile(file)
        event.target.value = ''
      }} /></label>
      {preview.invalid.length > 0 && <p role="alert" className="access-error">À corriger aux lignes {preview.invalid.slice(0, 16).join(', ')}{preview.invalid.length > 16 ? '…' : ''}.</p>}
      {csv.trim() && <p>{imports.length} candidats à ajouter · {preview.rows.length - imports.length} doublons ignorés</p>}
      <button type="button" className="button small" disabled={busy || fileBusy || !imports.length || preview.invalid.length > 0} onClick={async () => {
        if (await save({ ...data, candidates: [...data.candidates, ...imports.map(row => ({ ...row, id: crypto.randomUUID() }))] })) {
          setCsv('')
          setFeedback(imports.length + ' candidats importés.')
        }
      }}>Importer la liste</button>
    </details>
    {feedback && <p role="status">{feedback}</p>}
    <div className="results-filters"><Filters candidates={data.candidates} {...{ className, level, onClass: setClassName, onLevel: setLevel }} />
      <button type="button" className="button small" disabled={!shown.length}
        onClick={() => onCovers(shown.map(person => person.id))}>Préparer les pages de garde ({shown.length})</button>
    </div>
    <div className="results-actions">
      <label>Format d’export<SearchableSelect label="Format d’export" value={format} onChange={value => setFormat(value === 'csv' ? 'csv' : 'xlsx')}>
        <option value="xlsx">Excel (.xlsx)</option><option value="csv">CSV (.csv)</option>
      </SearchableSelect></label>
      <button type="button" className="button small" disabled={fileBusy || !shown.length} onClick={() => void exportRoster()}>Exporter les candidats affichés</button>
    </div>
    <div className="results-table-scroll"><table className="results-table">
      <thead><tr><th scope="col">N°</th><th scope="col">Candidat</th><th scope="col">Classe</th><th scope="col">Niveau</th><th scope="col">Actions</th></tr></thead>
      <tbody>{shown.map(row => <tr key={row.id}><td>{numbers.get(row.id)}</td><th scope="row">{fullName(row)}</th><td>{row.className}</td><td>{row.level}</td>
        <td><div className="results-actions">
          {data.tests.length > 0 && <button className="topbar-text-btn results-link" type="button" onClick={() => onProgress(row.id)}>Voir le bilan</button>}
          <button className="topbar-text-btn" type="button" disabled={busy} onClick={() => { setPerson(row); setEditing(row.id); document.getElementById('results-roster-title')?.scrollIntoView({ block: 'start' }) }}>Modifier</button>
          <button className="topbar-text-btn" type="button" disabled={busy} onClick={() => void remove(row)}>Retirer</button>
        </div></td>
      </tr>)}</tbody>
    </table></div>
    {!shown.length && <p>Aucun candidat dans cette sélection.</p>}
  </section>
}
