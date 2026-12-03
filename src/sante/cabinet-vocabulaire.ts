import type { MathItem } from '@/math/types'
import type { SanteGap } from './pratique-types'

const images = '/lib/images/'
const health = images + 'vocabulaire/sante/'
const newImages = images + 'sante/cabinet/'
const audioRoot = '/lib/audio/vocabulaire/sante/'

const specialistImages = images + 'sante/cabinet/specialistes/'

export const specialistCards: NonNullable<MathItem['vocabEntries']> = [
  ['medecin', 'Le médecin', specialistImages + 'medecin.webp', 'medecin'],
  ['dentiste', 'Le dentiste', specialistImages + 'dentiste.webp', 'dentiste'],
  ['chirurgien', 'Le chirurgien', specialistImages + 'chirurgien.webp', 'chirurgien'],
  ['pediatre', 'Le pédiatre', specialistImages + 'pediatre.webp', 'pediatre'],
  ['ophtalmologue', 'L’ophtalmologue', specialistImages + 'ophtalmologue.webp', 'ophtalmologue'],
  ['consultation', 'La consultation', specialistImages + 'consultation.webp', 'consultation'],
  ['teleconsultation', 'La téléconsultation', specialistImages + 'teleconsultation.webp'],
  ['hopital', 'L’hôpital', specialistImages + 'hopital.webp', 'hopital'],
  ['urgences', 'Les urgences', specialistImages + 'urgences.webp'],
  ['cabinet-medical', 'Le cabinet médical', specialistImages + 'cabinet-medical.webp'],
  ['cabinet-dentaire', 'Le cabinet dentaire', specialistImages + 'cabinet-dentaire.webp'],
  ['salle-attente', 'La salle d’attente', specialistImages + 'salle-attente.webp', 'salle-d-attente'],
  ['gynecologue', 'La gynécologue', specialistImages + 'gynecologue.webp'],
  ['kine', 'La kiné', specialistImages + 'kine.webp'],
  ['dermatologue', 'La dermatologue', specialistImages + 'dermatologue.webp'],
  ['sage-femme', 'La sage-femme', specialistImages + 'sage-femme.webp'],
].map(([id, label, imageSrc, audio]) => ({ id: id!, label: label!, imageSrc, audioSrc: audio ? audioRoot + audio + '.mp3' : undefined }))

export const specialistGaps: readonly (readonly SanteGap[])[] = [
  [{ text: 'Le ', blank: 'médecin' }, { text: ' me soigne quand j’ai la grippe.' }],
  [{ text: 'J’ai demandé une ', blank: 'consultation' }, { text: ' par téléphone. Le médecin m’a proposé une ', blank: 'téléconsultation' }, { text: ' en vidéo.' }],
  [{ text: 'Quand je suis arrivée au cabinet, on m’a dit d’attendre dans la ', blank: 'salle d’attente' }, { text: '.' }],
  [{ text: 'La ', blank: 'dentiste' }, { text: ' a soigné mes dents. Elle aime travailler dans son cabinet ', blank: 'dentaire' }, { text: '.' }],
  [{ text: 'Le médecin des enfants s’appelle le ', blank: 'pédiatre' }, { text: '.' }],
  [{ text: 'Le ', blank: 'chirurgien' }, { text: ' fait des opérations à l’hôpital.' }],
  [{ text: 'C’est l’', blank: 'ophtalmologue' }, { text: ' qui m’a dit de mettre des lunettes.' }],
  [{ text: 'Le ', blank: 'cabinet' }, { text: ' médical n’est pas ouvert le dimanche.' }],
  [{ text: 'Je suis donc allé aux ', blank: 'urgences' }, { text: ' de l’', blank: 'hôpital' }, { text: '.' }],
]

