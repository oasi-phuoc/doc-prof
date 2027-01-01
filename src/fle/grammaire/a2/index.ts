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
import { oppositions } from './oppositions'
import { parcoursPro } from './parcoursPro'
import { motifs } from './motifs'
import { stages } from './stages'
import { souffler } from './souffler'
import { repereRepas } from './repereRepas'
import { habitudes } from './habitudes'
import { consultations } from './consultations'
import { projets } from './projets'
import { destinataires } from './destinataires'
import { objets } from './objets'
import { horaires } from './horaires'
import { solidarite } from './solidarite'
import { relatives } from './relatives'
import { organisation } from './organisation'
import { convives } from './convives'
import { actualites } from './actualites'
import { habiter } from './habiter'
import { mobilite } from './mobilite'
import { echanges } from './echange'
import { electro } from './electro'
import { tickets } from './tickets'
import { mairie } from './mairie'
import { forfait } from './abonnement'
import { permis } from './permis'
import { guichet } from './operations'
import { offres } from './offres'
import { timelines } from './etapes'
import { contrasts } from './contraste'
import { reprises } from './reprises'

const directRule =
  'Remplacez le nom par le, la ou les. Devant une voyelle ou un h muet, le et la deviennent l’. Je prends la tasse → Je la prends.'
const reuse = 'Répondez avec le, la, l’ ou les. Ne répétez pas le nom.'
const past = 'Racontez ce qui s’est passé. Utilisez le passé composé avec avoir.'
export const originalA2 = [
  makeBank(
    'a2-l04',
    'Mettez avoir au présent. Ajoutez le participe passé du verbe. Je signe → J’ai signé.',
    past,
    commune,
  ),
  makeBank(
    'sejourA2',
    'Utilisez avoir au présent et le participe passé. Par exemple, recevoir devient « j’ai reçu ».',
    past,
    stay,
  ),
  makeBank(
    'banqueA2',
    'Au passé composé, placez ne et pas autour de l’auxiliaire. Exemple · Je n’ai pas payé.',
    'Dites non. Utilisez le passé composé avec ne … pas.',
    banking,
  ),
  makeBank(
    'forfaitA2',
    'Racontez les étapes au passé composé avec avoir. D’abord, j’ai lu le contrat. Puis, j’ai signé.',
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

const revisions = new Map([...reprises,...offres,guichet,permis,forfait,mairie,...tickets,echanges,electro,...mobilite,...habiter,...actualites,...convives,...organisation,...relatives,...solidarite,...horaires,...objets,...destinataires,...projets,...consultations,...habitudes,...repereRepas,...souffler,...stages,...motifs,...parcoursPro,...oppositions].map(bank=>[bank.unit,bank]))
export const a2Banks = originalA2.map(bank=>revisions.get(bank.unit) ?? bank)
const byUnit = new Map(a2Banks.map((bank) => [bank.unit, bank]))

// La fiche de leçon porte le suffixe -1 dans le catalogue uniquement.
export function a2Lesson(sheet: string, revision?:1|2|3) {
  const unit = sheet.replace(/-1$/, '')
  return revision===1 ? originalA2.find(bank=>bank.unit===unit) : byUnit.get(unit)
}
