import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion } from '../tables'
import { formatsBanqueHistorique, questionEvaluee, type Verification } from './ancienne-banque-formats'
import { formatsEvalues } from './ancienne-banque-formats-evalues'

const { question } = formatsBanqueHistorique('v111')
const { notions } = formatsEvalues('v111')
const emballage = '/assets/logistique/600/602/commun'
const schema = (code: string, nom: string) =>
  `/assets/logistique/${code[0]}00/${code}/commun/log-${code}-${nom}-schema-v111.webp`
const album = `${emballage}/log-602-cadre-marquage-schema-v111.webp`
const empilageNombre = schema('602', 'marquage-empilage-nombre')
const empilageAlt = 'Trois colis superposés. Le colis du haut est barré. Le nombre 7 figure dans celui du milieu.'
const empilageReponse = 'Sept colis identiques sont autorisés au-dessus du colis de base. Cela fait huit colis au total.'

type Dessin = {
  normal: string
  falc: string
  answer: string
  correctionSrc: string
  critere: string
}

function dessiner(dessin: Dessin): LogistiqueDocumentQuestion {
  const { normal, falc, answer, correctionSrc } = dessin
  return {
    prompt: normal, wording: { normal, falc }, answer,
    figure: { src: album, correctionSrc, alt: 'Cadre pour dessiner le marquage.', caption: '' },
  }
}

function ficheMarquages(ref: number, titre: string, situation: string, ...dessins: Dessin[]) {
  const normal = `${situation} Dessinez les marquages demandés.`
  const falc = `${titre}. Dessinez le signe demandé dans chaque cadre.`
  return questionEvaluee(question(ref, '602', normal, falc,
    dessins.map(({ answer }) => answer).join('\n'), {
      table: {
        presentation: 'lire-document',
        title: titre,
        headers: ['Au quai', 'Situation'],
        rows: [['Préparation de l’expédition', situation]],
        questions: dessins.map(dessiner),
      },
    }), 'appliquer', ...dessins.map(({ critere }, index) => [1, `le signe ${index + 1}, avec ${critere}`] as const))
}

function identifier(ref: number, module: string, fichier: string, alt: string, normal: string, falc: string,
  answer: string, nomAttendu: string, fonction: string) {
  return questionEvaluee(question(ref, module, normal, falc, answer, {
    photoTask: {
      presentation: 'identifier-photo', lines: 2,
      image: { src: schema(module, fichier), caption: '', alt, width: 140, placement: 'droite', visibility: 'both' },
    },
  }), 'comprendre', [1, nomAttendu], [1, fonction])
}

