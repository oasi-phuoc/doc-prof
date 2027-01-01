import type { Lecon } from '../cahier/modele'
import type { Cas } from '../cahier/Elements'
import type { ComponentType } from 'react'

// A1.11 à A1.14. Chaque chapitre déclare les fiches de ses propres modèles.
export const programmes:Record<string,Lecon>={}
export const rendus:Record<string,ComponentType<Cas>>={}