export const dentalCards: NonNullable<MathItem['vocabEntries']> = [
  ['cabinet-dentaire', 'Le cabinet dentaire', specialistImages + 'cabinet-dentaire.webp'],
  ['dentiste', 'Le dentiste', specialistImages + 'dentiste.webp'],
  ['dossier', 'Le dossier médical', newImages + 'dossier.webp'],
  ['rendez-vous', 'Prendre rendez-vous', images + 'tcf/po/a2/rendez-vous.webp'],
  ['carie', 'Avoir une carie', newImages + 'carie.webp'],
  ['radio', 'Faire une radio', health + 'radiographie.webp'],
  ['detartrage', 'Faire un détartrage', newImages + 'detartrage.webp'],
  ['anesthesie', 'Faire une anesthésie', newImages + 'anesthesie.webp'],
  ['examiner', 'Examiner les dents', newImages + 'examiner.webp'],
  ['brosser', 'Se brosser les dents', newImages + 'brosser.webp'],
  ['arracher', 'Arracher une dent', newImages + 'arracher.webp'],
].map(([id, label, imageSrc]) => ({ id: id!, label: label!, imageSrc }))

const dentalClueImages: Partial<Record<string, string>> = {
  cabinet: specialistImages + 'cabinet-dentaire.webp',
  dent: images + 'vocabulaire/corps/dent.webp',
  'rendez-vous': images + 'tcf/po/a2/rendez-vous.webp',
  dentiste: specialistImages + 'dentiste.webp',
  brosse: newImages + 'brosser.webp',
  bouche: images + 'vocabulaire/corps/bouche.webp',
  examiner: newImages + 'examiner.webp',
  carie: newImages + 'carie.webp',
  anesthésie: newImages + 'anesthesie.webp',
  arracher: newImages + 'arracher.webp',
}

export const dentalGaps: readonly SanteGap[] = [
  { text: 'Je vais au ', blank: 'cabinet' },
  { text: ' dentaire. J’ai très mal à une ', blank: 'dent' },
  { text: '. J’ai téléphoné hier pour prendre ', blank: 'rendez-vous' },
  { text: '. Quand j’arrive, le ', blank: 'dentiste' },
  { text: ' regarde mon dossier médical. Il me demande si je me ', blank: 'brosse' },
  { text: ' bien les dents. Je lui réponds « Deux fois par jour ». Ensuite, il me demande d’ouvrir la ', blank: 'bouche' },
  { text: '. Il commence à ', blank: 'examiner' },
  { text: ' mes dents. Il me dit « Vous avez une ', blank: 'carie' },
  { text: '. » Il fait une ', blank: 'anesthésie' },
  { text: ' pour que je n’aie pas mal. Le dentiste me dit aussi « Il faut ', blank: 'arracher' },
  { text: ' la dent de sagesse la semaine prochaine. »' },
].map(({ text, blank }) => {
  const src = blank && dentalClueImages[blank]
  return { text, blank, ...(src ? { clue: { image: { src, alt: blank! } } } : {}) }
})

export const dentalAlternatives = [
  ['Je voudrais ', 'faire', 'prendre', ' un rendez-vous, s’il vous plaît.', 'prendre'],
  ['Oui, vous voulez ', 'venir', 'arriver', ' quand ?', 'venir'],
  ['Le plus ', 'avant', 'tôt', ' possible ?', 'tôt'],
  ['Demain à 10 h 30, cela vous ', 'vient', 'convient', ' ?', 'convient'],
  ['Vous avez un ', 'dossier', 'patient', ' chez nous ?', 'dossier'],
  ['Non, c’est la première fois que je ', 'mets', 'viens', '.', 'viens'],
] as const

export const dentalReplies = [
  ['Bonjour, qu’est-ce qui vous amène aujourd’hui ?', 'J’ai mal à une dent.'],
  ['Depuis quand avez-vous mal ?', 'J’ai mal depuis hier soir.'],
  ['Où avez-vous mal exactement ?', 'J’ai mal en bas, du côté droit.'],
  ['Avez-vous pris des médicaments contre la douleur ?', 'Non, je n’ai pris aucun médicament.'],
] as const

