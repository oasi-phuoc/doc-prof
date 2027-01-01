import { documents, type Support } from './lectures/support'
import { salutations } from './lectures/salutations'
import { identite } from './lectures/identite'
import { nationalites } from './lectures/nationalites'
import { metiers } from './lectures/metiers'
import { famille } from './lectures/famille'
import { etatCivil } from './lectures/etatCivil'
import { parente } from './lectures/parente'
import { descriptionLieu } from './lectures/descriptionLieu'
import { portrait } from './lectures/portrait'
import { caractere } from './lectures/caractere'
import { dateInvitation } from './lectures/dateInvitation'
import { mois } from './lectures/mois'
import { saisons } from './lectures/saisons'
import { heureInvitation } from './lectures/heureInvitation'
import { invitations } from './lectures/invitations'
import { buffet } from './lectures/buffet'
import { adresse } from './lectures/adresse'
import { logements } from './lectures/logements'
import { pieces } from './lectures/pieces'
import { appareils } from './lectures/appareils'
import { reparateurs } from './lectures/reparateurs'
import { pannes } from './lectures/pannes'
import { immeuble } from './lectures/immeuble'
import { qualites } from './lectures/qualites'
import { voisinage } from './lectures/voisinage'
import { animaux } from './lectures/animaux'
import { vieClasse } from './lectures/vieClasse'
import { horaires } from './lectures/a1-l07'
import { campus } from './lectures/campus'
import { materiel } from './lectures/materiel'
import { devoirs } from './lectures/devoirs'
import { inscription } from './lectures/inscription'
import { tempsJournee } from './lectures/tempsJournee'
import { rituels } from './lectures/rituels'
import { toilette } from './lectures/a1-l08'
import { troisRepas } from './lectures/troisRepas'
import { quotidien } from './lectures/quotidien'
import { outilsBureau } from './lectures/outilsBureau'
import { collegues } from './lectures/a1-l09'
import { entreprise } from './lectures/entreprise'
import { essayage } from './lectures/a1-l10'
import { cadeaux } from './lectures/cadeaux'
import { couleurs } from './lectures/couleurs'
import { accessoires } from './lectures/accessoires'
import { matieres } from './lectures/matieres'
import { tenue } from './lectures/tenue'
import { sansViande } from './lectures/a1-l11'
import { boissons } from './lectures/boissons'
import { marche } from './lectures/marche'
import { pain } from './lectures/a1-l12'
import { viennoiseries } from './lectures/viennoiseries'
import { patisseries } from './lectures/patisseries'
import { recette } from './lectures/recette'
import { monCorps } from './lectures/monCorps'
import { monVisage } from './lectures/monVisage'
import { douleurs } from './lectures/a1-l13'
import { consultation } from './lectures/consultation'
import { symptomes } from './lectures/symptomes'
import { soignants } from './lectures/soignants'
import { centres } from './lectures/centres'
import { pharmacie } from './lectures/a1-l14'
import { medicaments } from './lectures/medicaments'
import { soins } from './lectures/soins'
import { blessures } from './lectures/blessures'
import { garde } from './lectures/garde'
import { bus } from './lectures/a1-l15'
import { itineraire } from './lectures/itineraire'
import { lieuxVille } from './lectures/lieuxVille'
import { trains } from './lectures/a1-l16'
import { billets } from './lectures/billets'
import { voiture } from './lectures/voiture'
import { autocar } from './lectures/autocar'
import { vols } from './lectures/a1-l17'
import { bagages } from './lectures/bagages'
import { formalites } from './lectures/formalites'
import { hotels } from './lectures/a1-l18'
import { pension } from './lectures/pension'
import { chambre } from './lectures/chambre'
import { paysages } from './lectures/paysages'
import { meteo } from './lectures/meteo'
import { sport } from './lectures/a1-l19'
import { spectacles } from './lectures/a1-l20'
import { musees } from './lectures/musees'
import { lieuxCulturels } from './lectures/lieuxCulturels'
import { artistes } from './lectures/artistes'
import { lecturesA2l01 } from './lectures/a2-l01'
import { lecturesAchata2 } from './lectures/achatA2'
import { lecturesPaiementa2 } from './lectures/paiementA2'
import { lecturesLivraisona2 } from './lectures/livraisonA2'
import { lecturesSava2 } from './lectures/savA2'
import { lecturesAutoa2 } from './lectures/autoA2'
import { lecturesA2l02 } from './lectures/a2-l02'
import { lecturesLocationautoa2 } from './lectures/locationAutoA2'
import { lecturesA2l03 } from './lectures/a2-l03'
import { lecturesVisitea2 } from './lectures/visiteA2'
import { lecturesDemenagementa2 } from './lectures/demenagementA2'
import { lecturesA2l04 } from './lectures/a2-l04'
import { lecturesSejoura2 } from './lectures/sejourA2'
import { lecturesBanquea2 } from './lectures/banqueA2'
import { lecturesForfaita2 } from './lectures/forfaitA2'
import { lecturesReportagea2 } from './lectures/reportageA2'
import { lecturesA2l05 } from './lectures/a2-l05'
import { lecturesPiqueniquea2 } from './lectures/piqueNiqueA2'
import { lecturesA2l06 } from './lectures/a2-l06'
import { lecturesSalsaa2 } from './lectures/salsaA2'
import { lecturesA2l07 } from './lectures/a2-l07'
import { lecturesPreparatifsa2 } from './lectures/preparatifsA2'
import { lecturesA2l08 } from './lectures/a2-l08'
import { lecturesVentelivresa2 } from './lectures/venteLivresA2'
import { lecturesA2l09 } from './lectures/a2-l09'
import { lecturesCollectea2 } from './lectures/collecteA2'
import { lecturesA2l10 } from './lectures/a2-l10'
import { lecturesMenuvegetariena2 } from './lectures/menuVegetarienA2'
import { lecturesA2l11 } from './lectures/a2-l11'
import { lecturesPoteriea2 } from './lectures/poterieA2'
import { lecturesA2l12 } from './lectures/a2-l12'
import { lecturesSaladea2 } from './lectures/saladeA2'
import { lecturesA2l13 } from './lectures/a2-l13'
import { lecturesSentiera2 } from './lectures/sentierA2'
import { poster } from './affiches'
import { tcfExerciseById } from '@/tcf/loader'
import type { TcfCeExercise } from '@/tcf/types'
import { writingBank, type Ecrit } from '../ecriture/bank'
import { readingBank } from '../lectures/bank'
import { scenarios } from '../scenarios/scenes'
import { correspondenceTasks } from './correspondance'
import { initiatives } from './initiatives'
import { homeTasks } from './maison'
import { invitationTasks } from './invitations'
import { timeTasks } from './temps'
import { descriptionTasks } from './description'
import { occupations } from './metiers'
import { introductions } from './faire-connaissance'
import { greetings } from './salutations'
import readings from './selection.json'
import replies from './reponses.json'

