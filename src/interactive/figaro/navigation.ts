import { useEffect, useEffectEvent } from 'react'

const inGame = () => location.pathname.replace(/\/+$/, '') === '/interactif/figaro' && !location.search && !location.hash
const base = 'figaro-base'
const step = 'figaro-local'

/** A single disposable history entry handles Back while preparing or playing.
 * No content or ID goes into history, and other routes still reach the app. */
export function useGameBack(active: boolean, back: () => void) {
  const leave = useEffectEvent(back)
  useEffect(() => {
    if (!inGame()) return
    const push = () => history.pushState({ screen: step }, '', location.href)
    const previous = (event: PopStateEvent) => {
      if (!inGame() || event.state?.screen !== base) return
      event.stopImmediatePropagation()
      if (!active) { history.back(); return }
      push()
      leave()
    }
    if (history.state?.screen !== step && history.state?.screen !== base) {
      history.replaceState({ screen: base }, '', location.href)
    }
    window.addEventListener('popstate', previous, true)
    if (active && history.state?.screen === base) push()
    return () => window.removeEventListener('popstate', previous, true)
  }, [active])
}

export function returnToWorksheet() {
  history.go(history.state?.screen === step ? -2 : -1)
}
