import { b1NounPractice } from '../b1/genre-nombre'
import { parcoursA2 } from '../grammaire/a2/parcours'
import { pratiqueA2 } from '../grammaire/a2/pratique'
import { pratiqueRencontres } from '../grammaire/a1/rencontres/banque'
import { rencontres } from '../grammaire/a1/rencontres/modeles'
import { atelierJournee, pratiqueJournee } from '../grammaire/a1/programmeJournee'
import { pratiqueCahier } from '../grammaire/a1/cahierEcole'
import { pratiqueGuichet } from '../grammaire/a1/guichetEcole'
import { pratiqueMateriel } from '../grammaire/a1/preparerAtelier'
import { pratiqueAccueil } from '../grammaire/a1/orientation'
import { ateliersDeterminants } from '../grammaire/a1/determinants'
import { pratique } from '../grammaire/a1/determinants/modele'
import { pratiqueModeleA1, parcoursCahier } from '../grammaire/a1/cahier'
import { pratiqueCours } from '../grammaire/a1/planningCours'
import { pratiqueClasse } from '../grammaire/a1/duoClasse'
import { pratiqueAnimal } from '../grammaire/a1/zoneAnimaux'
import { pratiqueBuanderie } from '../grammaire/a1/panneauBuanderie'
import { pratiqueEntree } from '../grammaire/a1/entreeImmeuble'
import { atelierDepannage } from '../grammaire/a1/atelierDepannage'
import { pratiqueAvis } from '../grammaire/a1/courrier'
import { pratiqueOffres } from '../grammaire/a1/offres'
import { pratiquePiece } from '../grammaire/a1/pieces'
import { pratiqueService } from '../grammaire/a1/atelierService'
import { pratiqueFete } from '../grammaire/a1/preparatifs'
import { pratiqueCartons } from '../grammaire/a1/atelierCartons'
import { pratiqueHeure } from '../grammaire/a1/atelierHeure'
import { pratiqueEquipe } from '../grammaire/a1/atelierEquipe'
import { pratiqueAgenda } from '../grammaire/a1/atelierAgenda'
import { pratiqueSaisons } from '../grammaire/a1/atelierSaisons'
import { pratiqueMois } from '../grammaire/a1/atelierMois'
import { pratiquePhysique } from '../grammaire/a1/physique'
import { pratiquePortrait } from '../grammaire/a1/atelierPortrait'
import { prepositionFormat } from '../grammaire/a1/prepositions/formats'
import { prepositionPractice } from '../grammaire/a1/prepositions/practice'
import { pratiqueScene } from '../grammaire/a1/objetsScene'
import { pratiqueFormesLieu } from '../grammaire/a1/formesLieu'
import { pratiqueLieu } from '../grammaire/a1/atelierLieux'
import { clockPractice } from '../vocabulaire/cadrans'
import { familyPractice } from '../grammaire/relations'
import { pronounPractice } from '../grammaire/exercices-pronoms'
import { familyTrainingBank } from '../grammaire/famille'
import { notionFor } from '../dossier/notions'
import { possessivePractice } from '../grammaire/possessifs'
import { treePractice } from '../dossier/tree-reading'
import { contextPractice } from '../grammaire/contextes'
import { oralPractice,writtenPractice } from '../scenarios/production-practice'
import { vocabulary, type Face, type Options } from '../dossier/parcours'
import type { Course } from '@/grammaire/theory/fle/course'
import { situationBank } from '../grammaire/banks'
import { identityChoices,identityPairs,identityGaps,identityPhrases,origins,countryPractice,profilePractice,verbs,situationPractice } from '../grammaire/practice-bank'
import { describe } from '../entrainement/lexique'
import { additionalPractice } from '../entrainement/additional-practice'
import { vocabularyPractice,storyPractice } from '../entrainement/practice'
import { greetingPractice } from '../greeting-practice'
import type { Picked } from './questions'
import type { Practice } from './practice'

