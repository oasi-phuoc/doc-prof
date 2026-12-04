import { tcfExerciseById } from '@/tcf/loader'
import type { TcfPoImageInteraction, TcfReplique } from '@/tcf/types'
import { societeTcfLevels } from './communication'
import { communeOral } from './commune-oral'
import { formationOral } from './formation-oral'
import { histoireOral } from './histoire-oral'
import { logementOral } from './logement-oral'
import { transportOral } from './transports-oral'
import { voisinsReferences, voisinsSequences } from './voisins-oral'
import { cantonsReferences, cantonsSequences } from './cantons-oral'
import { paysagesReferences, paysagesSequences } from './paysages-oral'
import type { SocieteUnite } from './types'

export type Reference = readonly [
  exerciseId: string,
  label: string,
  adaptation?: { task: string; echanges: Scenario['echanges']; description?: string },
]
export type Scenario = {
  titre: string
  consigne: string
  task: string
  lieu: string
  eleve: string
  interlocuteur: string
  description: string
  echanges: readonly (readonly [question: string, reponse: string])[]
}
const originalA1: Readonly<Record<string, Scenario>> = {
  cantons: {
    titre: 'Une carte des cantons à l’accueil',
    consigne: 'Le visiteur cherche une ville et son canton. À votre tour, demandez où se trouvent Lausanne et le canton de Vaud sur une carte.',
    task: 'situer Lausanne et le canton de Vaud sur une carte',
    lieu: 'à l’accueil du musée', eleve: 'un visiteur', interlocuteur: 'une employée du musée',
    description: 'D’abord, un visiteur montre une carte postale à l’accueil. Ensuite, l’employée pose une carte de la Suisse sur la table. Puis, le visiteur montre un point sur la carte. À la fin, il emporte une carte et ils se disent au revoir.',
    echanges: [['Bonjour, que cherchez-vous ?', 'Je cherche Lausanne. Quels sont la ville et le canton sur la carte ?'],
      ['Voici Lausanne. Elle se trouve dans le canton de Vaud.', 'Merci. Je peux prendre cette carte ?']],
  },
  paysages: {
    titre: 'Une balade dans le Jura',
    consigne: 'Racontez la promenade. Proposez ensuite une balade à une personne qui préfère un chemin facile en forêt.',
    task: 'proposer une promenade facile et prévoir un arrêt',
    lieu: 'sur un chemin dans le Jura', eleve: 'une personne qui prépare une balade', interlocuteur: 'une personne qui marche avec vous',
    description: 'D’abord, les deux personnes préparent leurs sacs. Ensuite, elles marchent dans la forêt. Puis, elles s’arrêtent au-dessus d’une vallée. À la fin, elles boivent et mangent sur un banc.',
    echanges: [['On fait quelle promenade ?', 'On peut marcher dans la forêt du Jura. Je propose un chemin facile.'],
      ['On s’arrête où ?', 'On peut s’arrêter sur un banc près des arbres.']],
  },
  eaux: {
    titre: 'La traversée du lac en bateau',
    consigne: 'Suivez le voyage des deux personnes. Jouez ensuite le moment où une personne demande où embarquer et présente ses billets.',
    task: 'montrer vos billets et vérifier où monter et descendre',
    lieu: 'à l’embarcadère', eleve: 'une personne qui prend le bateau', interlocuteur: 'une personne qui contrôle les billets',
    description: 'D’abord, les deux voyageurs arrivent au port au bord du lac. Ensuite, ils montrent leurs billets. Puis, ils regardent la rive depuis le bateau. À la fin, ils descendent sur l’autre rive.',
    echanges: [['Bonjour ! Vos billets, s’il vous plaît.', 'Bonjour, voici nos deux billets. On monte par ici ?'],
      ['Oui. Suivez la rampe jusqu’au bateau.', 'Merci. Est-ce qu’on descend au prochain arrêt ?']],
  },
}
const primaryReferences: Readonly<Record<string, Reference>> = {
  voisins: ['tcf-a0a1-po-img-a-la-gare', 'Acheter un billet pour un trajet transfrontalier', {
    task: 'acheter un billet de Genève à Annemasse et vérifier dans quel pays vous arrivez',
    echanges: [['Bonjour. Pour quelle ville ?', 'Bonjour, un billet de Genève à Annemasse, s’il vous plaît.'],
      ['Voici votre billet. Vous arrivez à Annemasse.', 'Annemasse est en France, c’est bien ça ?']],
  }],
  langues: ['delf-a1s-po-022', 'Écrire à sa famille et donner son adresse', {
    task: 'acheter une carte postale et vérifier l’adresse à écrire sur cette carte',
    echanges: [['Bonjour, que souhaitez-vous ?', 'Je voudrais une carte et un timbre pour ma famille.'],
      ['Voici le timbre et la carte. Vous avez l’adresse ?', 'Oui, rue du Parc 4, 2502 Bienne. Je dois écrire le code postal avant Bienne ?']],
  }],
  histoire: ['delf-a2j-po-002', 'Choisir une visite au musée'],
  commune: ['tcf-a1a2-po-img-formulaire-admin', 'Remplir un formulaire à la commune'],
  transports: ['tcf-a1a2-po-img-train', 'Vérifier une correspondance dans le train'],
  logement: ['tcf-a1a2-po-img-immobilier', 'Se renseigner à l’agence immobilière'],
  formation: ['delf-a2r-po-023', 'S’inscrire à une formation'],
}
const extraReferences: Readonly<Record<string, readonly Reference[]>> = {
  voisins: [
    ['tcf-a0a1-po-img-controle-train', 'Montrer son billet dans le train'],
    ['delf-a1s-po-023', 'Acheter les titres de transport en ville'],
    ...voisinsReferences,
  ],
  cantons: [
    ['delf-a1s-po-016', 'Choisir une visite à l’office du tourisme'],
    ...cantonsReferences,
  ],
  paysages: [
    ['tcf-a0a1-po-img-a-l-hotel', 'Demander un hébergement pour une sortie'],
    ...paysagesReferences,
  ],
  eaux: [['delf-a1s-po-024', 'Louer un vélo pour longer le lac']],
  langues: [['tcf-a0a1-po-img-a-la-poste', 'Donner une adresse pour envoyer un colis'], ['delf-a1v-po-006', 'Choisir un livre en français']],
  histoire: [
    ['delf-a2j-po-017', 'Se renseigner sur les visites de la ville'],
    ['delf-a2j-po-005', 'Proposer un concert de chansons d’autrefois', {
      task: 'proposer le concert parce que vous vous intéressez aux chansons d’autrefois, puis convenir d’un lieu de rendez-vous',
      echanges: [
        ['Tu préfères le cirque ou le concert ?', 'Je choisirais le concert. La chanteuse reprend des chansons du répertoire ancien. Ça te dit ?'],
        ['Oui, le concert commence à 19 h. On se retrouve où ?', 'Retrouvons-nous devant la salle à 18 h 45 pour lire le programme.'],
      ],
    }],
    ['delf-a2j-po-023', 'Choisir un livre illustré sur le passé de la ville', {
      task: 'demander un livre sur le passé de la ville à offrir et dire si vous préférez des photos ou de longs textes',
      echanges: [
        ['Bonjour, vous cherchez un livre à offrir ?', 'Oui. Ma famille d’accueil aime l’histoire de la ville. Avez-vous un livre facile à lire sur ce sujet ?'],
        ['Celui-ci a surtout des photos, celui-là contient de longs textes.', 'Je vais prendre celui avec les photos. Pourriez-vous l’emballer, s’il vous plaît ?'],
      ],
    }],
    ['delf-a2r-po-002', 'Choisir un souvenir qui montre l’évolution du village', {
      task: 'choisir un souvenir à offrir et expliquer en quoi il montre comment le village a changé',
      echanges: [
        ['Quel souvenir veux-tu rapporter de Zermatt ?', 'Le livre de photos me plaît. On pourrait y voir le village avant les grandes constructions.'],
        ['Regarde, il y a d’anciennes photos et des vues d’aujourd’hui.', 'Alors je prends le livre. On pourra comparer les maisons et les chemins.'],
      ],
    }],
    ['delf-a2r-po-012', 'Vérifier les sous-titres d’un documentaire historique', {
      task: 'demander un billet pour le documentaire et vérifier dans quelle langue vous pourrez lire les sous-titres',
      echanges: [
        ['Bonjour, pour quel film souhaitez-vous un billet ?', 'Pour le documentaire sur les habitantes de Lausanne, s’il vous plaît. Est-ce qu’il est sous-titré ?'],
        ['Oui. La séance de 18 h a des sous-titres en français.', 'Je prends cette séance. Est-ce que je peux bénéficier du tarif étudiant ?'],
      ],
    }],
  ],
  commune: [
    ['tcf-a1a2-po-img-inscription-creche', 'Se renseigner sur une inscription à la crèche'],
    ['tcf-a1a2-po-img-bibliotheque', 'Rendre et emprunter des livres à la bibliothèque'],
    ['delf-a2j-po-015', 'Décrire un sac aux objets trouvés'],
    ['tcf-a1a2-po-img-club', 'S’inscrire à un cours de judo pour débutants'],
  ],
  transports: [
    ['delf-a2j-po-014', 'Acheter un billet pour Zurich'], ['tcf-a1a2-po-img-gare', 'Demander un aller-retour au guichet'],
    ['tcf-a1a2-po-img-bus', 'Se renseigner sur le prochain bus'], ['tcf-a1a2-po-img-billet-bus-automate', 'Acheter un billet au distributeur'],
    ['delf-a2j-po-012', 'S’orienter dans le métro'], ['delf-a2j-po-015', 'Récupérer un objet perdu'],
    ['delf-a2j-po-016', 'Louer un vélo pour l’après-midi'], ['tcf-a1a2-po-img-accident', 'Expliquer un accident de vélo'],
  ],
  logement: [
    ['tcf-a1a2-po-img-laverie', 'Comprendre le fonctionnement de la laverie'],
    ['tcf-a1a2-po-img-fuite', 'Faire réparer une fuite sous l’évier'],
    ['tcf-a1a2-po-img-appareil-defectueux', 'Expliquer la panne d’un appareil au magasin'],
    ['tcf-a1a2-po-img-livraison-colis', 'Recevoir un colis devant chez soi'],
    ['tcf-a1a2-po-img-cles-oubliees', 'Demander de l’aide après avoir oublié ses clés'],
    ['tcf-a1a2-po-img-bruit-voisin', 'Demander calmement moins de bruit'],
    ['tcf-a1a2-po-img-panne-ascenseur', 'Monter des courses quand l’ascenseur est en panne'],
    ['tcf-a1a2-po-img-demenagement', 'Demander de l’aide pour porter un carton'],
    ['delf-a2r-po-008', 'Demander à un voisin de l’aide pour ses courses'],
    ['delf-a2j-po-020', 'Choisir une nouvelle décoration pour la chambre'],
  ],
  formation: [
    ['delf-a2r-po-019', 'Choisir un cours de langue'],
    ['tcf-a1a2-po-img-bibliotheque', 'Rendre et emprunter des livres'],
    ['tcf-a1a2-po-img-ecole', 'Expliquer son retard en classe'],
    ['delf-a2j-po-008', 'Choisir une activité après les cours'],
    ['delf-a2r-po-021', 'Demander à un collègue quelles tâches effectuer'],
    ['tcf-a1a2-po-img-inscription-cours-langue', 'Retirer une attestation au secrétariat', {
      task: 'demander votre attestation, vérifier la période de cours et décider comment recevoir le document',
      description: 'Au secrétariat d’une école, une personne et une employée parlent devant un dossier ouvert.',
      echanges: [
        ['Bonjour, quel document souhaitez-vous ?', 'Je voudrais mon attestation pour le cours du mardi, d’avril à juin. Est-ce que cette période est bien indiquée ?'],
        ['Oui, le document est prêt. Vous le voulez sur papier ?', 'Merci. Je préfère le recevoir par courriel pour l’envoyer avec mon dossier.'],
      ],
    }],
  ],
}

