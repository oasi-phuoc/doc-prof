type Props = { progressLabel?: string; progress?: number; children?: React.ReactNode; title?: string; description?: React.ReactNode; variant?: 'page' | 'panel' | 'inline' }

/** Shared route and data loading UI; no worksheet banks, images or timers to load. */
export function LoadingScreen({ title = 'Ouverture de ClairFLE', description = 'Votre espace arrive…', variant = 'page', progress, progressLabel = 'Ouverture du créateur', children }: Props) {
  if (variant === 'inline') return <div className="cfl-loading-inline" role="status" aria-live="polite" aria-label={title}><span data-ci-motion aria-hidden="true" className="cfl-loading-mini" /><span>{title}</span></div>
  const Root = variant === 'page' ? 'main' : 'section'
  const Heading = variant === 'page' ? 'h1' : 'h2'
  return <Root className={`cfl-loading cfl-loading--${variant}`} data-loading-screen={variant}>
    <div className="cfl-loading-body" role="status" aria-live="polite" aria-atomic="true" aria-label={title}>
      <div className="cfl-loading-scene" aria-hidden="true">
        {variant === 'page' && progress !== undefined && <svg className="cfl-loading-ring" viewBox="0 0 120 120" fill="none" strokeWidth="3">
          <circle cx="60" cy="60" r="57" stroke="#e5d9fa"/>
          <circle cx="60" cy="60" r="57" stroke="#7132c9" pathLength="100" strokeDasharray="100"
            strokeDashoffset={100-progress} transform="rotate(-90 60 60)"/>
        </svg>}
        <span data-ci-motion className="cfl-loading-orbit" />
        <span data-ci-motion className="cfl-loading-dot cfl-loading-dot--one" /><span data-ci-motion className="cfl-loading-dot cfl-loading-dot--two" /><span data-ci-motion className="cfl-loading-dot cfl-loading-dot--three" />
        <span data-ci-motion className="cfl-loading-logo"><span className="cfl-loading-mark"><i /><i /><i /></span></span>
      </div>
      <span className="cfl-loading-brand">Clair<span>FLE</span></span>
      <Heading>{title}</Heading>
      <p>{description}</p>
      {progress === undefined ? <div className="cfl-loading-track" aria-hidden="true"><span data-ci-motion /></div> : variant === 'page' ?
        <strong role="progressbar" aria-label={progressLabel} aria-valuenow={progress}>{progress} %</strong> : <>
        <strong>{progress} %</strong>
        <progress aria-label={progressLabel} max={100} value={progress} />
      </>}
      {children}
    </div>
  </Root>
}
