import type { ReactNode } from 'react'
import type { A2Unit } from '../dossier/a2'
import scenes from './dossier-images.json'

type Props = {
  lesson: string
  unit?: string
  kind: 'grammaire' | 'oral'
  children: ReactNode
}

// Les activités de base gardent leur scène. Dans un dossier, le dessin
// accompagne uniquement la situation pour laquelle il a été préparé.
const targets: Partial<Record<keyof typeof scenes, Record<Props['kind'], A2Unit>>> = {
  'a2-l01': { grammaire: 'savA2', oral: 'savA2' },
  'a2-l02': { grammaire: 'a2-l02', oral: 'a2-l02' },
  'a2-l03': { grammaire: 'demenagementA2', oral: 'a2-l03' },
  'a2-l04': { grammaire: 'sejourA2', oral: 'sejourA2' },
}

export function DossierScene({ lesson, unit, kind, children }: Props) {
  const target = targets[lesson as keyof typeof scenes]?.[kind] ?? lesson
  if (unit && unit !== target) return <>{children}</>
  const alt = scenes[lesson as keyof typeof scenes]?.[kind]
  if (!alt) return <>{children}</>
  return <div className="fle-dossier-scene">
    <img src={`/lib/images/grammaire/fle/parcours/${lesson}-${kind}.webp`} alt={alt}/>
    {children}
  </div>
}
