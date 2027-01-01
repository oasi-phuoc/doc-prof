import { Component, Suspense, type ReactNode } from 'react'
import { LoadingScreen } from './LoadingScreen'

type Props = { title: string; description?: string; children: ReactNode }

// Un import dynamique rejeté reste en échec dans React.lazy. Le rechargement
// explicite reprend la même URL, y compris un code de séance ou un QR audio.
function Retry() {
  return <button type="button" className="button" onClick={() => window.location.reload()}>Réessayer</button>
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
    return <Suspense fallback={<LoadingScreen title={title} description={description} />}>{children}</Suspense>
  }
}