export const labels = {
  situation:'Situation de départ', dialogue:'Dialogue', mail:'Courriel reçu', sent:'Courriel envoyé',
  sms:'Message sur téléphone', advert:'Affiche publicitaire', notice:'Avis et règlement',
  news:'Bulletin d’information', announcement:'Annonce', story:'Récit et témoignage',
}
export type Genre = keyof typeof labels
export type Layout = { genre:Genre, from?:string, to?:string, thread?:boolean, image?:[string,string] }
export type Assignment = Layout & { row:Ecrit }
export type Reading = Layout & { title:string, source:Pick<TcfCeExercise,'id'|'questions'> & {support:{texte:string}} }
type Group = {units:string, ids:string[]}

// Les numéros du premier catalogue sont utilisés dans les fiches enregistrées.
// Les compléments commencent après ce catalogue, même si le filtre masque un format.
function linked<T>(groups:Group[],adapt:(id:string)=>T,more?:(unit:string)=>T[]) {
  const cache=new Map<string,T[]>()
  return (unit:string) => {
    if (!cache.has(unit)) {
      const ids=groups.filter(group=>group.units.split(' ').includes(unit)).flatMap(group=>group.ids)
      const rows=[...new Set(ids)].map(adapt)
      if (more) rows.push(...more(unit))
      cache.set(unit,rows)
    }
    return cache.get(unit)!
  }
}

