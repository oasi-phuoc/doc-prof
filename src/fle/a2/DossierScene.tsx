import type { ReactNode } from 'react'
import scenes from './dossier-images.json'

type Props = {
  lesson: string
  kind: 'grammaire' | 'oral'
  children: ReactNode
}

// Ces images se rapportent aux phrases et aux rôles du dossier de base.
// Un autre sous-thème ou un tirage de la banque a son propre contexte.
export function DossierScene({ lesson, kind, children }: Props) {
  const alt = scenes[lesson as keyof typeof scenes]?.[kind]
  if (!alt) return <>{children}</>
  return <div className="fle-dossier-scene">
    <img src={`/lib/images/grammaire/fle/parcours/${lesson}-${kind}.webp`} alt={alt}/>
    {children}
  </div>
}