export const historiqueV111 = [
  identifier(119, '307', 'boitier-basculement',
    'Petit boîtier transparent fixé debout sur une caisse. Une bille bleue est visible dans le témoin supérieur.',
    'Identifiez le boîtier à bille fixé à la caisse. Quel changement de position peut-il signaler ?',
    'Sur la caisse, il y a un boîtier avec une bille. Comment s’appelle-t-il ? À quoi sert-il pendant le transport ?',
    'Un indicateur de basculement. La bille change de position et peut rester dans le témoin quand le seuil d’inclinaison prévu a été dépassé. L’indication sert à déclencher un contrôle de l’envoi.',
    'le nom de l’indicateur de basculement', 'le signal d’une inclinaison au-delà du seuil'),
  identifier(124, '304', 'verrou-numero',
    'Un petit dispositif à tige avec un numéro relie les pièces du verrou des portes d’un conteneur.',
    'Identifiez le dispositif numéroté sur la fermeture et expliquez son rôle à la réception.',
    'Regardez le petit dispositif numéroté fixé sur la porte du conteneur. Comment s’appelle-t-il ? À quoi sert-il ?',
    'Un scellé numéroté. Son état et son numéro aident à vérifier si la fermeture a été ouverte ou modifiée depuis la pose. Rapprocher le numéro du document et signaler un écart selon la procédure.',
    'le nom du scellé', 'le contrôle de l’intégrité de la fermeture et du numéro'),
  notions('616').lister(819, 'D’après le rapport de gestion 2009 de La Poste, dans quelles deux villes le vidéocodage et le traitement des retours complétaient-ils le réseau des centres courrier ?',
    'Le rapport 2009 de La Poste nomme deux villes où l’on traitait les retours et où l’on saisissait des adresses que les machines n’arrivaient pas à lire. Quelles villes ?',
    ['Coire', 'Sion'], { note: '0,5 point par ville exacte. Accepter Coire ou Chur pour la ville grisonne.' }),
  ficheMarquages(975, 'Protéger cinq colis', 'Cinq colis demandent des protections différentes.', {
    normal: 'Dessinez le marquage « garder au sec » pour le premier colis.',
    falc: 'Premier colis. Dessinez le signe qui dit de protéger le colis de la pluie.',
    answer: 'Le parapluie et les gouttes rappellent de garder le colis au sec.',
    correctionSrc: `${emballage}/log-602-rail-pluie-schema-v091.webp`,
    critere: 'le parapluie reconnaissable pour la protection contre la pluie',
  }, {
    normal: 'Dessinez le marquage indiquant le haut du deuxième colis, qui doit rester debout.',
    falc: 'Deuxième colis. Il doit rester debout. Dessinez le signe qui indique quel côté doit rester en haut.',
    answer: 'Deux flèches verticales pointent vers le haut. Elles indiquent le sens à respecter pour garder le colis debout.',
    correctionSrc: `${emballage}/log-602-marque-sens-photo-v080.webp`,
    critere: 'les deux flèches verticales orientées vers le haut',
  }, {
    normal: 'Dessinez le marquage « fragile » pour le troisième colis.',
    falc: 'Troisième colis. Dessinez le signe qui dit que le contenu est fragile.',
    answer: 'Le verre à pied indique que le contenu est fragile et doit être manipulé avec précaution.',
    correctionSrc: `${emballage}/log-602-rail-fragile-schema-v091.webp`,
    critere: 'le verre à pied reconnaissable',
  }, {
    normal: 'Dessinez un marquage d’atelier indiquant qu’il ne faut pas ouvrir le quatrième colis avec un outil pointu.',
    falc: 'Quatrième colis. Dessinez un signe qui dit de ne pas ouvrir le carton avec une lame.',
    answer: 'La lame barrée au-dessus du colis indique de l’ouvrir sans outil coupant qui pourrait abîmer le contenu.',
    correctionSrc: schema('602', 'marquage-outil-coupant-interdit'),
    critere: 'un outil coupant reconnaissable et un signe d’interdiction',
  }, {
    normal: 'Dessinez le marquage « protéger de la lumière du soleil » pour le cinquième colis.',
    falc: 'Cinquième colis. Dessinez le signe qui dit de laisser le colis à l’ombre.',
    answer: 'Un soleil et un colis abrité indiquent une protection contre le soleil direct.',
    correctionSrc: `${emballage}/log-602-rail-soleil-schema-v091.webp`,
    critere: 'le soleil et le colis protégé par un abri',
  }),
  ficheMarquages(981, 'Repères sur trois caisses', 'Le quai prépare des caisses à empiler ou à déplacer.', {
    normal: 'Dessinez la limite d’empilage qui autorise huit colis identiques dans la pile, colis du bas compris.',
    falc: 'Il peut y avoir huit colis en tout dans la pile. Dessinez le signe. Comptez combien de colis on peut poser sur le premier.',
    answer: empilageReponse,
    correctionSrc: empilageNombre,
    critere: 'le marquage d’empilage par nombre avec 7 pour les colis au-dessus du premier',
  }, {
    normal: 'Dessinez le marquage indiquant une charge d’empilage maximale de 500 kg.',
    falc: 'On peut poser au maximum 500 kg sur cette caisse. Dessinez le signe avec la limite en kilogrammes.',
    answer: 'La flèche désigne la charge verticale et la valeur 500 kg max indique la masse maximale superposée.',
    correctionSrc: schema('602', 'marquage-empilage-masse'),
    critere: 'la charge dirigée vers le colis et la limite 500 kg max',
  }, {
    normal: 'Dessinez le pictogramme qui localise le centre de gravité.',
    falc: 'Dessinez le signe qui montre où se trouve le centre de gravité de la caisse.',
    answer: 'Le cercle avec un axe vertical et un axe horizontal repère le centre de gravité.',
    correctionSrc: schema('602', 'marquage-centre-gravite'),
    critere: 'le cercle et les deux axes qui se croisent au centre',
  }),
  ficheMarquages(984, 'Repères de manutention des caisses', 'Les moyens de prise et leurs emplacements varient selon la caisse.', {
    normal: 'Dessinez le marquage qui indique où la prise par pince est prévue.',
    falc: 'Dessinez le signe qui montre où utiliser les pinces pour tenir la caisse.',
    answer: 'Des flèches opposées dirigées vers l’intérieur indiquent la prise par pinces selon les côtés prévus.',
    correctionSrc: schema('602', 'marquage-pinces-autorisees'),
    critere: 'les deux indications de pince dirigées vers la caisse',
  }, {
    normal: 'Dessinez le marquage indiquant où placer les élingues de levage.',
    falc: 'Dessinez le signe qui montre à quel endroit placer les élingues pour soulever la caisse.',
    answer: 'Le motif de maillons ou de boucles représente les positions des élingues de levage indiquées sur le colis.',
    correctionSrc: schema('602', 'marquage-elingues'),
    critere: 'les maillons ou boucles d’élingue reconnaissables',
  }, {
    normal: 'Dessinez le marquage qui interdit l’utilisation d’un diable sur la face indiquée.',
    falc: 'Dessinez le signe qui dit de ne pas placer le diable de ce côté de la caisse.',
    answer: 'Le diable barré interdit de le placer sur le côté indiqué.',
    correctionSrc: schema('602', 'marquage-diable-interdit'),
    critere: 'le diable reconnaissable et la marque d’interdiction',
  }, {
    normal: 'Dessinez le marquage qui interdit la prise par pince aux endroits indiqués.',
    falc: 'Dessinez le signe qui dit de ne pas tenir la caisse avec les pinces à cet endroit.',
    answer: 'Le symbole de prise par pinces est barré. Les pinces ne doivent pas saisir la caisse à l’emplacement indiqué.',
    correctionSrc: schema('602', 'marquage-pinces-interdites'),
    critere: 'la prise par pinces et la marque d’interdiction',
  }),
  notions('605').choisir(1140, 'Pour quelle activité utilisait-on les envois Photopost lorsque les clients envoyaient leurs pellicules par courrier ?',
    'Les clients envoyaient une pellicule à faire développer. Quel type d’entreprise utilisait ces envois Photopost ?',
    'Les laboratoires de photographie.', ['Les bureaux d’architecture.', 'Les bibliothèques scolaires.']),
  questionEvaluee(question(2486, '504',
    'Complétez le parcours d’un signal Kanban entre le poste de montage et le stock.',
    'Le montage utilise le dernier lot disponible. Complétez les étapes qui indiquent au stock quand et quoi réapprovisionner.',
    'La consommation déclenche le signal. La carte indique la pièce et la quantité. Le poste amont réapprovisionne le poste aval et remet le moyen de signal dans le circuit.',
    { table: {
      presentation: 'processus-a-completer',
      headers: ['Étape', 'Action'],
      rows: [
        ['Consommer au poste aval', 'Le poste de montage utilise les pièces disponibles.'],
        ['Déclencher le signal', { answer: 'Au seuil prévu, transmettre la carte ou le signal numérique au stock.' }],
        ['Identifier la demande', { answer: 'Lire la référence de la pièce et la quantité à remettre.' }],
        ['Approvisionner le poste', { answer: 'Livrer la quantité demandée et remettre le signal dans le circuit prévu.' }],
      ],
    } }, ['CFC']), 'appliquer', [3, 'trois actions cohérentes, 1 point par étape']),
  notions('506', ['CFC']).expliquer(2600, 'Complétez l’idée « En qualité, on veut que le … revienne, plutôt que le … » et expliquez-la.',
    'Une entreprise veut éviter les retours de marchandises à cause d’un défaut. Complétez « Le … revient et le … reste chez l’acheteur. » Puis expliquez.',
    'Le client revient, le produit reste chez lui. Un client satisfait peut acheter à nouveau. Un produit qui répond aux exigences évite un retour lié à un défaut.',
    'le client revient et le produit n’est pas retourné pour défaut', 'le lien avec la satisfaction ou la conformité du produit'),
]

