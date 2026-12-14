import { useEffect, useState, type FormEvent } from 'react'
import { request } from '@/fiches/api'
import { onlineLogistiquePath, type OnlineStudent } from './model'
import './online.css'

export function StudentsPanel() {
  const [students, setStudents] = useState<OnlineStudent[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [resetFor, setResetFor] = useState<string | null>(null)
  useEffect(() => {
    let current = true
    void request(`${onlineLogistiquePath}/eleves`).then(response => {
      if (current) setStudents((response as { students: OnlineStudent[] }).students)
    }).catch(caught => {
      if (current) setError(String(caught.message))
    })
    return () => { current = false }
  }, [])

  const save = async (body: Record<string, unknown>, id?: string) => {
    setError(''); setMessage(''); setBusy(true)
    try {
      const { student } = await request(`${onlineLogistiquePath}/eleves${id ? `/${id}` : ''}`, {
        method: id ? 'PUT' : 'POST', body: JSON.stringify(body),
      }) as { student: OnlineStudent }
      setStudents(previous => id ? previous.map(item => item.id === id ? student : item) : [...previous, student])
      setMessage(id ? `Compte ${student.username} mis à jour.` : `Compte créé. Communiquez à l’élève l’identifiant ${student.username} et son mot de passe.`)
      setResetFor(null)
      return true
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'L’enregistrement a échoué.'); return false }
    finally { setBusy(false) }
  }
  const create = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const { confirmation, ...data } = Object.fromEntries(new FormData(form))
    if (data.password !== confirmation) { setError('Les deux mots de passe doivent être identiques.'); return }
    if (await save(data)) form.reset()
  }

  return <section className="online-panel" aria-labelledby="student-accounts-heading">
    <h2 id="student-accounts-heading">Comptes élèves de logistique</h2>
    <p>Ces comptes donnent accès aux évaluations en ligne. <a className="text-link" href={`${onlineLogistiquePath}/eleve`}>Lien à transmettre aux élèves</a></p>
    {error && <p className="access-error" role="alert">{error}</p>}
    {message && <p role="status">{message}</p>}
    <form onSubmit={event => void create(event)} aria-label="Créer un compte élève">
      <fieldset disabled={busy} className="online-form-grid"><legend>Créer un compte élève</legend>
        <label className="access-field">Prénom<input name="givenName" required maxLength={60} /></label>
        <label className="access-field">Nom<input name="familyName" required maxLength={60} /></label>
        <label className="access-field">Identifiant<input name="username" autoComplete="off" required pattern="[a-zA-Z0-9][a-zA-Z0-9._\-]{2,39}" maxLength={40} /></label>
        <label className="access-field">Mot de passe<input type="password" name="password" autoComplete="new-password" required minLength={8} maxLength={128} /></label>
        <label className="access-field">Confirmer le mot de passe<input type="password" name="confirmation" autoComplete="new-password" required minLength={8} maxLength={128} /></label>
      </fieldset>
      <p>Le mot de passe doit avoir au moins 8 caractères, avec une majuscule, une minuscule, un chiffre et un symbole.</p>
      <button className="button" disabled={busy}>Créer le compte élève</button>
    </form>
    {students.length > 0 && <ul className="online-students">{students.map(student => <li key={student.id}>
      <div className="online-header"><span><strong>{student.givenName} {student.familyName}</strong> · {student.username} · {student.active ? 'Actif' : 'Désactivé'}</span>
        <div className="online-actions">
          <button className="button" type="button" disabled={busy} onClick={() => void save({ active: !student.active }, student.id)}>{student.active ? 'Désactiver' : 'Réactiver'}</button>
          {resetFor !== student.id && <button className="button" type="button" onClick={() => setResetFor(student.id)}>Changer le mot de passe</button>}
        </div></div>
      {resetFor === student.id && <form onSubmit={event => {
        event.preventDefault()
        void save(Object.fromEntries(new FormData(event.currentTarget)), student.id)
      }} className="online-actions">
        <label className="access-field">Nouveau mot de passe<input type="password" name="password" autoComplete="new-password" required minLength={8} maxLength={128} /></label>
        <button className="button" disabled={busy}>Enregistrer</button>
        <button className="button" type="button" onClick={() => setResetFor(null)}>Annuler</button>
      </form>}
    </li>)}</ul>}
  </section>
}
