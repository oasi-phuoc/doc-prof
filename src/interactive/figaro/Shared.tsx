import { useEffect, useMemo, useState } from 'react'
import { accessSessionId, readAccessPassword } from '@/fiches/password'
import { PALETTE, defaultShapes } from '../domain/palette'
import { DisplayThemeProvider } from '../display-theme'
import { loadLegacyPreferences } from '../legacy-preferences'
import { readClassroomPreferences } from '../preferences'
import { LocalPreparation, RemoteGame } from '../competition/CompetitionPage'
import { createProgrammeRoom, programmeRoomsAvailable, type RoomCapability } from '../competition/client'
import { hasLocalCompetition } from '../competition/storage-key'
import type { CompetitionQuiz } from '../competition/core'
import type { ProgrammeQuiz } from './room'
import type { Palette } from './printed'
import { sessionKey } from './current'
import { rememberConsole, type ConsoleGrant } from './host'
import '../interactive.css'

export type Shared = {
  scope: string
  session: string | null
  round?: string
  quiz: CompetitionQuiz
  localLabels: string[]
  programme?: ProgrammeQuiz
  palette?: Palette
  contrast?: boolean
  verify: () => Promise<boolean>
  playBoard: (seconds: number, disconnected?: boolean) => void
}

const colors = PALETTE.map(c => c.color)
function usePreferences() {
  const [preferences, setPreferences] = useState(loadLegacyPreferences)
  useEffect(() => {
    let active = true
    void readClassroomPreferences(loadLegacyPreferences()).then(value => {
      if (active) setPreferences(value)
    }, () => {})
    return () => { active = false }
  }, [])
  return preferences
}

export function ReopenedRoom({ access, exit }: { access: ConsoleGrant; exit: () => void }) {
  const preferences = usePreferences()
  return <DisplayThemeProvider preferences={preferences}>
    <RemoteGame access={access} onExit={exit} />
  </DisplayThemeProvider>
}

export default function SharedPage({ copy, exit }: { copy: Shared; exit: () => void }) {
  const preferences = usePreferences()
  const [local, setLocal] = useState(false)
  const [host, setHost] = useState<RoomCapability>()
  const [temporary, setTemporary] = useState(false)
  const [seconds, duration] = useState(0)
  const [speed, setSpeed] = useState(false)
  const [credential, setCredential] = useState('')
  const [busy, pending] = useState(false)
  const [failure, warn] = useState('')
  const [service, ready] = useState<boolean>()
  const [attempt, retry] = useState(0)
  const { scope, quiz, programme } = copy
  const localQuiz = useMemo(() => ({ ...quiz, reviewLabels: copy.localLabels }), [quiz, copy.localLabels])
  const active = programme && !!readAccessPassword()
  useEffect(() => {
    if (!active) return
    const controller = new AbortController()
    void programmeRoomsAvailable(controller.signal).then(ok => { if (!controller.signal.aborted) ready(ok) })
    return () => controller.abort()
  }, [active, attempt])

  const settings = { enabled: seconds !== 0, seconds: seconds || 30, speedPoints: seconds > 0 && speed,
    feedbackSeconds: 5, manualReview: true }
  async function launch(remote: boolean) {
    if (busy) return
    pending(true)
    warn('')
    try {
      if (!await copy.verify() || sessionKey() !== scope) { exit(); return }
      if (!remote) { setCredential(''); setLocal(true); return }
      const token = readAccessPassword()
      if (!programme || !token || !credential.trim() || !service) return
      const session = accessSessionId(true)
      const { code, token: hostToken } = await createProgrammeRoom(quiz, settings, programme, credential, token, copy.palette)
      if (sessionKey() !== scope || token !== readAccessPassword() || session !== accessSessionId()) { exit(); return }
      const access = { code, token: hostToken, role: 'host' as const }
      setTemporary(!rememberConsole(scope, access))
      setHost(access)
    } catch (error) {
      warn(error instanceof Error && error.message ? error.message : 'Création impossible. Vérifie la connexion et le compte.')
    } finally { pending(false); setCredential('') }
  }
  if (host || local) return <DisplayThemeProvider preferences={copy.contrast ? { ...preferences, theme: 'high-contrast' } : preferences}>
    {temporary && <p role="status">La salle reste ouverte. Cet onglet ne pourra pas la reprendre après actualisation.</p>}
    {host ? <RemoteGame access={host} onExit={exit} onBoard={() => { exit(); copy.playBoard(seconds, true) }} />
      : <LocalPreparation quiz={localQuiz} settings={settings} colors={copy.palette?.colors ?? colors} shapes={copy.palette?.shapes ?? defaultShapes} onExit={exit} />}
  </DisplayThemeProvider>
  return <div className="fg-page"><main className="fg-stack">
    <div className="fg-row"><h1>Quiz en classe</h1><button disabled={busy} onClick={exit}>Retour au tableau</button></div>
    <p>{copy.round && <strong>{copy.round} · </strong>}{quiz.title} · {quiz.items.length} question(s) · Une mascotte par joueur, sans nom.</p>
    <section className="fg-panel">
      <label>Temps par question<select disabled={busy} value={seconds} onChange={e => duration(Number(e.target.value))}>
        <option value="0">Sans chrono</option>
        {[15, 30, 60, 90, 120].map(n => <option key={n} value={n}>{n} secondes</option>)}
      </select></label>
      {seconds > 0 && <label className="fg-unit"><input type="checkbox" disabled={busy} checked={speed}
        onChange={e => setSpeed(e.target.checked)} /> Bonus de rapidité</label>}
      <p>Réponse juste · {seconds > 0 && speed ? '500 à 1 000' : '1 000'} points. L’enseignant décide quand passer à la question suivante.</p>
    </section>
    <section className="fg-panel">
      <h2>Sur les téléphones</h2>
      {!programme ? <p>Seuls les QCM du programme sans ajout personnel ni fichier joint peuvent rejoindre une salle.</p>
        : !active ? <p>Reconnecte ton compte pour ouvrir une salle.</p>
        : service === undefined ? <p role="status">Vérification des salles…</p>
        : !service ? <>
          <p role="status">Les téléphones ne peuvent pas se connecter. Le même quiz reste disponible au tableau ou sur cet appareil.</p>
          <button disabled={busy} onClick={() => { ready(undefined); retry(attempt + 1) }}>Réessayer la connexion</button>
        </>
        : <>
          <p>Vérifie le contenu avant le partage. Le serveur contrôle les droits sur les activités déclarées. Les élèves voient les questions proposées par l’enseignant et les choix. Ils rejoignent la salle avec un code ou le QR.</p>
          <label>Clé enseignant<input type="password" autoComplete="off" disabled={busy}
            value={credential} onChange={e => setCredential(e.target.value)} /></label>
          <button disabled={!credential.trim() || busy} className="fg-primary" onClick={() => launch(true)}>Créer la salle</button>
        </>}
      {failure && <p role="alert">{failure}</p>}
      {(!active || service === false || failure) &&
        <button disabled={busy} onClick={() => { exit(); copy.playBoard(seconds) }}>Jouer au tableau</button>}
    </section>
    <section className="fg-panel">
      <h2>Sur cet appareil</h2>
      <p>Passez-vous l’appareil à tour de rôle. Après le chargement, le défi fonctionne hors connexion.</p>
      <button disabled={busy} onClick={() => launch(false)}>{hasLocalCompetition(quiz.id) ? 'Reprendre le défi local' : 'Préparer le défi local'}</button>
    </section>
  </main></div>
}
