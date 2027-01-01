import { lazy, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { applyBaseFontSize, readBaseFontSize } from '@/components/generator/typography'
import App from './App.tsx'
import { PageLoader } from './components/PageLoader'

applyBaseFontSize(readBaseFontSize(), false)
applyBaseFontSize(readBaseFontSize('tcm-csc'), false, 'tcm-csc')
applyBaseFontSize(readBaseFontSize('tcm-cfr'), false, 'tcm-cfr')

const selection = new URLSearchParams(window.location.search).get('audio-fle')
const Lecteur = lazy(() => import('./fle/vocabulaire/Lecteur'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {selection && window.location.pathname === '/'
      ? <PageLoader title="Chargement de l’audio" description="Préparation de la piste…"><Lecteur selection={selection}/></PageLoader>
      : <App />}
  </StrictMode>,
)
