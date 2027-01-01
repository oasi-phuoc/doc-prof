import type { Support } from './support'
import { salutations } from './salutations'
import { identite } from './identite'
import { nationalites } from './nationalites'
import { metiers } from './metiers'
import { famille } from './famille'
import { etatCivil } from './etatCivil'
import { parente } from './parente'
import { descriptionLieu } from './descriptionLieu'
import { portrait } from './portrait'
import { caractere } from './caractere'
import { dateInvitation } from './dateInvitation'
import { mois } from './mois'
import { saisons } from './saisons'
import { heureInvitation } from './heureInvitation'
import { invitations } from './invitations'
import { buffet } from './buffet'
import { adresse } from './adresse'
import { logements } from './logements'
import { pieces } from './pieces'
import { appareils } from './appareils'
import { reparateurs } from './reparateurs'
import { pannes } from './pannes'
import { immeuble } from './immeuble'
import { qualites } from './qualites'
import { voisinage } from './voisinage'
import { animaux } from './animaux'
import { vieClasse } from './vieClasse'
import { horaires } from './a1-l07'
import { campus } from './campus'
import { materiel } from './materiel'
import { devoirs } from './devoirs'
import { inscription } from './inscription'
import { tempsJournee } from './tempsJournee'
import { rituels } from './rituels'
import { toilette } from './a1-l08'
import { troisRepas } from './troisRepas'
import { quotidien } from './quotidien'
import { outilsBureau } from './outilsBureau'
import { collegues } from './a1-l09'
import { entreprise } from './entreprise'
import { essayage } from './a1-l10'
import { cadeaux } from './cadeaux'
import { couleurs } from './couleurs'
import { accessoires } from './accessoires'
import { matieres } from './matieres'
import { tenue } from './tenue'
import { sansViande } from './a1-l11'
import { boissons } from './boissons'
import { marche } from './marche'
import { pain } from './a1-l12'
import { viennoiseries } from './viennoiseries'
import { patisseries } from './patisseries'
import { recette } from './recette'
import { monCorps } from './monCorps'
import { monVisage } from './monVisage'
import { douleurs } from './a1-l13'
import { consultation } from './consultation'
import { symptomes } from './symptomes'
import { soignants } from './soignants'
import { centres } from './centres'
import { pharmacie } from './a1-l14'
import { medicaments } from './medicaments'
import { soins } from './soins'
import { blessures } from './blessures'
import { garde } from './garde'
import { bus } from './a1-l15'
import { itineraire } from './itineraire'
import { lieuxVille } from './lieuxVille'
import { trains } from './a1-l16'
import { billets } from './billets'
import { voiture } from './voiture'
import { autocar } from './autocar'
import { vols } from './a1-l17'
import { bagages } from './bagages'
import { formalites } from './formalites'
import { hotels } from './a1-l18'
import { pension } from './pension'
import { chambre } from './chambre'
import { paysages } from './paysages'
import { meteo } from './meteo'
import { sport } from './a1-l19'
import { spectacles } from './a1-l20'
import { musees } from './musees'
import { lieuxCulturels } from './lieuxCulturels'
import { artistes } from './artistes'

export const supplements:Record<string,Support[]> = {
  salutations, identite, nationalites, metiers,
  'a1-l02': famille,
  etatCivil,
  parente,
  descriptionLieu, portrait, caractere,
  dateInvitation, mois, saisons, heureInvitation,
  'a1-l03': invitations, buffet,
  adresse, logements, 'a1-l04': pieces,
  'a1-l05': appareils, reparateurs, pannes,
  'a1-l06': immeuble, qualites, voisinage, animaux,
  vieClasse,
  'a1-l07': horaires,
  campus,
  materiel,
  devoirs,
  inscription,
  tempsJournee,
  rituels,
  'a1-l08': toilette,
  troisRepas,
  quotidien,
  outilsBureau,
  'a1-l09': collegues,
  entreprise,
  'a1-l10': essayage,
  cadeaux,
  couleurs,
  accessoires,
  matieres,
  tenue,
  'a1-l11': sansViande,
  boissons,
  marche,
  'a1-l12': pain,
  viennoiseries,
  patisseries,
  recette,
  monCorps,
  monVisage,
  'a1-l13': douleurs,
  consultation,
  symptomes,
  soignants,
  centres,
  'a1-l14': pharmacie,
  medicaments,
  soins,
  blessures,
  garde,
  'a1-l15': bus,
  itineraire,
  lieuxVille,
  'a1-l16': trains,
  billets,
  voiture,
  autocar,
  'a1-l17': vols,
  bagages,
  formalites,
  'a1-l18': hotels,
  pension,
  chambre,
  paysages,
  meteo,
  'a1-l19': sport,
  'a1-l20': spectacles,
  musees,
  lieuxCulturels,
  artistes,
}
