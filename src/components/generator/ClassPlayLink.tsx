import { useContext } from 'react'
import { PlayCurrentContext } from '@/interactive/figaro/current'

// Both entry points are staged together. The dedicated pilot remains available
// for review before a deployment opts into the generator integration.
const classPlayEnabled = import.meta.env.VITE_FIGARO_PILOT === 'true'

export function ClassPlayLink({ compact = false }: { compact?: boolean }) {
  const play = useContext(PlayCurrentContext)
  const className = compact ? undefined : 'button small topbar-play'
  if (!classPlayEnabled) return <button type="button" className={className} disabled
    title="Jeu en classe temporairement indisponible">Jouer en classe</button>
  return play ? <button type="button" className={className} onClick={play}>Jouer cette fiche</button>
    : <a className={className} href="/interactif/figaro">Jouer en classe</a>
}
