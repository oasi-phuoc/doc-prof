import { documents, type Support } from './support'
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
import { lecturesA2l01 } from './a2-l01'
import { lecturesAchata2 } from './achatA2'
import { lecturesPaiementa2 } from './paiementA2'
import { lecturesLivraisona2 } from './livraisonA2'
import { lecturesSava2 } from './savA2'
import { lecturesAutoa2 } from './autoA2'
import { lecturesA2l02 } from './a2-l02'
import { lecturesLocationautoa2 } from './locationAutoA2'
import { lecturesA2l03 } from './a2-l03'
import { lecturesVisitea2 } from './visiteA2'
import { lecturesDemenagementa2 } from './demenagementA2'
import { lecturesA2l04 } from './a2-l04'
import { lecturesSejoura2 } from './sejourA2'
import { lecturesBanquea2 } from './banqueA2'
import { lecturesForfaita2 } from './forfaitA2'
import { lecturesReportagea2 } from './reportageA2'
import { lecturesA2l05 } from './a2-l05'
import { lecturesPiqueniquea2 } from './piqueNiqueA2'
import { lecturesA2l06 } from './a2-l06'
import { lecturesSalsaa2 } from './salsaA2'
import { lecturesA2l07 } from './a2-l07'
import { lecturesPreparatifsa2 } from './preparatifsA2'
import { lecturesA2l08 } from './a2-l08'
import { lecturesVentelivresa2 } from './venteLivresA2'
import { lecturesA2l09 } from './a2-l09'
import { lecturesCollectea2 } from './collecteA2'
import { lecturesA2l10 } from './a2-l10'
import { lecturesMenuvegetariena2 } from './menuVegetarienA2'
import { lecturesA2l11 } from './a2-l11'
import { lecturesPoteriea2 } from './poterieA2'
import { lecturesA2l12 } from './a2-l12'
import { lecturesSaladea2 } from './saladeA2'
import { lecturesA2l13 } from './a2-l13'
import { lecturesSentiera2 } from './sentierA2'
import { lecturesA2l14 } from './a2-l14'
import { lecturesGardea2 } from './gardeA2'
import { lecturesA2l15 } from './a2-l15'
import { lecturesParcourssantea2 } from './parcoursSanteA2'
import { lecturesA2l16 } from './a2-l16'
import { lecturesCoursesa2 } from './coursesA2'
import { lecturesA2l17 } from './a2-l17'
import { lecturesLoyersa2 } from './loyersA2'
import { lecturesA2l18 } from './a2-l18'
import { lecturesPausea2 } from './pauseA2'
import { lecturesA2l19 } from './a2-l19'
import { lecturesOrientationa2 } from './orientationA2'
import { lecturesA2l20 } from './a2-l20'
import { lecturesBoulangeriea2 } from './boulangerieA2'

const supplements:Record<string,Support[]> = {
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
  'a2-l01': lecturesA2l01,
  'achatA2': lecturesAchata2,
  'paiementA2': lecturesPaiementa2,
  'livraisonA2': lecturesLivraisona2,
  'savA2': lecturesSava2,
  'autoA2': lecturesAutoa2,
  'a2-l02': lecturesA2l02,
  'locationAutoA2': lecturesLocationautoa2,
  'a2-l03': lecturesA2l03,
  'visiteA2': lecturesVisitea2,
  'demenagementA2': lecturesDemenagementa2,
  'a2-l04': lecturesA2l04,
  'sejourA2': lecturesSejoura2,
  'banqueA2': lecturesBanquea2,
  'forfaitA2': lecturesForfaita2,
  'reportageA2': lecturesReportagea2,
  'a2-l05': lecturesA2l05,
  'piqueNiqueA2': lecturesPiqueniquea2,
  'a2-l06': lecturesA2l06,
  'salsaA2': lecturesSalsaa2,
  'a2-l07': lecturesA2l07,
  'preparatifsA2': lecturesPreparatifsa2,
  'a2-l08': lecturesA2l08,
  'venteLivresA2': lecturesVentelivresa2,
  'a2-l09': lecturesA2l09,
  'collecteA2': lecturesCollectea2,
  'a2-l10': lecturesA2l10,
  'menuVegetarienA2': lecturesMenuvegetariena2,
  'a2-l11': lecturesA2l11,
  'poterieA2': lecturesPoteriea2,
  'a2-l12': lecturesA2l12,
  'saladeA2': lecturesSaladea2,
  'a2-l13': lecturesA2l13,
  'sentierA2': lecturesSentiera2,
  'a2-l14': lecturesA2l14,
  'gardeA2': lecturesGardea2,
  'a2-l15': lecturesA2l15,
  'parcoursSanteA2': lecturesParcourssantea2,
  'a2-l16': lecturesA2l16,
  'coursesA2': lecturesCoursesa2,
  'a2-l17': lecturesA2l17,
  'loyersA2': lecturesLoyersa2,
  'a2-l18': lecturesA2l18,
  'pauseA2': lecturesPausea2,
  'a2-l19': lecturesA2l19,
  'orientationA2': lecturesOrientationa2,
  'a2-l20': lecturesA2l20,
  'boulangerieA2': lecturesBoulangeriea2,
}

export function lecturesPour(unit:string) {
  return documents(unit,supplements[unit] ?? [])
}
