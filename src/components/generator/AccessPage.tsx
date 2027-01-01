import { useState, type FormEvent } from 'react'
import { resolveAccountFromPassword, type AccessAccount } from '@/access'
import { rememberAccessPassword } from '@/fiches/password'
import { clearSessionUser, loginLogistique, loginPersonal } from '@/fiches/session'
import { Header } from '@/components/generator/Header'
import { onlineLogistiquePath } from '@/logistique-online/model'
import { loginStudent } from '@/logistique-online/student-api'

const tabs = [
  ['legacy', 'Admin'],
  ['login', 'Mon compte'],
  ['logistique', 'Admin LOG'],
  ['student', 'Élève LOG'],
] as const
type AccessTab = typeof tabs[number][0]
const emailSuffix = '@admin.vs.ch'

export function AccessPage({ onSuccess }: { onSuccess: (account: AccessAccount) => void }) {
  const params = new URLSearchParams(window.location.search)
  const [tab, setTab] = useState<AccessTab>(() => {
    const reconnect = params.get('reconnexion')
    return params.has('logistique') || reconnect === 'logistique' ? 'logistique' : reconnect === 'legacy' ? 'legacy' : 'login'
  })
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const student = tab === 'student'
  const destination = student ? 'Se connecter à l’évaluation'
    : params.get('retour') === 'figaro' ? 'Continuer vers Figaro'
    : params.get('retour') === 'resultats' ? 'Continuer vers les résultats' : 'Continuer vers les fiches'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setError(null)
    setBusy(true)
    try {
      if (student) {
        await loginStudent(identifier, password)
        setPassword('')
        window.location.assign(onlineLogistiquePath + '/eleve')
        return
      }
      let account: AccessAccount
      if (tab === 'logistique') {
        await loginLogistique(password)
        account = 'log'
      } else if (tab === 'legacy') {
        const legacy = resolveAccountFromPassword(password)
        if (!legacy) throw Error('Mot de passe incorrect. Vérifiez et réessayez.')
        clearSessionUser()
        rememberAccessPassword(password)
        account = legacy
      } else {
        const name = identifier.trim()
        if (!name || name.includes('@')) throw Error('Saisissez uniquement votre identifiant ou la partie avant @admin.vs.ch.')
        account = (await loginPersonal(name + emailSuffix, password)).account
      }
      setPassword('')
      onSuccess(account)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'La connexion n’a pas abouti.')
    } finally {
      setBusy(false)
    }
  }

  function changeTab(next: AccessTab) {
    if (tab === next) return
    setTab(next)
    setIdentifier('')
    setPassword('')
    setError(null)
  }

  return <div className="access-page">
    <Header onCreate={() => undefined} showCreate={false} />
    <main className="access-main">
      <form className="access-card access-login" onSubmit={submit} autoComplete={tab === 'logistique' ? 'off' : 'on'}>
        <p className="eyebrow">{student ? 'Espace élève' : 'Espace enseignant'}</p>
        <h1>Se connecter</h1>
        <div className="mode-toggle is-4" role="group" aria-label="Type de connexion">
          {tabs.map(([key, label]) => <button key={key} type="button" disabled={busy} aria-pressed={tab === key}
            className={tab === key ? 'active' : ''} onClick={() => changeTab(key)}>{label}</button>)}
        </div>
        {tab === 'login' && <>
          <p className="access-lead" id="login-help">Saisissez votre prénom et votre nom comme dans votre adresse professionnelle,
            ou les trois premières lettres du prénom puis du nom. Par exemple, <strong>marie.dupont</strong> ou <strong>mardup</strong>.</p>
          <label className="access-field">
            <span>Adresse e-mail professionnelle ou identifiant</span>
            <span className="access-identifier">
              <input name="email" type="text" autoComplete="username" autoCapitalize="none" spellCheck={false}
                aria-describedby="login-help login-suffix" value={identifier} placeholder="prenom.nom" required maxLength={254}
                onChange={event => setIdentifier(event.target.value.replace(/@admin\.vs\.ch\s*$/i, ''))} />
              <span id="login-suffix">{emailSuffix}</span>
            </span>
          </label>
        </>}
        {student && <>
          <p className="access-lead">Pour accéder à votre évaluation de logistique, utilisez les identifiants donnés par votre enseignant.</p>
          <label className="access-field">Identifiant élève
            <input name="username" autoComplete="username" autoCapitalize="none" spellCheck={false} required maxLength={40}
              value={identifier} onChange={event => setIdentifier(event.target.value)} />
          </label>
        </>}
        <label className="access-field">Mot de passe
          <input key={tab} name="password" type="password" autoComplete={tab === 'logistique' ? 'off' : 'current-password'}
            value={password} onChange={event => setPassword(event.target.value)} required maxLength={128} />
        </label>
        {error && <p className="access-error" role="alert">{error}</p>}
        <button className="button full" type="submit" disabled={busy}>{busy
          ? <span role="status" className="access-verification"><span aria-hidden="true" className="cfl-loading-mini" />Vérification du compte…</span>
          : destination}</button>
        <a className="text-link access-back" href="/">← Retour à l’accueil</a>
      </form>
    </main>
  </div>
}
