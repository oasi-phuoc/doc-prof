import type { LogistiqueUnit } from '../approved-banks'
import {
  LOGISTIQUE_CORRECT_PHOTO, LOGISTIQUE_DISTRACTOR_PHOTO, logistiqueVisualAnswers,
  type LogistiqueVisualExercise,
} from '../visual-exercises'
import type { LogistiqueWording } from '../wording'

type Photo = readonly [path: string, alt: string]

export function photoChoice(module: string, slug: string, theorySection: string, wording: LogistiqueWording,
  correct: Photo, distractor1: Photo, distractor2: Photo, revision = 'v047'): LogistiqueUnit {
  const visualExercise: LogistiqueVisualExercise = {
    presentation: 'qcm-photos',
    photos: [correct, distractor1, distractor2].map(([path, alt], index) => ({
      src: `/assets/logistique/${path}.webp`, alt,
      target: index === 0 ? LOGISTIQUE_CORRECT_PHOTO : LOGISTIQUE_DISTRACTOR_PHOTO,
    })),
    targets: [
      { id: LOGISTIQUE_CORRECT_PHOTO, text: 'Bonne réponse' },
      { id: LOGISTIQUE_DISTRACTOR_PHOTO, text: 'Autre proposition' },
    ],
  }
  return {
    id: `log-${module}-qcm-photos-${slug}-${revision}`, module, revision: `qcm-photos-${revision}`,
    kind: 'verification', approvedFor: ['CFC', 'AFP'], theorySection, wording,
    prompt: wording.normal, answer: logistiqueVisualAnswers(visualExercise), visualExercise,
  }
}

const scale: Photo = ['600/608/commun/log-608-masse-declaree-photo-v013',
  'Un carton est posé sur une plateforme avec un afficheur numérique.']
const xray: Photo = ['600/608/commun/log-608-surete-photo-v013',
  'Un carton avance sur un tapis roulant vers un appareil fermé.']
const airWaybill: Photo = ['600/608/commun/log-608-awb-photo-v013',
  'Une fiche avec des cases et un code-barres est posée sur un carton.']

export const logistiquePhotoChoices: readonly LogistiqueUnit[] = [
  photoChoice('105', 'corrosion', '5.1 Dangerosité',
    { normal: 'Quel pictogramme SGH signale un danger de corrosion ?',
      falc: 'Regardez les trois pictogrammes SGH.\nCochez le pictogramme du danger de corrosion.' },
    ['100/105/commun/log-105-ghs-05-pictogramme-v001', 'Deux éprouvettes versent un liquide sur une main et sur une surface.'],
    ['100/105/commun/log-105-ghs-03-pictogramme-v001', 'Une flamme apparaît au-dessus d’un cercle.'],
    ['100/105/commun/log-105-ghs-07-pictogramme-v001', 'Un point d’exclamation apparaît dans un losange.']),
  photoChoice('405', 'fumee', '5.2 Risques d’incendie',
    { normal: 'Quel dispositif déclenche une alerte lorsqu’il détecte de la fumée ?',
      falc: 'Un appareil détecte la fumée et déclenche une alerte.\nSur quelle photo voyez-vous cet appareil ?' },
    ['400/405/commun/log-405-detecteur-incendie-photo-v012', 'Un boîtier rond et plat est fixé au plafond de l’entrepôt.'],
    ['400/405/commun/log-405-sprinkler-photo-v012', 'Un dispositif métallique est fixé à une conduite d’eau au plafond.'],
    ['400/405/commun/log-405-extinction-co2-photo-v012', 'Des bouteilles sont reliées à une installation fixe près d’une porte.']),
  photoChoice('408', 'epis', '8.4 Formes simples (sol)',
    { normal: 'Quelle photo montre le stockage au sol en épis ?',
      falc: 'Regardez la position des palettes.\nCochez la photo du stockage en épis.' },
    ['400/408/commun/log-408-epis-photo-v005', 'Des places en biais longent l’allée centrale.'],
    ['400/403/commun/log-403-rangees-photo-v011', 'Une allée sépare des rangées droites de palettes.'],
    ['400/403/commun/log-403-bloc-plat-photo-v011', 'Les palettes forment un bloc compact au sol.']),
  photoChoice('608', 'pesee', '8.8 Expédition',
    { normal: 'Sur quelle photo détermine-t-on la masse du colis à déclarer ?',
      falc: 'Vous devez indiquer la masse du colis.\nCochez la photo où le colis est pesé.' },
    scale, xray, airWaybill),
  photoChoice('608', 'surete', '8.6 Dédouanement et contrôles',
    { normal: 'Sur quelle photo le colis est-il présenté au contrôle de sûreté ?',
      falc: 'Le colis doit passer un contrôle de sûreté.\nCochez la photo de ce contrôle.' },
    xray, airWaybill, scale),
]
