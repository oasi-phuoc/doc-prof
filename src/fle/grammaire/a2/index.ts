import { makeBank } from '../model'
import { commune } from '../commune'
import { stay } from '../sejour'
import { banking } from '../banque'
import { phone } from '../forfait'
import { pottery } from '../poterie'
import { painting } from '../peinture'
import { events } from './temps'
import { stories } from './recits'
import { encounters } from './rencontres'
import { clubs } from './association'
import { durations } from './duree'
import { pronouns } from './pronoms'
import { health } from './sante'
import { shopping } from './achats'
import { holidays } from './vacances'
import { food } from './repas'
import { work } from './emploi'
import { comparisons } from './comparaison'
import { timelines } from './etapes'
import { contrasts } from './contraste'

const directRule =
  'Remplace le nom par le, la ou les. Devant une voyelle ou un h muet, le et la deviennent l’. Je prends la tasse → Je la prends.'
const reuse = 'Réponds avec le, la, l’ ou les. Ne répète pas le nom.'
const past = 'Raconte ce qui s’est passé. Utilise le passé composé avec avoir.'
export const a2Banks = [
  makeBank(
    'a2-l04',
    'Mets avoir au présent. Ajoute le participe passé du verbe. Je signe → J’ai signé.',
    past,
    commune,
  ),
  makeBank(
    'sejourA2',
    'Utilise avoir au présent et le participe passé. Par exemple, recevoir devient « j’ai reçu ».',
    past,
    stay,
  ),
  makeBank(
    'banqueA2',
    'Au passé composé, place ne et pas autour de l’auxiliaire. Exemple · Je n’ai pas payé.',
    'Dis non. Utilise le passé composé avec ne … pas.',
    banking,
  ),
  makeBank(
    'forfaitA2',
    'Raconte les étapes au passé composé avec avoir. D’abord, j’ai lu le contrat. Puis, j’ai signé.',
    past,
    phone,
  ),
  makeBank('poterieA2', directRule, reuse, pottery),
  makeBank('a2-l12', directRule, reuse, painting),
  ...events,
  ...stories,
  ...encounters,
  ...clubs,
  ...durations,
  ...pronouns,
  ...health,
  ...shopping,
  ...holidays,
  ...food,
  ...work,
  ...comparisons,
  ...timelines,
  ...contrasts,
]

const byUnit = new Map(a2Banks.map((bank) => [bank.unit, bank]))

// La fiche de leçon porte le suffixe -1 dans le catalogue uniquement.
export function a2Lesson(sheet: string) {
  return byUnit.get(sheet.replace(/-1$/, ''))
}
