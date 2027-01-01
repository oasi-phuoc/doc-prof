import type { ComponentType } from 'react'
import type { Cas } from '../cahier/Elements'
import { Bureau, Collegues, Entreprise } from './Chapitres'

export const rendus:Record<string,ComponentType<Cas>>={outilsBureau:Bureau,'a1-l09':Collegues,entreprise:Entreprise}
