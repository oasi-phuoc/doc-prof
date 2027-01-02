import { parcoursA2 } from '../grammaire/a2/parcours'
import { CahierA2 } from '../grammaire/a2/CahierA2'
import { Journee } from '../grammaire/a1/ParcoursJournee'
import { atelierJournee } from '../grammaire/a1/programmeJournee'
import { NotesClasse } from '../grammaire/a1/NotesClasse'
import { Retrait } from '../grammaire/a1/Retrait'
import { Poste } from '../grammaire/a1/Poste'
import { ReperesEcole } from '../grammaire/a1/ReperesEcole'
import { Cahier } from '../grammaire/a1/cahier/Cahier'
import { parcoursCahier } from '../grammaire/a1/cahier'
import { Planning } from '../grammaire/a1/Planning'
import { DuoClasse } from '../grammaire/a1/Duo'
import { ZoneAnimaux } from '../grammaire/a1/Zone'
import { Buanderie } from '../grammaire/a1/Buanderie'
import { EntreeImmeuble } from '../grammaire/a1/Entree'
import { Depannage } from '../grammaire/a1/Depannage'
import { Distribution } from '../grammaire/a1/Distribution'
import { Vitrine as VitrineLogement } from '../grammaire/a1/Vitrine'
import { PlanLogement } from '../grammaire/a1/PlanLogement'
import { ServiceBuffet } from '../grammaire/a1/Service'
import { Fete } from '../grammaire/a1/FeteClasse'
import { CartesInvitation } from '../grammaire/a1/Invitations'
import { Horaires } from '../grammaire/a1/Horaires'
import { Equipe } from '../grammaire/a1/Equipe'
import { AgendaSemaine } from '../grammaire/a1/AgendaSemaine'
import { ProgrammeAnnuel } from '../grammaire/a1/ProgrammeAnnuel'
import { AnnoncesMois } from '../grammaire/a1/AnnoncesMois'
import { AccordsPhysiques } from '../grammaire/a1/AccordsPhysiques'
import { AlbumPortraits } from '../grammaire/a1/AlbumPortraits'
import { ScenesObjets } from '../grammaire/a1/ScenesObjets'
import { FormesLieu, ScenesLieu } from '../grammaire/a1/ScenesLieu'
import { PronomReprise } from '../grammaire/a2/PronomReprise'
import { LimitesPoste } from '../grammaire/a2/LimitesPoste'
import { FilMetier } from '../grammaire/a2/FilMetier'
import { JustifierEmploi } from '../grammaire/a2/JustifierEmploi'
import { NegationStage } from '../grammaire/a2/NegationStage'
import { IntentionsCalme } from '../grammaire/a2/IntentionsCalme'
import { DecisionsRepas } from '../grammaire/a2/DecisionsRepas'
import { SouvenirsSportifs } from '../grammaire/a2/SouvenirsSportifs'
import { AuCabinet } from '../grammaire/a2/AuCabinet'
import { Excursions } from '../grammaire/a2/Excursions'
import { Destinataire } from '../grammaire/a2/Destinataire'
import { AteliersArts } from '../grammaire/a2/AteliersArts'
import { ServiceMidi } from '../grammaire/a2/ServiceMidi'
import { Permanence } from '../grammaire/a2/Permanence'
import { Reunir } from '../grammaire/a2/Reunir'
import { Preparatifs } from '../grammaire/a2/Preparatifs'
import { Invitations } from '../grammaire/a2/Invitations'
import { Reportages } from '../grammaire/a2/Reportages'
import { Logements } from '../grammaire/a2/Logements'
import { Deplacements } from '../grammaire/a2/Deplacements'
import { ComparerOffres, Remplacement } from '../grammaire/a2/Service'
import { Accords } from '../grammaire/a2/Accords'
import { Registre } from '../grammaire/a2/Registre'
import { Chronologie } from '../grammaire/a2/Chronologie'
import { Demarches } from '../grammaire/a2/Demarches'
import { Guichet } from '../grammaire/a2/Guichet'
import { Comparaisons } from '../grammaire/a2/Comparaisons'
import { Sorties } from '../grammaire/a1/Sorties'
import { ReperesVoyage } from '../grammaire/a1/ReperesVoyage'
import { ReceptionHotel } from '../grammaire/a1/ReceptionHotel'
import { SurLaRoute } from '../grammaire/a1/SurLaRoute'
import { EnGare } from '../grammaire/a1/EnGare'
import { ReseauUrbain } from '../grammaire/a1/ReseauUrbain'
import { ChutesEtTrajets } from '../grammaire/a1/ChutesEtTrajets'
import { ComptoirPharmacie } from '../grammaire/a1/ComptoirPharmacie'
import { Cabinet } from '../grammaire/a1/AppelCabinet'
import { Mouvements } from '../grammaire/a1/Mouvements'
import { Decrire } from '../grammaire/a1/Decrire'
import { Reperage } from '../grammaire/a1/Reperage'
import { Buffet } from '../grammaire/a1/Buffet'
import { Toilette } from '../grammaire/a1/Toilette'
import { Agenda } from '../grammaire/a1/Agenda'
import { EnClasse } from '../grammaire/a1/EnClasse'
import { AccueilEcole } from '../grammaire/a1/AccueilEcole'
import { Echanges } from '../grammaire/a1/Echanges'
import { DemandesBureau } from '../grammaire/a1/DemandesBureau'
import { Visite } from '../grammaire/a1/Visite'
import { Intervention } from '../grammaire/a1/Intervention'
import { ReglesImmeuble } from '../grammaire/a1/ReglesImmeuble'
import { ProgrammeSportif } from '../grammaire/a1/ProgrammeSportif'
import { Trajets } from '../grammaire/a1/Trajets'
import { RendezVous, Itineraire } from '../grammaire/a1/SoinsFiche'
import { Refus, Supplements, ListeDuMarche, EtapesRecette, BonDeCommande, Vitrine } from '../grammaire/a1/Commandes'
import { Etiquettes, Prix, Nuancier, Tenues } from '../grammaire/a1/Boutique'
import { BulletinMeteo } from '../grammaire/a1/BulletinMeteo'
import { LegendesPhysiques } from '../grammaire/a1/PortraitsPhysiques'
import { prepositionFormat } from '../grammaire/a1/prepositions/formats'
import { PrepositionSheet } from '../grammaire/a1/prepositions/Sheet'
import { GrammaireTemps } from '../grammaire/a1/GrammaireTemps'
import { Cadrans } from '../grammaire/a1/Cadrans'
import { ClasserProches, PresenterProches, CorrigerProches } from '../grammaire/a1/Album'
import { familyProduction } from '../grammaire/a1/famille'
import { grammarTarget } from '../grammaire/cibles'
import { situationPractice } from '../grammaire/practice-bank'
import type { Picked } from '../comprehension/questions'
import { OrderedSentence } from './SentenceOrder'
import { grammarTokens } from './grammar-tokens'
import { GoodForm } from '../grammaire/GoodForm'
import { Choices } from '../grammaire/Choices'
import type { Lesson } from '../dossier/debut'
import { ordered } from '../dossier/worksheet'
import { notionFor, type Notion } from '../dossier/notions'
import { familyTrainingBank } from '../grammaire/famille'
import { situationBank } from '../grammaire/banks'
import type { SituationBank } from '../grammaire/model'
import { grammarRange, grammarStart, type GrammarBatch } from '../grammaire/questions'
import { objectives } from './plan'
import { Line, mix, type ExerciseProps } from './Exercices'

