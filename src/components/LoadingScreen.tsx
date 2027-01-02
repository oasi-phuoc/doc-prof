import { useId } from 'react'

type Props = { progressLabel?: string; progress?: number; children?: React.ReactNode; title?: string; description?: React.ReactNode; variant?: 'page' | 'panel' | 'inline' }

/** Shared route and data loading UI; no worksheet banks, images or timers to load. */
export function LoadingScreen({ title = 'Ouverture de ClairFLE', description = 'Votre espace arrive…', variant = 'page', progress, progressLabel = 'Ouverture du créateur', children }: Props) {
  if (variant === 'inline') return <div className="cfl-loading-inline" role="status" aria-live="polite" aria-label={title}><span data-ci-motion aria-hidden="true" className="cfl-loading-mini" /><span>{title}</span></div>
  const Root = variant === 'page' ? 'main' : 'section'
  const Heading = variant === 'page' ? 'h1' : 'h2'
  return <Root className={`cfl-loading cfl-loading--${variant}`} data-loading-screen={variant}>
    <div className="cfl-loading-body" role="status" aria-live="polite" aria-atomic="true" aria-label={title}>
      <div className="cfl-loading-scene" aria-hidden="true">
        <span data-ci-motion className="cfl-loading-orbit" />
        <span data-ci-motion className="cfl-loading-dot cfl-loading-dot--one" /><span data-ci-motion className="cfl-loading-dot cfl-loading-dot--two" /><span data-ci-motion className="cfl-loading-dot cfl-loading-dot--three" />
        <span data-ci-motion className="cfl-loading-logo"><span className="cfl-loading-mark"><i /><i /><i /></span></span>
      </div>
      <span className="cfl-loading-brand">Clair<span>FLE</span></span>
      <LoadingMeter label={progressLabel} value={progress} />
      <Heading>{title}</Heading>
      <p>{description}</p>
      {children}
    </div>
  </Root>
}

// Deux longueurs d’écran. La vague recule d’une longueur pendant que
// le voilier parcourt les deux, sur la même courbe et à vitesse constante.
const wavePath = 'M4 37' + 'c8 -8 16 -8 24 0s16 8 24 0'.repeat(10)

export function LoadingMeter({ label, value, max = 100 }: { label: string; value?: number; max?: number }) {
  const gradient = useId()
  const percent = value === undefined || max <= 0 ? undefined
    : Math.max(0, Math.min(100, Math.round(100 * value / max)))
  return <div className="cfl-loading-meter">
    {percent !== undefined && <>
      <strong aria-hidden="true">{percent} %</strong>
      <progress aria-label={label} max={max} value={value} />
    </>}
    <svg className="cfl-loading-wave" viewBox="0 0 248 50" aria-hidden="true">
      <defs>
        <linearGradient id={gradient}>
          <stop stopColor="#6930c7" />
          <stop offset="1" stopColor="#9049e9" />
        </linearGradient>
      </defs>
      <g className="cfl-loading-sea" data-ci-motion>
        <g fill="none" strokeWidth="6" strokeLinecap="round">
          <path className="cfl-loading-track" d={wavePath} pathLength="200" strokeDasharray="100 200" />
          <path className="cfl-loading-fill" d={wavePath} pathLength="200" data-ci-motion
            stroke={`url(#${gradient})`} strokeDasharray={`${percent ?? 50} 200`} opacity={percent === 0 ? 0 : 1} />
        </g>
        <path className="cfl-loading-boat" data-ci-motion style={{ offsetPath: `path("${wavePath}")` }}
          fill="currentColor" d="M-1 -26Q-10 -19 -11 -9H-1ZM1 -22L11 -9H1ZM-13 -6H13L9 -1Q8 0 6 0H-6Q-10 0 -13 -6Z" />
      </g>
    </svg>
  </div>
}
