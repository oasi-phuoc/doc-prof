import { listeningBankTrack, type ListeningReference } from '@/francais/listening-bank'
import { ficheQuestion, type FicheQuestion } from '@/francais/fiches-communication'
import { grammarCoStatements, type GrammarCoStatement } from '@/grammaire/exercises/co-true-false'
import { filledForms, resolveQuestionForm } from '@/tcf/formes'
import type { TcfExercise, TcfNiveau } from '@/tcf/types'
import { societeCommunicationExercise, societeTcfLevels, type SocieteCompetence } from './communication'
import { listeningStatements } from './ecoute'
import { SOCIETE_UNITS } from './parcours'
import { theoriesIllustrees } from './parcours/theorie-illustree'
import { additionalListening, extraListening } from './ecoutes-complementaires'
import { societeIllustratedOral } from './oral-bank'
import { societyTasks } from './situations'
import { societeImportedReadings, societeImportedWriting } from './reused-documents'
import { transportDocuments } from './transports-documents'
import { logementDocuments } from './logement-documents'
import { formationDocuments } from './formation-documents'
import { communeDocuments } from './commune-documents'
import { histoireDocuments } from './histoire-documents'
import { caisseDocuments } from './caisse-documents'
import { caisseOral } from './caisse-oral'
import { participerDocuments } from './participer-documents'
import { participerOral } from './participer-oral'
import { piliersDocuments } from './piliers-documents'
import { piliersOral } from './piliers-oral'
import { pouvoirsDocuments } from './pouvoirs-documents'
import { pouvoirsOral } from './pouvoirs-oral'
import { salaireDocuments } from './salaire-documents'
import { salaireOral } from './salaire-oral'
import { voisinsDocuments } from './voisins-documents'
import { cantonsDocuments } from './cantons-documents'
import { paysagesDocuments } from './paysages-documents'
import type { SocieteNiveau, SocieteUnite } from './types'

const contexteEcoute = new Set(['voisins', 'paysages', 'commune', 'transports', 'logement', 'formation', 'salaire'])
const levels: Record<TcfNiveau, SocieteNiveau> = { 'A0-A1': 'A1', 'A1-A2': 'A2', 'A2-B1': 'B1' }

export type SocieteBankSupport = {
  exercise: TcfExercise
  level: SocieteNiveau
  statements?: readonly GrammarCoStatement[]
  bank?: ListeningReference['bank']
}

type SocieteListeningReference = ListeningReference & { extraQuestions?: readonly FicheQuestion[] }