function compare(text:string, other:string, correction:boolean) {
  const words = other.split(' ')
  return text.split(' ').map((word,i) => <span key={i}>
    {i > 0 && ' '}{correction && !words.includes(word) ? <u>{word}</u> : word}
  </span>)
}
const cuePattern = /\s+\([^()]+\)$/
function complete(q:string,a:string) {
  // L’indication de temps sert à choisir la forme, elle ne se dicte pas.
  const full = q.replace(cuePattern, '').replace('…',a).replaceAll('’ ','’')
  return /[.?!]$/.test(full) ? full : full + '.'
}
// Les cinq premiers cas sont réservés à la fiche courte. Un format garde
// sa position même quand le professeur ne sélectionne qu'une partie du parcours.
export function trainingCases(bank: SituationBank, draw: number, id: number, quantity?:number, start=grammarStart(id)) {
  const cases = ordered(bank.cases,draw)
  const {value} = grammarRange(bank.unit,id,quantity,bank)
  return Array.from({length:Math.min(value,cases.length)},(_,i)=>cases[(start+i)%cases.length])
}

export function Grammar({id, correction, draw, hints, chapter, unit, revision,quantity,batch,start,practice,notion}: ExerciseProps & {notion?:Notion,practice?:Picked,chapter:Lesson,unit:string,revision?:1|2|3,quantity?:number,batch?:GrammarBatch,start?:number}) {
  const format=prepositionFormat(unit,id)
  if(format)return <PrepositionSheet {...{id,format,draw,correction,batch,quantity,practice}}/>
  if (parcoursA2[unit]?.[id])
    return <CahierA2 {...{unit,id,draw,correction,batch,quantity,practice}}/>
  if (parcoursCahier[unit]?.[id])
    return <Cahier {...{unit,id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='heureInvitation' && id>=161 && id<=165)
    return <Horaires {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='caractere' && id>=121 && id<=126)
    return <Equipe {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='dateInvitation' && id>=131 && id<=135)
    return <AgendaSemaine {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='saisons' && id>=151 && id<=155)
    return <ProgrammeAnnuel {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='a1-l03' && id>=181 && id<=185)
    return <Fete {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='a1-l03' && id>=171 && id<=176)
    return <CartesInvitation {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='buffet' && id>=191 && id<=195)
    return <ServiceBuffet {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='adresse' && id>=201 && id<=204)
    return <Distribution {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='logements' && id>=211 && id<=214)
    return <VitrineLogement {...{id,draw,correction,batch,quantity,practice}}/>
  if (unit==='a1-l04' && id>=221 && id<=224)
    return <PlanLogement {...{id,draw,correction,batch,quantity,practice}}/>
  if (unit==='a1-l05'&&id>=231&&id<=234 || unit==='reparateurs'&&id>=241&&id<=244 || unit==='pannes'&&id>=251&&id<=254)
    return <Depannage {...{unit,id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='a1-l06'&&id>=261&&id<=264 || unit==='qualites'&&id>=271&&id<=274)
    return <EntreeImmeuble {...{unit,id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='voisinage'&&id>=281&&id<=286)
    return <Buanderie {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='animaux'&&id>=291&&id<=294)
    return <ZoneAnimaux {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='vieClasse'&&id>=301&&id<=304)
    return <DuoClasse {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='a1-l07'&&id>=311&&id<=314)
    return <Planning {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='campus'&&id>=321&&id<=324)
    return <ReperesEcole {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='materiel'&&id>=331&&id<=334)
    return <Poste {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='devoirs'&&id>=341&&id<=344)
    return <NotesClasse {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='inscription'&&id>=351&&id<=354)
    return <Retrait {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (atelierJournee(unit,id))
    return <Journee {...{unit,id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='mois' && id>=141 && id<=145)
    return <AnnoncesMois {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='portrait' && id>=1401 && id<=1407)
    return <AccordsPhysiques {...{id,draw,correction,batch,quantity,practice}}/>
  if (unit==='portrait' && id>=111 && id<=117)
    return <AlbumPortraits {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='descriptionLieu' && id>=98 && id<=100)
    return <FormesLieu {...{id,draw,correction,batch,quantity,practice,start}}/>
  if (unit==='descriptionLieu' && id>=107 && id<=110)
    return <ScenesObjets {...{id,draw,correction,batch,quantity,practice}}/>
  if (unit==='descriptionLieu' && id>=101 && id<=106)
    return <ScenesLieu {...{id,draw,correction,batch,quantity,practice,start}}/>
  const { changes: models } = objectives.get(unit)!
  const bank = notion ? familyTrainingBank(notionFor(unit,notion)?.[0] ?? notion,id) : revision && situationBank(unit,revision)
  const offset = batch?.offset ?? 0
  const target = !notion && bank && grammarTarget(unit,revision)
  const selected = bank && (practice ? situationPractice(bank,id,draw,quantity,start).select(practice) : trainingCases(bank,draw,id,quantity,start))
  const slice = selected?.slice(offset,batch && offset+batch.length)
  const cases = id===14 && !notion && !practice ? slice?.map(c=>familyProduction(unit,c)) : slice
  // Rappeler une observation de l’étape 1, jamais la solution d’une des
  // transformations sélectionnées, y compris celles des pages suivantes.
  const example = id===11 && bank && !offset && trainingCases(bank,draw,1).find(c=>
    !selected?.some(item=>item.id===c.id || item.full===c.full))
  const criterion = correction && target && <p className="fd-key">Accepter aussi toute réponse qui garde le sens. {target.criterion}</p>
  const changes = cases ? cases.map(c => [c.source, c.change, c.full]) : ordered(models,draw).slice(0,id===10 ? quantity : undefined)
  const key = (text:string) => correction ? text : undefined
  const rows = ordered(chapter.exercises,draw)
  const forms = (list:typeof rows) => <Choices balanced words={mix([...new Set(list.map(r => r[1]))],draw+id)}/>
  const half = Math.floor(rows.length/2)
  const rowsForExercise: typeof rows = cases ? cases.map(c => [c.prompt,c.answer,c.wrong])
    : [1,3,6,8].includes(id) ? rows.slice(0,half) : [2,4,7,9].includes(id) ? rows.slice(half) : rows
  const list = cases ? rowsForExercise : rowsForExercise.slice(0,quantity).slice(offset,batch && offset+batch.length)
  const famille=!notion && (unit==='a1-l02' || unit==='parente')
  // Les anciennes fiches personnalisées peuvent contenir une autre forme de phrase.
  // Ne jamais déduire un nom ou un article en ignorant une modification.
  const original=famille && bank && !Object.keys(practice?.edits ?? {}).length
  const visuel=!notion && (revision===2 || revision===3) && cases && !Object.keys(practice?.edits ?? {}).length
  if (visuel && cases) {
    const atelier={id,cases,draw,correction,offset,hints}
    if (revision===3 && ['descriptionLieu','portrait','caractere'].includes(unit) && [4,7,8,11,16].includes(id)) {
      return <Decrire {...atelier} unit={unit}/>
    }
    if (revision===3 && ['dateInvitation','mois','saisons','heureInvitation'].includes(unit) && [4,7,8,11,16].includes(id)) {
      return <GrammaireTemps {...atelier} unit={unit}/>
    }
    if (['salsaA2','a2-l07','orientationA2','a2-l20'].includes(unit) && [4,7,8,16].includes(id)) return <PronomReprise {...atelier} unit={unit}/>
    if (['depotA2','a2-l24'].includes(unit) && [4,7,8,16].includes(id)) return <LimitesPoste {...atelier} unit={unit}/>
    if (['creationA2','a2-l23'].includes(unit) && [4,7,8,16].includes(id)) return <FilMetier {...atelier} unit={unit}/>
    if (['candidatureA2','a2-l22'].includes(unit) && [4,7,8,16].includes(id)) return <JustifierEmploi {...atelier} unit={unit}/>
    if (['boulangerieA2','a2-l21'].includes(unit) && [4,7,8,16].includes(id)) return <NegationStage {...atelier} unit={unit}/>
    if (['pauseA2','a2-l19'].includes(unit) && [4,7,8,16].includes(id)) return <IntentionsCalme {...atelier} unit={unit}/>
    if (['coursesA2','a2-l17'].includes(unit) && [4,7,8,16].includes(id)) return <DecisionsRepas {...atelier} unit={unit}/>
    if (['parcoursSanteA2','a2-l16'].includes(unit) && [4,7,8,16].includes(id)) return <SouvenirsSportifs {...atelier} unit={unit}/>
    if (['gardeA2','a2-l15'].includes(unit) && [4,7,8,16].includes(id)) return <AuCabinet {...atelier} unit={unit}/>
    if (['sentierA2','a2-l14'].includes(unit) && [4,7,8,16].includes(id)) return <Excursions {...atelier} unit={unit}/>
    if (['saladeA2','a2-l13'].includes(unit) && [4,7,8,16].includes(id)) return <Destinataire {...atelier} unit={unit}/>
    if (['poterieA2','a2-l12'].includes(unit) && [4,7,8,16].includes(id)) return <AteliersArts {...atelier} unit={unit}/>
    if (['menuVegetarienA2','a2-l11'].includes(unit) && [4,7,8,16].includes(id)) return <ServiceMidi {...atelier} unit={unit}/>
    if (['collecteA2','a2-l10'].includes(unit) && [4,7,8,16].includes(id)) return <Permanence {...atelier} unit={unit}/>
    if (['venteLivresA2','a2-l09'].includes(unit) && [4,7,8,16].includes(id)) return <Reunir {...atelier} unit={unit}/>
    if (['preparatifsA2','a2-l08'].includes(unit) && [4,7,8,16].includes(id)) return <Preparatifs {...atelier} unit={unit}/>
    if (['piqueNiqueA2','a2-l06'].includes(unit) && [4,7,8,16].includes(id)) return <Invitations {...atelier} unit={unit}/>
    if (['reportageA2','a2-l05'].includes(unit) && [4,7,8,16].includes(id)) return <Reportages {...atelier} unit={unit}/>
    if (['a2-l03','visiteA2','demenagementA2'].includes(unit) && [4,7,8,16].includes(id)) return <Logements {...atelier} unit={unit}/>
    if (['autoA2','a2-l02','locationAutoA2'].includes(unit) && [4,7,8,16].includes(id)) return <Deplacements {...atelier} unit={unit}/>
    if (unit==='a2-l01' && [4,7,8,16].includes(id)) return <ComparerOffres {...atelier}/>
    if (unit==='savA2' && [4,7,8,16].includes(id)) return <Remplacement {...atelier}/>
    if (['achatA2','paiementA2','livraisonA2'].includes(unit) && [4,7,8,16].includes(id)) return <Accords {...atelier} unit={unit}/>
    if (unit==='a2-l04' && [4,7,8,16].includes(id)) return <Registre {...atelier}/>
    if (unit==='forfaitA2' && [4,7,8,16].includes(id)) return <Chronologie {...atelier}/>
    if (unit==='sejourA2' && [4,7,8,16].includes(id)) return <Demarches {...atelier}/>
    if (unit==='banqueA2' && [4,7,8,16].includes(id)) return <Guichet {...atelier}/>
    if ((unit==='loyersA2' || unit==='a2-l18') && [4,7,8,16].includes(id)) {
      return <Comparaisons {...atelier} trajet={unit==='a2-l18'}/>
    }
    if (['a1-l20','musees','lieuxCulturels','artistes'].includes(unit) && [4,7,8,16].includes(id)) return <Sorties {...atelier} unit={unit}/>
    if (['chambre','paysages'].includes(unit) && [4,7,8,16].includes(id)) return <ReperesVoyage {...atelier} unit={unit}/>
    if (['a1-l18','pension'].includes(unit) && [4,7,8,16].includes(id)) return <ReceptionHotel {...atelier} unit={unit}/>
    if (['voiture','autocar'].includes(unit) && [4,7,8,16].includes(id)) return <SurLaRoute {...atelier} unit={unit}/>
    if (['a1-l16','billets'].includes(unit) && [4,7,8,16].includes(id)) return <EnGare {...atelier} unit={unit}/>
    if (['a1-l15','lieuxVille'].includes(unit) && [4,7,8,16].includes(id)) return <ReseauUrbain {...atelier} unit={unit}/>
    if (['blessures','garde'].includes(unit) && [4,7,8,16].includes(id)) return <ChutesEtTrajets {...atelier} unit={unit}/>
    if (['a1-l14','medicaments','soins'].includes(unit) && [4,7,8,16].includes(id)) return <ComptoirPharmacie {...atelier} unit={unit}/>
    if (['a1-l13','symptomes','consultation'].includes(unit) && [4,7,8,16].includes(id)) return <Cabinet {...atelier} unit={unit}/>
    if (unit==='monCorps' && [4,7,8,16].includes(id)) return <Mouvements {...atelier}/>
    if (unit==='descriptionLieu' && [4,7,8,16].includes(id)) return <Reperage {...atelier}/>
    if (['buffet','a1-l03'].includes(unit) && [4,7,8,16].includes(id)) return <Buffet {...atelier} unit={unit}/>
    if (['rituels','a1-l08','quotidien'].includes(unit) && [4,7,8,16].includes(id)) return <Toilette {...atelier} unit={unit}/>
    if (['tempsJournee','troisRepas'].includes(unit) && [4,7,8,16].includes(id)) return <Agenda {...atelier} unit={unit}/>
    if (['materiel','devoirs'].includes(unit) && [4,7,8,16].includes(id)) return <EnClasse {...atelier} unit={unit}/>
    if (['a1-l07','campus','inscription'].includes(unit) && [4,7,8,16].includes(id)) return <AccueilEcole {...atelier} unit={unit}/>
    if (['a1-l09','qualites'].includes(unit) && [4,7,8,16].includes(id)) return <Echanges {...atelier} unit={unit}/>
    if (['outilsBureau','entreprise'].includes(unit) && [4,7,8,16].includes(id)) return <DemandesBureau {...atelier} unit={unit}/>
    if (['logements','a1-l04','adresse'].includes(unit) && [4,7,8,16].includes(id)) return <Visite {...atelier} unit={unit}/>
    if (['a1-l05','reparateurs','pannes'].includes(unit) && [4,7,8,16].includes(id)) return <Intervention {...atelier} unit={unit}/>
    if (['animaux','voisinage','a1-l06','vieClasse','itineraire'].includes(unit) && [4,7,8,16].includes(id)) return <ReglesImmeuble {...atelier} unit={unit}/>
    if (unit==='cadeaux' && [4,7].includes(id)) return <Prix {...atelier}/>
    if ([4,7,16].includes(id)) {
      if (unit==='matieres') return <Etiquettes {...atelier}/>
      if (unit==='couleurs') return <Nuancier {...atelier}/>
      if (unit==='a1-l19') return <ProgrammeSportif {...atelier}/>
      if (unit==='a1-l17' || unit==='formalites' || unit==='bagages') return <Trajets {...atelier} unit={unit}/>
      if (unit==='soignants') return <RendezVous {...atelier}/>
      if (unit==='centres') return <Itineraire {...atelier}/>
      if (unit==='viennoiseries') return <BonDeCommande {...atelier}/>
      if (unit==='patisseries') return <Vitrine {...atelier}/>
      if (unit==='marche') return <ListeDuMarche {...atelier}/>
      if (unit==='recette') return <EtapesRecette {...atelier}/>
      if (unit==='a1-l11') return <Refus {...atelier}/>
      if (unit==='boissons') return <Supplements {...atelier}/>
      if (unit==='tenue') return <Tenues {...atelier}/>
      if (unit==='meteo') return <BulletinMeteo {...atelier}/>
      if (unit==='portrait') return <LegendesPhysiques {...atelier}/>
      if (unit==='heureInvitation') return <Cadrans {...atelier} guide={id===4 || (id===7 && hints)}/>
    }
  }
  if (original && cases && id===4 && unit==='a1-l02') return <ClasserProches cases={cases} offset={offset} correction={correction}/>
  if (original && cases && id===7) return <PresenterProches cases={cases} offset={offset} correction={correction} album={unit==='a1-l02'}/>
  if (original && cases && id===8) return <CorrigerProches cases={cases} offset={offset} correction={correction} album={unit==='a1-l02'}/>
  if (id===1 && notion && cases && bank) return <>
    <p className="ft-model">{bank.rule}</p>
    {cases.map(c=><div className="ft-line" key={c.id}>{c.marked.split(/\[([^\]]+)\]/).map((s,i)=>i===1?<b key={i}>{s}</b>:s)}</div>)}
  </>
  if (id === 1) return <>
    {list.map(([q,a],i) => <div className="ft-line" key={i}>{cases?.[i].full ?? complete(q,a)}</div>)}</>
  if (id === 6) return <div className="fd-identity-lines">{list.map(([q,a],i)=>{
    const sentence=cases?.[i]?.full ?? complete(q,a)
    return <div key={i}><b className="fle-num">{offset+i+1}.</b>
      <OrderedSentence sentence={sentence} tokens={grammarTokens(sentence,cases?.[i]?.id)} seed={draw+offset+i} correction={correction}/></div>
  })}</div>
  if (id === 3) return <div className="fd-good-forms">{list.map(([q,a,b],i)=>{
    const item=cases?.[i]
    const choices=item ? [a,b,item.other] : [a,b]
    return <GoodForm key={i} number={offset+i+1} prompt={q} answer={a} full={item?.full ?? complete(q,a)}
      words={ordered(choices,draw+offset+i)} correction={correction} reason={item?.reason}/>
  })}</div>
  if (id === 10) return <>
    {changes.map(([a,,b],i) => <div className="ft-pair" key={i}>
      <p>{compare(a,b,correction)}</p><p>{compare(b,a,correction)}</p>
    </div>)}
  </>
  if ((id === 11 || id === 12) && cases) return <>
    {example && <div className="ft-model"><b>Exemple</b> · {example.source}　<b>{example.change}</b><p>→ {example.full}</p></div>}
    {cases.map((c,i)=>
    <div key={c.id} className="ft-transformation">
      <div className="ft-model"><b className="fle-num">{offset+i+1}.</b> {c.source}　→　<b>{c.change}</b></div>
      <Line long answer={key(c.full)}/>{correction && <p>{c.reason}</p>}
    </div>)}</>
  if (id === 11 || id === 12) {
    const [a,change,b] = changes[id-11]
    return <><div className="ft-model">{a}　→　<b>{change}</b></div>
      {hints && id === 11 && <p>Commencez par « {b.split(' ')[0]}… »</p>}
      <Line long answer={key(b)}/><Line>Autre exemple</Line></>
  }
  if (id === 13 && cases && bank) return <>
    {(notion || (!famille && unit!=='etatCivil')) && <p>{bank.action}</p>}
    {cases.map(c => <Line key={c.id} long answer={key('Exemple de réponse · '+c.full)}>{c.cue}</Line>)}
    {criterion}
  </>
  if (id === 13) return <>{ordered(chapter.phrases,draw).slice(0,quantity ?? 3).slice(offset,batch && offset+batch.length).map(([q,a],i) =>
    <Line key={i} long answer={key(a)}>{q}</Line>)}</>
  if (id === 14) return <>{(cases || [{production:chapter.transfer,full:chapter.model}]).map((c,i)=>
    <div key={i} className="ft-production">
      <p><b className="fle-num">{offset+i+1}.</b> {c.production}</p>
      {correction ? <div className="ft-model">Exemple de réponse · {c.full}</div>
        : <><Line/><Line/>{(!batch || batch.length===1) && <><Line/><Line/></>}</>}
    </div>)}{criterion}</>
  if (id === 17) return <>
    <p>□ seul　□ avec aide　□ à revoir</p>
    {cases ? cases.map((c,i)=><Line key={c.id} long answer={key('Exemple de réponse · '+c.full)}>
      <b className="fle-num">{offset+i+1}.</b> {batch && batch.total>1 ? c.cue : 'Une phrase que je sais faire'}
    </Line>) : <Line long answer={key(complete(rows[0][0],rows[0][1]))}>Une phrase que je sais faire</Line>}
    {criterion}
    <Line>À retravailler le</Line>
  </>
  return <>
    {target && id===2 && <p>Repérez {target.focus}.</p>}
    {target && [9,15].includes(id) && <p>À vérifier · {target.focus}</p>}
    {(id === 2 || id === 4 || (id === 7 && hints)) && (original ? <Choices words={['Mon','Ma','Mes']}/> : forms(list))}
    {list.map(([q,a,b],i) => {
      const item = cases?.[i]
      const sentence = item?.full ?? complete(q,a)
      const [before,after] = (item?.gap ?? q.replace(cuePattern,'')).split('…')
      const explained = sentence + (item ? ' · '+item.reason : '')
      const good = (draw+offset+i)%2 === 0
      // Garder un espace après un distracteur non élidé devant une voyelle.
      const space = a.endsWith('’') && !b.endsWith('’') ? ' ' : ''
      switch (id) {
        case 2: return <div className="ft-line" key={i}>{correction ? <span>{before}<u>{a}</u>{after}</span> : sentence}</div>
        case 5: return <Line key={i} long answer={key((good ? 'Oui' : 'Non · ' + sentence) + (item ? ' · '+item.reason : ''))}>
          {item?.hint && item.hint + ' → '}
          {good ? sentence : complete(item?.gap ?? q,b + space)}{q.match(cuePattern)?.[0]}</Line>
        case 8: return <Line key={i} long answer={key(explained)}>{q.split('…')[0]}<b>{b}</b>{space}{q.split('…')[1]}</Line>
        case 9: return <Line key={i} long answer={key(explained)}/>
        case 15: return <Line key={i} long answer={key(explained)}>{sentence}</Line>
        default: return <div className="ft-line" key={i}>
          {original && id===4 && unit==='parente' && <>{item?.source} → </>}
          {item?.hint && item.hint + ' → '}
          {before}<span className="fle-blank">{correction && <b className="fd-key">{a}</b>}</span>{after}
          {!item && q.match(cuePattern)?.[0]}
        </div>
      }
    })}
  </>
}
