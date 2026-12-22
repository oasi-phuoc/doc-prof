import { qualites } from './qualites'
import { immeuble } from './immeuble'
import { pannes } from './pannes'
import { reparateurs } from './reparateurs'
import { appareils } from './appareils'
import { pieces } from './pieces'
import { logements } from './logements'
import { adresse } from './adresse'
import { buffet } from './buffet'
import { invitations } from './invitations'
import { identite } from './identite'
import { nationalites } from './nationalites'
import { metiers } from './metiers'
import { famille } from './famille'
import { etatCivil } from './etatCivil'
import { parente } from './parente'
import { portrait } from './portrait'
import { dateInvitation } from './dateInvitation'
import { saisons } from './saisons'
import { heureInvitation } from './heureInvitation'
import { vieClasse } from './vieClasse'
import { animaux } from './animaux'
import { voisinage } from './voisinage'
import { horaires } from './horaires'
import { campus } from './campus'
import { materiel } from './materiel'
import { devoirs } from './devoirs'
import { inscription } from './inscription'
import { tempsJournee } from './tempsJournee'
import { rituels } from './rituels'
import { toilette } from './toilette'
import { troisRepas } from './troisRepas'
import { quotidien } from './quotidien'
import { outilsBureau } from './outilsBureau'
import { collegues } from './collegues'
import { entreprise } from './entreprise'
import { essayage } from './essayage'
import { cadeaux } from './cadeaux'
import { couleurs } from './couleurs'
import { accessoires } from './accessoires'
import { matieres } from './matieres'
import { tenue } from './tenue'
import { vegetarien } from './vegetarien'
import { boissons } from './boissons'

export const illustratedReadings = { identite, nationalites, metiers, 'a1-l02': famille, 'a1-l03': invitations, buffet, adresse, logements, 'a1-l04': pieces, 'a1-l05': appareils, reparateurs, pannes, 'a1-l06': immeuble, qualites,
  etatCivil: etatCivil.map(item => item.lecture),
  parente: parente.map(item => item.lecture),
}
const pending = { portrait, dateInvitation, saisons, heureInvitation, vieClasse, animaux, voisinage, 'a1-l07': horaires, campus, materiel, devoirs, inscription, tempsJournee, rituels, 'a1-l08': toilette, troisRepas, quotidien, outilsBureau, 'a1-l09': collegues, entreprise, 'a1-l10': essayage, cadeaux, couleurs, accessoires, matieres, tenue, 'a1-l11': vegetarien, boissons }
export const a1Readings = {
  ...illustratedReadings,
  portrait: portrait.map(item => item.lecture),
  dateInvitation: dateInvitation.map(item => item.lecture),
  saisons: saisons.map(item => item.lecture),
  heureInvitation: heureInvitation.map(item => item.lecture),
  vieClasse: vieClasse.map(item => item.lecture),
  animaux: animaux.map(item => item.lecture),
  voisinage: voisinage.map(item => item.lecture),
  'a1-l07': horaires.map(item => item.lecture),
  campus: campus.map(item => item.lecture),
  materiel: materiel.map(item => item.lecture),
  devoirs: devoirs.map(item => item.lecture),
  inscription: inscription.map(item => item.lecture),
  tempsJournee: tempsJournee.map(item => item.lecture),
  rituels: rituels.map(item => item.lecture),
  'a1-l08': toilette.map(item => item.lecture),
  troisRepas: troisRepas.map(item => item.lecture),
  quotidien: quotidien.map(item => item.lecture),
  outilsBureau: outilsBureau.map(item => item.lecture),
  'a1-l09': collegues.map(item => item.lecture),
  entreprise: entreprise.map(item => item.lecture),
  'a1-l10': essayage.map(item => item.lecture),
  cadeaux: cadeaux.map(item => item.lecture),
  couleurs: couleurs.map(item => item.lecture),
  accessoires: accessoires.map(item => item.lecture),
  matieres: matieres.map(item => item.lecture),
  tenue: tenue.map(item => item.lecture),
  'a1-l11': vegetarien.map(item => item.lecture),
  boissons: boissons.map(item => item.lecture),
}

// L’emplacement et la lecture restent associés quand on change de niveau ou de tirage.
export function plannedIllustrations(unit: string) {
  return Object.hasOwn(pending, unit) ? pending[unit as keyof typeof pending] : undefined
}