const audioReferences: Partial<Record<string, SocieteListeningReference[]>> = {
  voisins: [
    { bank: 'tcf', bankId: 'tcf-ssx-a2-annonce-7-1-co-2', label: 'De Paris à Zurich' },
  ],
  cantons: [
    { bank: 'tcf', bankId: 'tcf-ss-a1-s19-co-2', label: 'Repérer Lausanne, Fribourg et Genève dans un bulletin sportif', extraQuestions: [
      { prompt: 'Dans quelle ville la victoire est-elle célébrée toute la nuit ?', answer: 'À Genève',
        options: ['À Genève', 'À Lausanne', 'À Fribourg'], shuffleChoices: true },
    ] },
  ],
  paysages: [
    { bank: 'tcf', bankId: 'tcf-delf-actif-a1-023-01', label: 'Un séjour à la montagne' },
    { bank: 'tcf', bankId: 'tcf-ss-a1-s33-co-4', label: 'Choisir un paysage pour camper' },
  ],
  eaux: [
    { bank: 'grammaire', bankId: 'gram-co-hotel-piste193', label: 'Le bungalow près de la rivière', extraQuestions: [
      { prompt: 'Près de quoi se trouve le bungalow finalement choisi ?', answer: 'De la rivière',
        options: ['De la rivière', 'De la forêt', 'De la gare'], shuffleChoices: true },
    ] },
    { bank: 'tcf', bankId: 'tcf-ss-a1-s39-co-1', label: 'Un festival au bord d’un lac à Aix-les-Bains' },
  ],
  langues: [
    { bank: 'grammaire', bankId: 'gram-co-logement-piste047', label: 'La nouvelle adresse à Toulon', extraQuestions: [
      { prompt: 'Quel est le code postal donné par Alice ?', answer: '83000',
        options: ['83000', '38000', '80030'], shuffleChoices: true },
    ] },
    { bank: 'tcf', bankId: 'tcf-ssx-a2-conversation-22-co-4', track: 4, label: 'Pat parle allemand et français' },
  ],
  histoire: [
    { bank: 'tcf', bankId: 'tcf-edito-b1-009', label: 'Les Journées du patrimoine à Toulouse' },
  ],
  commune: [
    { bank: 'tcf', bankId: 'tcf-delf-actif-a2-005-02', label: 'À l’accueil de la mairie de Cannes' },
  ],
  transports: [
    { bank: 'grammaire', bankId: 'gram-co-se-deplacer-a2-piste_009', label: 'Choisir entre la voiture et le train' },
    { bank: 'tcf', bankId: 'tcf-ssx-a2-transport-bus-pour-la-gare-co-4', label: 'Quel bus va à la gare ?' },
    { bank: 'tcf', bankId: 'tcf-ssx-a2-radio-17-2-co-3', label: 'La grève des trains' },
  ],
  logement: [
    { bank: 'grammaire', bankId: 'gram-co-logement-a2-piste_017', label: 'Appeler une agence pour visiter' },
    { bank: 'grammaire', bankId: 'gram-co-logement-a2-piste_023', label: 'Préparer la visite d’un logement' },
    { bank: 'tcf', bankId: 'tcf-sc-08-nouvelle-voisine-co-4', label: 'Rencontrer une nouvelle voisine' },
  ],
  formation: [
    { bank: 'grammaire', bankId: 'gram-co-chercher-emploi-a2-piste_169', label: 'Le stage ou l’alternance' },
    { bank: 'tcf', bankId: 'tcf-ss-a1-s50-co-1', label: 'S’inscrire à l’école de langues ABC' },
    { bank: 'tcf', bankId: 'tcf-edito-b1-100', label: 'De l’école aux études d’informatique' },
  ],
  'assurance-maladie': [
    { bank: 'tcf', bankId: 'tcf-ss-a2-s50-co-3', label: 'Apporter sa carte d’assurance au cabinet' },
  ],
  participer: [
    { bank: 'grammaire', bankId: 'gram-co-vie-associative-a2-piste_074', label: 'Se renseigner à la Maison du bénévolat' },
    { bank: 'tcf', bankId: 'tcf-delf-actif-b1-039-03-01', label: 'Émilie et le bénévolat' },
    { bank: 'tcf', bankId: 'tcf-delf-actif-b1-038-01-01', label: 'Organiser des loisirs citoyens' },
    { bank: 'tcf', bankId: 'tcf-delf-actif-b1-041-01-01', label: 'Donner son avis sur des boîtes à livres' },
  ],
  salaire: [
    { bank: 'grammaire', bankId: 'gram-co-entretien-embauche-a2-piste_186', label: 'Une offre avec salaire brut et net (France)', extraQuestions: [
      { prompt: 'Quel salaire brut est proposé ?', answer: '1 754 euros', options: ['1 754 euros', '1 350 euros', '1 054 euros'],
        shuffleChoices: true },
      { prompt: 'À combien s’élève environ le salaire net ?', answer: '1 350 euros', options: ['1 350 euros', '1 754 euros', '1 450 euros'],
        shuffleChoices: true },
    ] },
  ],
}

function importedListening(unit: SocieteUnite, reference: SocieteListeningReference): SocieteBankSupport[] {
  const source = listeningBankTrack(reference)
  if (!source) return []
  const questions = [
    ...source.questions.map((question) => resolveQuestionForm(question,
      filledForms(question).includes('qcm_texte') ? 'qcm_texte' : 'lignes')),
    ...(reference.extraQuestions ?? []).map(ficheQuestion),
  ]
  return [{
    level: levels[source.niveau],
    bank: reference.bank,
    exercise: {
      id: `societe-${unit.id}-co-${source.id}`, competence: 'CO', type_exercice: 'complet',
      niveau: source.niveau, theme: unit.titre, scene: reference.label, questions,
      support: { audio: source.audio, transcription: source.transcription, image: source.image },
    },
    statements: grammarCoStatements({ id: source.singleTrack ? reference.bankId : source.id, questions }),
  }]
}