function oralReplies(exchanges: Scenario['echanges']): TcfReplique[] {
  return exchanges.flatMap(([question, reponse]) => [
    { locuteur: 'examinateur', texte: question }, { locuteur: 'eleve', texte: reponse },
  ])
}

function scenarioExercise(unit: SocieteUnite, scenario: Scenario, variant?: string): TcfPoImageInteraction {
  const suffix = variant ? `-${variant}` : ''
  return {
    id: `societe-${unit.id}-po${suffix}`, theme: unit.titre, competence: 'PO', type_exercice: 'image_interaction',
    niveau: societeTcfLevels[unit.niveau], consigne: 'Regardez les quatre images. Racontez l’histoire dans l’ordre.\n' + scenario.consigne,
    scene: scenario.titre, questions: [],
    support: {
      images: [1, 2, 3, 4].map(index => `/lib/images/societe/po/a1/${unit.id}${suffix}-${index}.webp`),
      questions: ['Où sont les personnes ?', 'Que font-elles sur la première image ?', 'Que se passe-t-il à la fin ?'],
      description_modele: scenario.description,
      lieu: scenario.lieu, vous_etes: scenario.eleve, je_suis: scenario.interlocuteur,
      vous_voulez: scenario.task, repliques: oralReplies(scenario.echanges),
    },
  }
}

