import { navigateTo } from './routing'

const classPlayEnabled = false

export function ClassPlayLink({compact=false}:{compact?:boolean}) {
  const className = compact ? undefined : 'button small topbar-play'
  if (!classPlayEnabled) return <button type="button" className={className} disabled
    title="Jeu en classe temporairement indisponible">Jouer en classe</button>
  return <a className={className} href="/interactif" onClick={event=>{
    if (compact || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigateTo('/interactif')
    window.dispatchEvent(new PopStateEvent('popstate'))
  }}>Jouer en classe</a>
}
