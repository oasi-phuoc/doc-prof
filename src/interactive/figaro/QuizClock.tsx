import { useEffect, useEffectEvent, useRef, useState } from 'react'

/** One clock per phase. Unmounting cancels the timer, pausing freezes it.
 * Elapsed time derives from a monotonic clock, independent of timer jitter. */
export function QuizClock({ milliseconds, paused, feedback, done, save }: {
  milliseconds: number; paused: boolean; feedback: boolean; done: () => void
  save: (remaining: number) => void
}) {
  const left = useRef(milliseconds)
  const [remaining, display] = useState(Math.ceil(milliseconds / 1000))
  const finish = useEffectEvent(done)
  const remember = useEffectEvent(save)
  useEffect(() => {
    if (paused) return
    let tick: number
    const deadline = performance.now() + left.current
    const update = () => {
      left.current = Math.max(0, Math.ceil(deadline - performance.now()))
      if (!left.current) { finish(); return }
      display(Math.ceil(left.current / 1000))
      remember(left.current)
      tick = window.setTimeout(update, Math.min(left.current, 1000))
    }
    tick = window.setTimeout(update, Math.min(left.current, 1000))
    return () => {
      window.clearTimeout(tick)
      left.current = Math.max(0, Math.ceil(deadline - performance.now()))
    }
  }, [paused])
  return paused ? null : <div role="timer" aria-live="off" className="fg-badge">
    {feedback ? 'Suite automatique dans' : 'Temps restant ·'} {remaining} s
  </div>
}
