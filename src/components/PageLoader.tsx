import { Component, Suspense, useEffect, useState, type ReactNode } from 'react'
import { LoadingScreen } from './LoadingScreen'

type Props = { title: string; description?: string; children: ReactNode }

// Un import dynamique rejeté reste en échec dans React.lazy. Le rechargement
// explicite reprend la même URL, y compris un code de séance ou un QR audio.
function Retry() {
  return <button type="button" className="button" onClick={() => window.location.reload()}>Réessayer</button>
}

function Waiting({ title, description }: Omit<Props, 'children'>) {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 12000)
    return () => window.clearTimeout(timer)
  }, [])
  return <LoadingScreen title={title} description={description}>
    {slow && <div className="cfl-opening-recovery">
      <p>Le chargement prend plus de temps que prévu. Vous pouvez patienter ou réessayer.</p>
      <Retry />
    </div>}
  </LoadingScreen>
}

export class PageLoader extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    const { title, description, children } = this.props
    if (this.state.failed) return <main className="access-main">
      <section className="access-card" role="alert">
        <h1>Impossible d’afficher cette page</h1>
        <p>Vérifiez votre connexion, puis réessayez.</p>
        <Retry />
      </section>
    </main>
    return <Suspense fallback={<Waiting title={title} description={description} />}>{children}</Suspense>
  }
}
