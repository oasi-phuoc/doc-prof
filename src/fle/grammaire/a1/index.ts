import { physiqueV3 } from './descriptionsV3'
import { calendrier, heure } from './tempsV3'
import { horaires as departs } from './horairesEtTitres'
import { spectacle } from './spectacles'
import { paysages } from './positionsHotel'
import { bus } from './villeBus'
import { paiement } from './pharmacie'
import { douleur } from './cabinet'
import { gestes } from './gestes'
import { buffet } from './fete'
import { rituels } from './habitudes'
import { inscription } from './renseignements'
import { collegues } from './attitudes'
import { logement } from './adresses'
import { depannage } from './depannage'
import { batiment } from './ordres'
import { pratiqueSportive } from './sports'
import { vol } from './aeroport'
import { carte } from './menu'
import { essayage } from './essayage'
import { meteo } from './meteo'
import { portraitsPhysiques } from './portraits'
import { jours, horaires } from './rendez-vous'
import { olderShortSeries, shortSeries } from './lecons'
import { culture } from './culture'
import { town } from './ville'
import { trip } from './voyage'
import { health } from './sante'
import { anatomy } from './corps'
import { food } from './table'
import { shopping } from './achats'
import { descriptions } from './description'
import { persons } from './personnes'
import { home } from './maison'
import { daily } from './journee'
import { school, times } from './temps'
import { instructions } from './actions'

export const a1Banks = [
  ...persons,
  ...descriptions,
  ...home,
  ...daily,
  ...school,
  ...times,
  ...shopping,
  ...food,
  ...anatomy,
  ...health,
  ...trip,
  ...town,
  ...culture,
  ...instructions,
]

const byUnit = new Map([...a1Banks, ...shortSeries].map((bank) => [bank.unit, bank]))
const units: Record<string, string> = {
  'a1-l01-1': 'etreA1',
  'a1-l01-2': 'avoirA1',
  nationalites: 'nationalites',
  metiers: 'metiers',
  'a1-l02': 'a1-l02',
  'a1-l03': 'buffet',
  'a1-l03-2': 'a1-l03',
  'a1-l04': 'logements',
  'a1-l05': 'reparateurs',
  'a1-l05-2': 'a1-l05',
  'a1-l05-3': 'pannes',
  'a1-l06': 'a1-l06',
  'a1-l07': 'inscription',
  'a1-l08': 'rituels',
  'a1-l09': 'a1-l09',
  'a1-l10': 'a1-l10',
  'a1-l11': 'partitifsA1',
  'a1-l11-2': 'a1-l11',
  'a1-l12': 'marche',
  'a1-l13': 'a1-l13',
  'a1-l14': 'a1-l14',
  'a1-l15': 'a1-l15',
  'a1-l16': 'a1-l16',
  'a1-l17': 'a1-l17',
  'a1-l18': 'paysages',
  'a1-l19': 'faireA1',
  'a1-l19-2': 'a1-l19',
  'a1-l20': 'a1-l20',
  'a1-l21': 'portrait',
  'a1-l22': 'dateInvitation',
  'a1-l22-2': 'heureInvitation',
  'a1-l23': 'monCorps',
  'a1-l24': 'meteo',
}

export function a1Lesson(sheet: string, revision?:1|2|3) {
  const unit=units[sheet] ?? units[sheet.replace(/-1$/, '')]
  if (revision===3 || revision===undefined) {
    if (unit==='portrait') return physiqueV3
    if (unit==='dateInvitation') return calendrier
    if (unit==='heureInvitation') return heure
  }
  if (revision===1) {
    const old=olderShortSeries.find(bank=>bank.unit===unit)
    if (old) return old
  }
  // Les anciens tirages de boulangerie étaient associés au marché.
  if (revision!==1 && unit==='a1-l20') return spectacle
  if (revision!==1 && unit==='paysages') return paysages
  if (revision!==1 && unit==='a1-l16') return departs
  if (revision!==1 && unit==='a1-l15') return bus
  if (revision!==1 && unit==='a1-l14') return paiement
  if (revision!==1 && unit==='a1-l13') return douleur
  if (revision!==1 && unit==='monCorps') return gestes
  if (revision!==1 && unit==='buffet') return buffet
  if (revision!==1 && unit==='rituels') return rituels
  if (revision!==1 && unit==='inscription') return inscription
  if (revision!==1 && unit==='a1-l09') return collegues
  if (revision!==1 && unit==='logements') return logement
  if (revision!==1 && unit==='marche') return byUnit.get('quantitesPain')
  if (revision!==1 && ['a1-l05','reparateurs','pannes'].includes(unit)) return depannage.find(bank=>bank.unit===unit)
  if (revision!==1 && unit==='a1-l06') return batiment
  if (revision!==1 && unit==='a1-l19') return pratiqueSportive
  if (revision!==1 && unit==='a1-l17') return vol
  if (revision!==1 && unit==='a1-l11') return carte
  if (revision!==1 && unit==='a1-l10') return essayage
  if (revision!==1 && unit==='meteo') return meteo
  if (revision!==1 && unit==='portrait') return portraitsPhysiques
  if (revision!==1 && unit==='dateInvitation') return jours
  if (revision!==1 && unit==='heureInvitation') return horaires
  return byUnit.get(unit)
}