const extraDocuments: Readonly<Partial<Record<string, typeof transportDocuments>>> = {
  voisins: voisinsDocuments,
  cantons: cantonsDocuments,
  paysages: paysagesDocuments,
  histoire: histoireDocuments,
  commune: communeDocuments,
  transports: transportDocuments,
  logement: logementDocuments,
  formation: formationDocuments,
  'assurance-maladie': caisseDocuments,
  participer: participerDocuments,
  'trois-piliers': piliersDocuments,
  pouvoirs: pouvoirsDocuments,
  salaire: salaireDocuments,
}
const extraB1Oral: Readonly<Partial<Record<string, typeof caisseOral>>> = {
  'assurance-maladie': caisseOral,
  participer: participerOral,
  'trois-piliers': piliersOral,
  pouvoirs: pouvoirsOral,
  salaire: salaireOral,
}
let cachedBanks: ReturnType<typeof buildBanks> | undefined
function buildBanks() {
  const banks = new Map<string, readonly SocieteBankSupport[]>()
  for (const unit of SOCIETE_UNITS) {
    const lecon = theoriesIllustrees[unit.id]
    const image = lecon.contexte[0] ?? unit.image ?? lecon.exemple[0]
    const extra = societyTasks(unit)
    const documents = extraDocuments[unit.id]?.(unit.titre)
    const oral = extraB1Oral[unit.id]?.(unit.titre)
    const tracks = [additionalListening[unit.id]!, ...(extraListening[unit.id] ?? [])]
    const listening = tracks.map<SocieteBankSupport>(({ id, title, transcript, questions, statements }) => ({
      level: unit.niveau,
      exercise: {
        id: `societe-${unit.id}-co-${id}`, competence: 'CO', type_exercice: 'complet',
        niveau: societeTcfLevels[unit.niveau], scene: title, theme: unit.titre,
        support: { audio: `/lib/audio/societe/${unit.id}-${id}.mp3`, transcription: transcript },
        questions: questions.map((question) => ficheQuestion({ ...question, shuffleChoices: true })),
      },
      statements,
    }))
    for (const kind of ['ce', 'co', 'pe', 'po'] as const satisfies SocieteCompetence[]) {
      const exercise = societeCommunicationExercise(unit, kind, image, unit.document.image ?? lecon.exemple[0],
        contexteEcoute.has(unit.id) ? image : undefined)
      if (kind === 'po' && unit.niveau !== 'B1') {
        const illustrated = [...societeIllustratedOral(unit), ...extra.po.filter(ex => ex.type_exercice === 'image_interaction')]
        banks.set(exercise.id, illustrated.map(exercise => ({ exercise, level: unit.niveau })))
        continue
      }
      const alternatives = kind === 'co' ? [...listening, ...(audioReferences[unit.id] ?? []).flatMap((ref) => importedListening(unit, ref))]
        : [...extra[kind], ...(kind === 'po' ? oral ?? [] : documents?.[kind] ?? [])]
          .map((exercise) => ({ exercise, level: unit.niveau }))
      const imported = kind === 'ce' ? societeImportedReadings(unit) : kind === 'pe' ? societeImportedWriting(unit) : []
      banks.set(exercise.id, [{
        exercise, level: unit.niveau, statements: kind === 'co' ? listeningStatements(unit.id) : undefined,
      }, ...alternatives, ...imported.map(exercise => ({ exercise, level: levels[exercise.niveau], bank: 'tcf' as const }))])
    }
  }
  return banks
}

export function societeSupportBank(exerciseType: string): readonly SocieteBankSupport[] {
  return (cachedBanks ??= buildBanks()).get(exerciseType) ?? []
}

export function societeSelectedSupport(exerciseType: string, supportId?: string): SocieteBankSupport | undefined {
  const bank = societeSupportBank(exerciseType)
  return bank.find(({ exercise }) => exercise.id === supportId) ?? bank[0]
}

/** Les sujets historiquement édités restent des dialogues avec leur contenu d’origine. */
export function societeSupportWithEdits(source: TcfExercise, edited?: TcfExercise): TcfExercise {
  if (edited?.id !== source.id || edited.competence !== source.competence) return source
  return edited.type_exercice === source.type_exercice ||
    source.type_exercice === 'image_interaction' && edited.type_exercice === 'dialogue' ? edited : source
}