const empilageConsignes: Readonly<Partial<Record<string, readonly [string, string, string]>>> = {
  'log-602-verification-pdf-0356-v080': [
    'Lisez le nombre inscrit sur le marquage. Combien de colis identiques pouvez-vous placer au-dessus du colis repéré ?',
    'Regardez le chiffre. Combien de colis pouvez-vous poser sur le colis du bas ?',
    'sept colis au-dessus du colis du bas',
  ],
  'log-602-verification-pdf-0400-v080': [
    'Calculez le nombre total de colis autorisé dans la pile à partir de ce marquage.',
    'Avec ce signe, combien de colis pouvez-vous avoir en tout, en comptant celui du bas ?',
    'huit colis au total, colis du bas compris',
  ],
}

export function corrigerEmpilagesHistoriques(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit): LogistiqueUnit => {
    const consigne = empilageConsignes[unit.id]
    if (unit.kind !== 'verification' || !unit.photoTask || !consigne) return unit
    const [normal, falc, critere] = consigne
    const questionCorrigee: Verification = {
      ...unit, prompt: normal, wording: { normal, falc }, answer: empilageReponse,
      photoTask: { ...unit.photoTask, image: { ...unit.photoTask.image, src: empilageNombre, alt: empilageAlt } },
    }
    return questionEvaluee(questionCorrigee, 'comprendre', [1, critere])
  })
}