export const movementGaps = [
  ['Carole et Anna ', 'vont chez le', ' médecin demain matin.'],
  ['Jean ', 'va à la', ' pharmacie pour acheter du sirop ?'],
  ['Tu dois ', 'aller chez le', ' dentiste à 14 h.'],
  ['Nous ', 'allons à l’', 'hôpital pour une radio.'],
  ['Elles ', 'vont aux', ' urgences après la chute.'],
  ['Ma sœur et moi ', 'allons chez le', ' pédiatre avec le bébé.'],
  ['Vous ', 'allez', ' où pour la prise de sang ?'],
  ['Il ', 'va chez le', ' psychiatre trois fois par semaine.'],
] as const

export const movementReplies = [
  ['Je vais à la [[b]]pharmacie[[/b]].', 'Je vais chez le pharmacien.'],
  ['Nous allons à l’[[b]]hôpital[[/b]].', 'Nous allons chez le médecin.'],
  ['Vous allez au [[b]]centre dentaire[[/b]] ?', 'Vous allez chez le dentiste ?'],
] as const

const appointments = [
  { id: 'rendez-vous', label: 'le rendez-vous', text: 'C’est la date et l’heure prévues pour voir le médecin.', image: images + 'tcf/po/a2/rendez-vous.webp' },
  { id: 'dossier', label: 'le dossier médical', text: 'Ce document regroupe des informations sur la santé d’une personne.', image: newImages + 'dossier.webp' },
]
const specialistDefinitions = [
  'Cette personne examine les patients et les soigne.',
  'Cette personne examine et soigne les dents.',
  'Cette personne fait des opérations.',
  'Cette personne soigne les enfants.',
  'Cette personne examine les yeux et la vue.',
  'C’est le moment où le médecin examine une personne.',
  'C’est un rendez-vous médical à distance, par exemple en vidéo.',
  'C’est un grand établissement où des équipes soignent des patients.',
  'C’est le service qui reçoit les personnes qui ont besoin d’aide rapidement.',
  'C’est le lieu de travail du médecin.',
  'C’est le lieu de travail du dentiste.',
  'C’est la pièce où les patients attendent avant d’être reçus.',
  'Cette médecin suit notamment les patientes pour leur santé gynécologique.',
  'La kinésithérapeute aide une personne à retrouver ses mouvements avec des exercices.',
  'Cette médecin examine et soigne la peau.',
  'Cette professionnelle accompagne la grossesse, la naissance et les premiers soins au bébé.',
]
const specialists = specialistCards.map(({ id, label, imageSrc }, index) => ({
  id, label: label[0]!.toLowerCase() + label.slice(1), image: imageSrc!, text: specialistDefinitions[index]!,
}))

export const careVocabulary = {
  specialistes: specialists,
  soins: [...appointments, ...specialists.filter(({ id }) => ['medecin', 'consultation', 'cabinet-medical', 'salle-attente'].includes(id))],
  pharmacie: [
    { id: 'pharmacie', label: 'la pharmacie', text: 'C’est le lieu où on peut acheter ou retirer des médicaments.', image: images + 'vocabulaire/ville/pharmacie.webp' },
    { id: 'pharmacien', label: 'le pharmacien', text: 'Cette personne prépare et remet les médicaments.', image: images + 'tcf/catalogue/metiers/pharmacien.webp' },
    { id: 'ordonnance', label: 'l’ordonnance', text: 'Ce document du médecin indique les médicaments prescrits.', image: health + 'ordonnance.webp' },
    { id: 'sirop', label: 'le sirop', text: 'C’est un médicament liquide que l’on boit.', image: health + 'sirop.webp' },
    { id: 'comprime', label: 'le comprimé', text: 'C’est une petite dose solide de médicament.', image: health + 'comprime.webp' },
    { id: 'boite', label: 'la boîte de médicaments', text: 'Cet emballage contient le médicament.', image: health + 'boite-de-medicaments.webp' },
  ],
}
