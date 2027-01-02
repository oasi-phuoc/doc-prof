import { useContext } from 'react'
import { figaroShortcutsEnabled, PlayCurrentContext } from '@/interactive/figaro/current'

export function ClassPlayLink({ compact = false }: { compact?: boolean }) {
  const play = useContext(PlayCurrentContext)
  const className = compact ? undefined : 'button small topbar-play'
  if (!figaroShortcutsEnabled) return <button type="button" className={className} disabled
    title="Jeu en classe temporairement indisponible">Jouer en classe</button>
  return play ? <button type="button" className={className} onClick={play}>Jouer cette fiche</button>
    : <a className={className} href="/interactif/figaro">Jouer en classe</a>
}