function importedExercise(unit: SocieteUnite, [sourceId, title, adaptation]: Reference, original = false): TcfPoImageInteraction[] {
  const source = tcfExerciseById(sourceId)
  const id = `societe-${unit.id}-po${original ? '' : '-' + sourceId}`
  if (source?.type_exercice !== 'image_interaction' || source.niveau !== societeTcfLevels[unit.niveau] ||
    source.support.images.length !== (unit.niveau === 'A1' ? 4 : 1)) return []
  const instruction = unit.niveau === 'A1' ? 'Regardez les quatre images. Racontez l’histoire dans l’ordre, puis jouez la situation.'
    : 'Regardez l’image. Décrivez la situation, puis jouez-la à deux.'
  const support = adaptation ? {
    ...source.support, vous_voulez: adaptation.task, repliques: oralReplies(adaptation.echanges),
    description_modele: adaptation.description ?? source.support.description_modele,
  } : source.support
  return [{ ...source, id, scene: title, theme: unit.titre, consigne: instruction, support }]
}

const extraOral: Readonly<Partial<Record<string, typeof transportOral>>> = {
  histoire: histoireOral,
  commune: communeOral,
  transports: transportOral,
  logement: logementOral,
  formation: formationOral,
}
const extraA1: Readonly<Partial<Record<string, Readonly<Record<string, Scenario>>>>> = {
  voisins: voisinsSequences,
  cantons: cantonsSequences,
  paysages: paysagesSequences,
}

export function societeIllustratedOral(unit: SocieteUnite): TcfPoImageInteraction[] {
  const scenario = originalA1[unit.id]
  const primary = primaryReferences[unit.id]
  return [
    ...(scenario ? [scenarioExercise(unit, scenario)] : primary ? importedExercise(unit, primary, true) : []),
    ...(extraReferences[unit.id] ?? []).flatMap(reference => importedExercise(unit, reference)),
    ...Object.entries(extraA1[unit.id] ?? {}).map(([id, sequence]) => scenarioExercise(unit, sequence, id)),
    ...(extraOral[unit.id]?.(unit.titre) ?? []),
  ]
}