function reading(id:string):Reading {
  const source=tcfExerciseById(id)
  if (source?.competence!=='CE') throw Error('Lecture FLE introuvable · '+id)
  if (source.type_exercice==='sms') return {source,title:source.scene || source.theme || 'Message de '+source.support.expediteur,genre:'sms',from:source.support.expediteur}
  if (source.type_exercice==='email') {
    const {de,a,objet}=source.support
    return {source,title:objet,genre:'mail',from:de,to:a}
  }
  const title=source.support.titre
  const image=poster(id)
  if (image) return {title,genre:"advert",image,source}
  const genre = /règlement|règles|consignes|convocation|notice|propreté|hygiène|conseils|informations voyageurs/i.test(title) ? 'notice' :
    /journal|prix du cinéma|nouveau tram|reportage|interview|réouverture|coup de cœur|article|série|télévision|sortie de la semaine|nouvell[e] carrière/i.test(title) || source.niveau==='A2-B1' ? 'news' : 'announcement'
  return {title,genre,source}
}

function reply(id:string):Assignment {
  const doc=tcfExerciseById(id)
  if (doc?.competence!=='PE' || (doc.type_exercice!=='sms_reponse' && doc.type_exercice!=='email_reponse'))
    throw Error('Production FLE introuvable · '+id)
  const {consigne,reponse_modele}=doc.support
  if (!reponse_modele) throw Error('Modèle absent · '+id)
  const email=doc.type_exercice==='email_reponse' ? doc.support.email_recu : undefined
  const text=doc.type_exercice==='sms_reponse' ? doc.support.sms_recu : doc.support.email_recu.texte
  const from=doc.type_exercice==='sms_reponse' ? doc.support.expediteur : doc.support.email_recu.de
  return {genre:email?'mail':'sms',from,
    row:[email?.objet || doc.scene || doc.theme || 'Message reçu',text,text,consigne,reponse_modele,consigne,reponse_modele]}
}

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
}
const readingList=linked(readings,reading,unit=>documents(unit,supplements[unit] ?? []))
const writingList=linked(replies,reply)
const assignments:Record<string,Assignment[]>={salutations:greetings,metiers:occupations,...introductions,...descriptionTasks,...timeTasks,...invitationTasks,...homeTasks,...correspondenceTasks}
// Séparer les réponses écrites pour la leçon des anciens renvois au TCF.
export function dedicatedReplies(unit:string):readonly Assignment[] {
  return assignments[unit] ?? []
}
// Ajouter les situations après les réponses pour préserver les indices des fiches enregistrées.
const additions=(unit:string)=>[...writingList(unit),...dedicatedReplies(unit),...(initiatives[unit] ?? [])]
export function extraReading(unit:string,index:number) {
  const offset=index-(readingBank(unit) ?? scenarios(unit)).length
  return offset<0 ? undefined : readingList(unit)[offset]
}
export function extraWriting(unit:string,index:number) {
  const offset=index-(writingBank(unit) ?? scenarios(unit)).length
  return offset<0 ? undefined : additions(unit)[offset]
}

export function originalLayout(title:string, text:string):Layout {
  if (title.startsWith('Courriel reçu · ')) return {genre:'mail',from:text.split('\n')[0].slice(3)}
  if (title.startsWith('Courriel envoyé · ')) return {genre:'sent',to:text.split('\n')[0].slice(2)}
  if (/^[^\n]{1,25} — .+\n[^\n]{1,25} — /u.test(text)) return {genre:'dialogue'}
  if (/^Annonce · /u.test(title)) return {genre:'announcement'}
  if (/^Portrait · /u.test(title)) return {genre:'story'}
  return {genre:'situation'}
}
export function writtenChoices(unit:string,part:string) {
  if(part!=='CE' && part!=='PE')return []
  const read=part==='CE'
  const base=(read?readingBank(unit):writingBank(unit)) ?? scenarios(unit)
  const entries=base.map(([title,text])=>({title,genre:read?originalLayout(title,text).genre:'situation' as const}))
  return entries.concat(read?readingList(unit).map(({title,genre})=>({title,genre})):
    additions(unit).map(({row,genre})=>({title:row[0],genre})))
}

// Intercaler les formats dans une série sans renuméroter les supports enregistrés.
// Le premier exercice reste celui que l’enseignant a choisi.
export function writtenOrder(unit:string,part:'CE'|'PE',start:number) {
  const rows=writtenChoices(unit,part)
  const groups=new Map<Genre,number[]>()
  for(let i=0;i<rows.length;i++) {
    const index=(start+i)%rows.length
    const genre=rows[index].genre
    if(!groups.has(genre)) groups.set(genre,[])
    groups.get(genre)!.push(index)
  }
  const order:number[]=[]
  for(let round=0;order.length<rows.length;round++) {
    for(const indices of groups.values()) if(round<indices.length) order.push(indices[round])
  }
  return order
}
