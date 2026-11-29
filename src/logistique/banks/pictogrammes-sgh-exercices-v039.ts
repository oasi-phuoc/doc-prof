import type { LogistiqueUnit } from '../approved-banks'
import { logistiqueVisualAnswers, type LogistiqueVisualExercise } from '../visual-exercises'
import type { LogistiqueWording } from '../wording'

function pictogramme(code: string, target: string, alt: string) {
  return { src: `/assets/logistique/100/105/commun/log-105-ghs-${code}-pictogramme-v001.webp`, target, alt }
}

function exercice(id: string, wording: LogistiqueWording, visualExercise: LogistiqueVisualExercise): LogistiqueUnit {
  return {
    id: `log-105-verification-sgh-v039-${id}`, module: '105', revision: 'exercices-sgh-v039',
    kind: 'verification', approvedFor: ['CFC', 'AFP'], theorySection: '5.7 La dangerosité',
    prompt: wording.normal, wording, visualExercise, answer: logistiqueVisualAnswers(visualExercise),
  }
}

export const logistiqueHazardPictogramExercises = [
  exercice('noms', {
    normal: 'Associez chaque pictogramme SGH à son nom sur l’étiquette. Inscrivez la lettre correspondante.',
    falc: 'Regardez les pictogrammes SGH.\nPour chaque image, écrivez la lettre du bon nom.',
  }, {
    presentation: 'associer-photos-termes',
    photos: [
      pictogramme('01', 'explosif', 'Un objet éclate et projette des éclats.'),
      pictogramme('02', 'inflammable', 'Une flamme noire seule.'),
      pictogramme('05', 'corrosif', 'Des gouttes tombent sur une main et une barre de métal.'),
    ],
    targets: [
      { id: 'explosif', text: 'Explosif' },
      { id: 'inflammable', text: 'Inflammable' },
      { id: 'corrosif', text: 'Corrosif' },
    ],
  }),
  exercice('signification', {
    normal: 'Associez chaque pictogramme SGH au danger qu’il peut signaler. Inscrivez la lettre de la bonne description.',
    falc: 'Regardez les pictogrammes SGH.\nQue peut signaler chaque image ? Écrivez la bonne lettre.',
  }, {
    presentation: 'associer-photos-definitions',
    photos: [
      pictogramme('03', 'comburant', 'Une flamme au-dessus d’un cercle noir.'),
      pictogramme('04', 'pression', 'Une bouteille horizontale avec un robinet.'),
      pictogramme('07', 'irritant', 'Un point d’exclamation noir.'),
    ],
    targets: [
      { id: 'comburant', text: 'Le produit peut aggraver un incendie.' },
      { id: 'pression', text: 'Le récipient contient un gaz sous pression.' },
      { id: 'irritant', text: 'Le produit peut être irritant ou nocif.' },
    ],
  }),
  exercice('cible', {
    normal: 'Classez ces pictogrammes selon le danger qu’ils signalent. Une lettre peut être utilisée plusieurs fois.',
    falc: 'Que signale chaque image ?\nUn danger pour la santé ou pour le milieu aquatique ?\nÉcrivez la lettre. Vous pouvez la réutiliser.',
  }, {
    presentation: 'classer-photos',
    photos: [
      pictogramme('06', 'sante', 'Une tête de mort au-dessus de deux os croisés.'),
      pictogramme('08', 'sante', 'Une silhouette porte une marque en étoile sur la poitrine.'),
      pictogramme('09', 'aquatique', 'Un arbre sans feuilles et un poisson mort.'),
    ],
    targets: [
      { id: 'sante', text: 'Danger pour la santé' },
      { id: 'aquatique', text: 'Danger pour le milieu aquatique' },
    ],
  }),
]