export function practicePool(lesson:Course|'B1',face:Face):Practice|undefined {
  const {unit,options}=face
  const {training,practiceQuantity,draw=0}=options
  const count=training?.quantity??practiceQuantity
  const id=face.session?.tasks[0]?.id??training?.ids?.[0]??0
  if(options.familyMode)return familyPractice(options.familyMode,draw,count).pool
  if(options.pronoun)return pronounPractice(options.pronoun,draw,count).pool
  if(options.possessive)return options.possessive==='texte'?undefined:possessivePractice(options.possessive,options).pool
  if(options.clockReading)return clockPractice(options).pool
  if(options.treeReading && lesson!=='B1')return treePractice(unit,options.words ?? vocabulary(lesson,unit),options).pool
  if(options.scenario!=null) {
    if(face.part==='PE')return writtenPractice(face).pool
    if(face.part==='PO')return oralPractice(face).pool
  }
  if(face.part==='vocabulaire' && lesson==='B1')return b1NounPractice(unit,draw,count,options.practice?.initialCount)?.pool
  if(face.part==='vocabulaire' && training && lesson!=='B1'){
    const cards=(options.words?.length?options.words:vocabulary(lesson,unit)).map(describe)
    if(!training.sequence)return additionalPractice(unit,cards,id,training,draw,options.practice?.initialCount)?.pool
    if(id===49) return storyPractice(unit,cards.filter(c=>c.phrase),draw+id*111,training).pool
    return vocabularyPractice(unit,cards,id,training,draw,options.practice?.initialCount)?.pool
  }
  if(face.part!=='grammaire' || options.accordA1 || face.accordA1)return
  if(parcoursA2[unit]?.[id])return pratiqueA2(unit,id,draw,count).pool
  if(rencontres[unit]?.[id])return pratiqueRencontres(unit,id,draw,count).pool
  if(options.context)return contextPractice(options.context,count)?.pool
  if(options.greeting)return greetingPractice(options.greeting,draw,count)
  if(options.etre)return verbs(options.etre,draw,unit==='metiers',count).pool
  if(options.origin==='pays')return countryPractice(draw,count).pool
  if(options.origin==='portrait')return profilePractice(draw,count).pool
  if(options.origin && options.origin!=='theorie')return origins(draw,count).pool
  if(unit==='identite') {
    if(id===1||id===3)return identityPairs(id,draw,count).pool
    if(id===2||id===7)return identityPhrases(id,draw,count).pool
    if(id===4||id===17)return identityGaps(id,draw,count).pool
    if(!id)return identityChoices(draw,count).pool
  }
  const atelier=ateliersDeterminants[unit]?.[id]
  if(atelier)return pratique(atelier,unit,id,draw,count,options.grammarOffset).pool
  const format=prepositionFormat(unit,id)
  if(format)return prepositionPractice(id,format,draw,count).pool
  if(parcoursCahier[unit]?.[id])return pratiqueModeleA1(unit,id,draw,count,options.grammarOffset).pool
  if(unit==='heureInvitation' && id>=161 && id<=165) return pratiqueHeure(id,draw,count,options.grammarOffset).pool
  if(unit==='caractere' && id>=121 && id<=126) return pratiqueEquipe(id,draw,count,options.grammarOffset).pool
  if(unit==='dateInvitation' && id>=131 && id<=135) return pratiqueAgenda(id,draw,count,options.grammarOffset).pool
  if(unit==='saisons' && id>=151 && id<=155) return pratiqueSaisons(id,draw,count,options.grammarOffset).pool
  if(unit==='a1-l03' && id>=181 && id<=185) return pratiqueFete(id,draw,count,options.grammarOffset).pool
  if(unit==='a1-l03' && id>=171 && id<=176) return pratiqueCartons(id,draw,count,options.grammarOffset).pool
  if(unit==='buffet' && id>=191 && id<=195) return pratiqueService(id,draw,count,options.grammarOffset).pool
  if(unit==='adresse' && id>=201 && id<=204) return pratiqueAvis(id,draw,count,options.grammarOffset).pool
  if(unit==='logements' && id>=211 && id<=214) return pratiqueOffres(id,draw,count).pool
  if(unit==='a1-l04' && id>=221 && id<=224) return pratiquePiece(id,draw,count).pool
  if(unit==='a1-l05'&&id>=231&&id<=234 || unit==='reparateurs'&&id>=241&&id<=244 || unit==='pannes'&&id>=251&&id<=254)
    return atelierDepannage(unit,id,draw,count,options.grammarOffset).pool
  if(unit==='a1-l06'&&id>=261&&id<=264 || unit==='qualites'&&id>=271&&id<=274)
    return pratiqueEntree(unit,id,draw,count,options.grammarOffset).pool
  if(unit==='voisinage'&&id>=281&&id<=286) return pratiqueBuanderie(id,draw,count,options.grammarOffset).pool
  if(unit==='animaux'&&id>=291&&id<=294) return pratiqueAnimal(id,draw,count,options.grammarOffset).pool
  if(unit==='vieClasse'&&id>=301&&id<=304) return pratiqueClasse(id,draw,count,options.grammarOffset).pool
  if(unit==='a1-l07'&&id>=311&&id<=314) return pratiqueCours(id,draw,count,options.grammarOffset).pool
  if(unit==='campus'&&id>=321&&id<=324) return pratiqueAccueil(id,draw,count,options.grammarOffset).pool
  if(unit==='materiel'&&id>=331&&id<=334) return pratiqueMateriel(id,draw,count,options.grammarOffset).pool
  if(unit==='devoirs'&&id>=341&&id<=344) return pratiqueCahier(id,draw,count,options.grammarOffset).pool
  if(unit==='inscription'&&id>=351&&id<=354) return pratiqueGuichet(id,draw,count,options.grammarOffset).pool
  if(atelierJournee(unit,id)) return pratiqueJournee(unit,id,draw,count,options.grammarOffset).pool
  if(unit==='mois' && id>=141 && id<=145) return pratiqueMois(id,draw,count,options.grammarOffset).pool
  if(unit==='portrait' && id>=1401 && id<=1407) return pratiquePhysique(id,draw,count).pool
  if(unit==='portrait' && id>=111 && id<=117) return pratiquePortrait(id,draw,count,options.grammarOffset).pool
  if(unit==='descriptionLieu' && id>=98 && id<=100) return pratiqueFormesLieu(id,draw,count,options.grammarOffset).pool
  if(unit==='descriptionLieu' && id>=107 && id<=110) return pratiqueScene(id,draw,count).pool
  if(unit==='descriptionLieu' && id>=101 && id<=106) return pratiqueLieu(id,draw,count,options.grammarOffset).pool
  const notion=options.grammarNotion && notionFor(unit,options.grammarNotion)
  const bank=notion ? familyTrainingBank(notion[0],id) : options.grammarRevision && situationBank(unit,options.grammarRevision)
  if(bank)return situationPractice(bank,id,draw,count,options.grammarOffset).pool
}

export function withPractice(options:Options,face:Face,practice:Picked,initialCount?:number):Options {
  const quantity=practice.ids.length
  return {...options,draw:options.context ? undefined : face.options.draw,draws:undefined,practice:{...practice,initialCount:options.practice?.initialCount??face.options.training?.quantity??initialCount},
    ...(options.training?{training:{...options.training,quantity}}:{practiceQuantity:quantity})}
}
