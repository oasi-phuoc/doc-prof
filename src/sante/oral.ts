import { pick, type Rng } from '@/math/rng'
import type { TcfPoImageInteraction } from '@/tcf/types'
import scenes from './oral-scenes.json'
import { oralModels, santeOralDialogues } from './oral-models'
import type { SanteActivity } from './types'
import { dentalOralId, isPharmacyOralId } from './soins-topics'

const oralTypes: Readonly<Record<string, string>> = {
  corps: 'sante-corps-po-illustree-a1',
  visage: 'sante-visage-po-a1',
  organes: 'sante-organes-po-a2',
  douleurs: 'sante-douleurs-po-a1',
  maladies: 'sante-maladies-po-a1',
  specialistes: 'sante-specialistes-po-a1',
  soins: 'sante-soins-po-rendez-vous-a1',
  pharmacie: 'sante-pharmacie-po-a1',
  dentiste: 'sante-dentiste-po-a1',
  hygiene: 'sante-hygiene-po-a1',
  alimentation: 'sante-alimentation-po-a1',
  'sante-mentale': 'sante-sante-mentale-po-a2',
  'bien-etre': 'sante-bien-etre-po-a2',
  stress: 'sante-stress-po-a2',
}

const order = ['D’abord, ', 'Ensuite, ', 'Puis, ', 'À la fin, ']
const roles: Readonly<Partial<Record<string, [string, string]>>> = {
  organes: ['une personne qui écoute votre présentation', 'la personne qui présente le modèle'],
  soins: ['une personne du service de santé', 'une personne qui demande une information'],
  specialistes: ['un membre de l’équipe du cabinet', 'une personne qui vient au cabinet'],
  'sante-mentale': ['une personne de confiance', 'une personne qui souhaite parler'],
}

export const santeCareOralGroups: readonly { id: string; label: string }[] = [
  { id: 'rdv', label: 'Rendez-vous' },
  { id: 'consultation', label: 'Consultation' },
  { id: 'accueil', label: 'Accueil du cabinet' },
  { id: 'urgences', label: 'Accueil des urgences' },
  { id: 'pharmacie-conseil', label: 'Conseil à la pharmacie' },
  { id: 'pharmacie-ordonnance', label: 'Ordonnance à la pharmacie' },
]

type OralSubject = (typeof scenes.corps)[number] & {
  model?: string
  roles?: { examiner: string; learner: string }
}

function descriptionOf(images: Array<{ alt: string }>): string {
  if (images.length === 1) return images[0]!.alt
  return images.map(({ alt }, index) => order[index] +
    alt.replace(/^(Le|La|Les|Une?|Deux|Elle|Il|Ils|Elles|Son|Sa|Ses|Dans|Au|Sur)\b/, word => word.toLowerCase())).join(' ')
}

function createOralBank(topic: string, subjects: OralSubject[]): readonly TcfPoImageInteraction[] {
  return subjects.map(({ id, niveau, titre, task, images, model, roles: subjectRoles }, index) => {
    const sequence = images.length === 4
    const [je_suis, vous_etes] = id === 'ss-po-douleurs-01' ? ['votre mère', 'un jeune qui vient de tomber à vélo']
      : subjectRoles ? [subjectRoles.examiner, subjectRoles.learner]
        : roles[topic] ?? ['votre partenaire de dialogue', 'un des personnages']
    return {
      id, niveau: niveau === 'B1' ? 'A2-B1' : niveau === 'A2' ? 'A1-A2' : 'A0-A1',
      competence: 'PO', type_exercice: 'image_interaction',
      scene: titre, scenario: 'sante',
      consigne: (sequence ? 'Regardez les quatre images. Racontez l’histoire dans l’ordre.' :
        'Regardez l’image. Décrivez la situation.') + '\n' + task,
      questions: [],
      support: {
        images: images.map(image => image.src),
        questions: sequence
          ? ['Que voyez-vous sur les images ?', 'Où sont les personnes ?', 'Qu’est-ce qui se passe sur la première image ?', 'Qu’est-ce qui se passe sur la dernière image ?']
          : niveau === 'B1'
            ? ['Quel problème les personnes essaient-elles de résoudre ?', 'Quelles options peuvent-elles envisager ?', 'Quelle solution proposeriez-vous ? Expliquez votre choix.']
            : ['Qu’est-ce que vous voyez ?', 'Où se passe la scène ?', 'Que fait la personne ?'],
        description_modele: descriptionOf(images),
        descriptions_images: images.map(image => image.alt),
        je_suis, vous_etes,
        lieu: id === 'ss-po-douleurs-01' ? 'au téléphone' : 'dans la situation de la fiche',
        vous_voulez: 'prendre la parole dans la situation proposée',
        repliques: santeOralDialogues[id] ?? [
          { locuteur: 'examinateur', texte: topic === 'soins' || topic === 'dentiste' ? 'Bonjour. Je vous écoute.' : 'Que pouvez-vous dire dans cette situation ?' },
          { locuteur: 'eleve', texte: model ?? oralModels[topic]![index]! },
        ],
      },
    }
  })
}

const oralBanks = new Map(Object.entries(scenes).map(([topic, subjects]) => [
  oralTypes[topic]!, createOralBank(topic, subjects),
]))
const careOral = oralBanks.get(oralTypes.soins!)!
oralBanks.set(oralTypes.pharmacie!, careOral.filter(({ id }) => isPharmacyOralId(id)))
oralBanks.set(oralTypes.dentiste!, [
  ...careOral.filter(({ id }) => id === dentalOralId),
  ...oralBanks.get(oralTypes.specialistes!)!.filter(({ id }) => id === 'ss-po-specialistes-01'),
  ...oralBanks.get(oralTypes.dentiste!)!,
  ...oralBanks.get(oralTypes.hygiene!)!.filter(({ id }) => id === 'ss-po-hygiene-03'),
])
oralBanks.set(oralTypes.soins!, careOral.filter(({ id }) => !isPharmacyOralId(id) && id !== dentalOralId))

export const santeOralActivities: SanteActivity[] = Object.entries(oralTypes).map(([topic, type]) => {
  const exercise = oralBanks.get(type)![0]!
  return { id: type.slice('sante-'.length), topic, label: 'Production orale',
    level: exercise.niveau === 'A0-A1' ? 'A1' : exercise.niveau === 'A1-A2' ? 'A2' : 'B1', exercise }
})

export function santeOralType(topic: string): string | undefined {
  return oralTypes[topic] ?? oralTypes[topic.slice('sante-'.length)]
}

export function santeOralBank(type: string): readonly TcfPoImageInteraction[] | undefined {
  return oralBanks.get(type)
}

export function drawSanteOral(bank: readonly TcfPoImageInteraction[], rng: Rng, id?: string) {
  return bank.find((exercise) => exercise.id === id) ?? pick(rng, bank)
}
