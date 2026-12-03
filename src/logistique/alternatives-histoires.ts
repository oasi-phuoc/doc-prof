import type { LogistiqueAssessment, LogistiqueStory, LogistiqueStoryTemplate } from './evaluation'

type Alternative = {
  prompt: string
  answer: string
  calculation?: string
  options?: readonly string[]
  criteria: string
  bloom?: LogistiqueAssessment['bloom']
}

const alternatives: Record<LogistiqueStoryTemplate, (story: LogistiqueStory) => Record<string, Alternative>> = {
  reception: ({ expected, received, held, ordered }) => {
    const available = received - held
    const prepared = Math.min(available, ordered)
    const unmet = ordered - prepared
    const toRelease = Math.min(held, unmet)
    const shortage = unmet - toRelease
    const difference = expected - received
    return {
      '303': {
        prompt: `Le bon prévoit ${expected} unités et vous en comptez ${received}. Calculez « annoncé moins reçu ». Expliquez à quoi correspond le signe du résultat.`,
        calculation: `${expected} − ${received} = ${difference}`,
        answer: difference > 0 ? `Il manque ${difference} unités.` : difference < 0
          ? `La livraison dépasse le bon de ${-difference} unités.` : 'Il n’y a aucun écart.',
        criteria: 'Calcul avec la convention demandée, résultat signé et conclusion correcte (1 point chacun).',
      },
      '312': {
        prompt: `Vous recevez ${received} unités, dont ${held} sont isolées pour contrôle. Combien d’unités pouvez-vous remettre tout de suite à l’équipe et combien restent-elles en contrôle ?`,
        calculation: `${received} − ${held} = ${available} unités disponibles`,
        answer: `${available} unités sont disponibles et ${held} restent en contrôle.`,
        criteria: 'Quantité disponible calculée et quantité mise de côté indiquée (1 point chacune).',
      },
      '601': {
        prompt: `La commande demande ${ordered} unités. Vous en avez reçu ${received}, dont ${held} bloquées. Combien livrez-vous tout de suite ? Si la qualité peut libérer des unités, combien devez-vous en demander au maximum pour cette commande ? Combien d’unités manqueraient encore ?`,
        calculation: `Disponible : ${received} − ${held} = ${available}\nLivraison immédiate : ${prepared}\nAu plus ${toRelease} unités à libérer sur ${held}. Reliquat : ${ordered} − ${prepared} − ${toRelease} = ${shortage}.`,
        answer: `Vous pouvez livrer ${prepared} unités, demander la libération de ${toRelease} unités et il en manquera encore ${shortage}.`,
        criteria: 'Disponible, livraison immédiate, quantité à libérer et reliquat exacts (1 point chacun).',
      },
    }
  },
  inventaire: ({ expected, received, held, ordered }) => {
    const younger = received - held
    const olderPick = Math.min(held, ordered)
    const youngerPick = Math.min(younger, ordered - olderPick)
    const quantity = Math.min(received, ordered)
    return {
      '701': {
        prompt: `Le registre indique ${expected} unités et vous en comptez ${received}. Après vérification du comptage, la correction est autorisée. Quel mouvement saisissez-vous pour mettre le registre à jour ? Expliquez le sens du mouvement.`,
        calculation: `${received} − ${expected} = ${received - expected}`,
        answer: received === expected ? 'Le comptage confirme le registre. Aucun mouvement n’est nécessaire.'
          : `Le registre doit passer à ${received} unités. Enregistrez ${received > expected ? 'une augmentation' : 'une diminution'} de ${Math.abs(received - expected)} unités.`,
        criteria: 'Quantité de correction, sens du mouvement ou absence de mouvement, et nouveau total (1 point chacun).',
      },
      '406': {
        prompt: `Vous avez ${received} unités dans deux lots. Le lot ancien en contient ${held}. La commande en demande ${ordered}. Vous prélevez selon FIFO. Calculez combien d’unités restent dans chaque lot après ce prélèvement.`,
        calculation: `Lot ancien : ${held} − ${olderPick} = ${held - olderPick}\nLot récent : ${younger} − ${youngerPick} = ${younger - youngerPick}`,
        answer: `Il reste ${held - olderPick} unités dans le lot ancien et ${younger - youngerPick} dans le lot récent.`,
        criteria: 'Priorité au lot ancien, prélèvements limités aux stocks, puis solde exact par lot (1 point chacun).',
      },
      '601': {
        prompt: `La commande porte sur ${ordered} unités et le stock réel est de ${received}. Remplissez le bilan du prélèvement. Précisez si la commande est complète et indiquez le reliquat et le stock restant.`,
        calculation: `Le prélèvement est limité à ${quantity} unités. Reliquat : ${ordered} − ${quantity} = ${ordered - quantity}. Stock : ${received} − ${quantity} = ${received - quantity}.`,
        answer: `Commande ${ordered === quantity ? 'complète' : 'incomplète'}. Reliquat de ${ordered - quantity} unités et stock restant de ${received - quantity} unités.`,
        criteria: 'Statut de la commande, reliquat et stock restant exacts (1 point chacun).',
      },
    }
  },
  expedition: ({ expected, received, held, ordered }) => {
    const usable = received - held
    const required = Math.ceil(expected / ordered)
    const boxes = Math.min(usable, required)
    const packed = Math.min(expected, boxes * ordered)
    const balance = expected - packed
    const later = Math.ceil(balance / ordered)
    const bands = 2 * boxes
    return {
      '602': {
        prompt: `Vous devez conditionner ${expected} pièces, à raison de ${ordered} au maximum par carton. Sur ${received} cartons, ${held} sont à écarter. Déterminez la capacité des cartons utilisables, les pièces que vous pouvez emballer et le reliquat.`,
        calculation: `Cartons utilisables : ${received} − ${held} = ${usable}. Capacité : ${usable} × ${ordered} = ${usable * ordered}.\nQuantité emballée : ${packed}. Reliquat : ${expected} − ${packed} = ${balance}.`,
        answer: `Les cartons utilisables offrent ${usable * ordered} places. Vous emballez ${packed} pièces et il en reste ${balance}.`,
        criteria: 'Cartons utilisables, capacité, quantité emballée et reliquat exacts (1 point chacun).',
      },
      '603': {
        prompt: `Préparez le cerclage de ${boxes} cartons, avec deux bandes par carton. Six bandes sont déjà à disposition. Calculez le besoin total et le nombre de bandes supplémentaires à demander.`,
        calculation: `${boxes} × 2 = ${bands} bandes. Il faut en demander ${Math.max(0, bands - 6)} de plus.`,
        answer: `Il faut ${bands} bandes au total et ${Math.max(0, bands - 6)} bandes supplémentaires.`,
        criteria: 'Calcul à partir des cartons préparés, total et complément sans quantité négative (1 point chacun).',
      },
      '605': {
        prompt: `Après le premier envoi, ${balance} pièces restent à expédier. Chaque carton peut en contenir ${ordered} et coûte 7 CHF à affranchir. Calculez le nombre de cartons supplémentaires et l’affranchissement à prévoir, en expliquant l’arrondi.`,
        calculation: `${balance} ÷ ${ordered} donne ${later} cartons en arrondissant au supérieur. ${later} × 7 CHF = ${later * 7} CHF.`,
        answer: `Le reliquat nécessite ${later} cartons et ${later * 7} CHF d’affranchissement.`,
        criteria: 'Arrondi justifié, nombre de cartons et affranchissement du reliquat exacts (1 point chacun).',
      },
    }
  },
  pesage: ({ expected, received, held, ordered }) => {
    const net = received - held
    const quantity = net / expected
    const locations = Math.ceil(quantity / ordered)
    const left = locations * ordered - quantity
    const answer = 'Réutiliser la palette intacte et déposer le carton propre dans la collecte prévue.'
    return {
      '308': {
        prompt: `Un collègue a divisé la masse brute de ${received} kg par ${expected} kg par pièce. Corrigez sa méthode avec la tare de ${held} kg. Donnez la masse nette puis le nombre de pièces.`,
        calculation: `Il faut d’abord déduire l’emballage. ${received} − ${held} = ${net} kg, puis ${net} ÷ ${expected} = ${quantity} pièces.`,
        answer: `Masse nette de ${net} kg et ${quantity} pièces.`,
        criteria: 'Correction de la méthode avec la masse nette (2 points) et dénombrement exact (2 points).',
        bloom: 'analyser',
      },
      '106': {
        prompt: 'Quelle consigne donnez-vous pour utiliser la palette intacte à nouveau et orienter le carton propre vers la collecte prévue ?',
        options: [answer, 'Déposer la palette et le carton dans la collecte du carton.', 'Écarter la palette et garder le carton avec les déchets mélangés.'],
        answer, criteria: 'Les deux matériaux sont orientés vers la filière adaptée (1 point).',
      },
      '403': {
        prompt: `Vous rangez ${quantity} pièces dans des emplacements de ${ordered} places. Réservez le moins d’emplacements possible. Combien en occupez-vous et combien de places restent libres dans ceux-ci ?`,
        calculation: `${quantity} ÷ ${ordered} donne ${locations} emplacements en arrondissant au supérieur. Places libres : ${locations} × ${ordered} − ${quantity} = ${left}.`,
        answer: `Vous occupez ${locations} emplacements et gardez ${left} places libres dans ces emplacements.`,
        criteria: 'Nombre minimal d’emplacements et places libres exacts (1 point chacun).',
      },
    }
  },
  retours: ({ expected, received, held, ordered }) => {
    const available = received - held
    const answer = 'Séparer la pièce du stock utilisable, l’identifier et noter le dommage visible.'
    return {
      '209': {
        prompt: `Vous reprenez cette note avant de l’envoyer au client : « Votre demande est enregistrée. » Complétez-la avec la référence R-217, les ${expected} unités annoncées et ce que le dépôt fera à la réception.`,
        answer: `Nous avons enregistré le dossier R-217 pour ${expected} unités. Nous contrôlerons l’état et la quantité à la réception de votre retour.`,
        criteria: 'Référence, quantité et annonce du contrôle à réception (1 point chacun).',
      },
      '307': {
        prompt: 'Une pièce présente un dommage visible. Quelle instruction permet de garder la trace du défaut sans que la pièce soit prélevée pour une autre commande ?',
        options: ['Ranger la pièce avec les articles conformes et noter seulement la quantité.', answer,
          'Ouvrir un dossier et remettre la pièce en rayon en attendant la décision.'],
        answer, criteria: 'Isolement de la pièce et observation documentée (1 point).',
      },
      '312': {
        prompt: `Votre stock disponible était de ${ordered} unités. Le retour de ${received} unités comprend ${held} pièces bloquées. Ce sont les seules pièces bloquées du dépôt. Calculez le nouveau stock disponible et le nouveau stock physique, pièces bloquées comprises.`,
        calculation: `Disponible : ${ordered} + (${received} − ${held}) = ${ordered + available}. Physique : ${ordered} + ${received} = ${ordered + received}.`,
        answer: `Le stock disponible est de ${ordered + available} unités. Le stock physique est de ${ordered + received} unités.`,
        criteria: 'Exclusion des pièces bloquées du disponible et prise en compte dans le stock physique (2 points par valeur et démarche).',
      },
    }
  },
  approvisionnement: ({ expected, received, held, ordered }) => {
    const available = received - held
    const gap = expected - available
    const cartons = Math.ceil(gap / ordered)
    const orderedUnits = cartons * ordered
    const stock = available + orderedUnits
    const selection = 'Mettre les cartons de côté et signaler le code article différent.'
    return {
      '311': {
        prompt: `Un collègue utilise tout le stock physique de ${received} unités dans son calcul, dont ${held} sont bloquées. Corrigez son évaluation du stock disponible puis calculez le manque par rapport à la cible de ${expected}.`,
        calculation: `${received} − ${held} = ${available} disponibles\n${expected} − ${available} = ${gap} à commander`,
        answer: `Le disponible est de ${available} unités. Le besoin est de ${gap} unités.`,
        criteria: 'Déduire les unités bloquées du disponible, puis calculer le besoin (1 point chaque résultat).', bloom: 'analyser',
      },
      '302': {
        prompt: `Il manque ${gap} unités. Vous commandez des cartons de ${ordered} unités. Calculez le nombre de cartons à acheter, le nouveau stock disponible après une réception conforme et le dépassement éventuel de la cible de ${expected} unités.`,
        calculation: `${gap} ÷ ${ordered} → ${cartons} cartons\n${available} + ${orderedUnits} = ${stock}\n${stock} − ${expected} = ${stock - expected}`,
        answer: `Commandez ${cartons} carton(s). Le nouveau disponible sera de ${stock} unités, soit ${stock - expected} unité(s) en plus de la cible.`,
        criteria: 'Quantité par cartons complets, nouveau disponible et dépassement exacts (1 point chacun).',
      },
      '304': {
        prompt: `Vous recevez bien les ${cartons} carton(s) commandés. Le marquage indique ET-21 alors que la commande porte sur ET-12. Que faites-vous ?`,
        options: [selection, 'Valider la livraison puisque le nombre de cartons est exact.', 'Remplacer les étiquettes par des ET-12 et ranger la livraison.'],
        answer: selection, criteria: 'Ne pas valider la livraison et signaler l’écart d’identification (1 point).', bloom: 'appliquer',
      },
    }
  },
  'depot-postal': ({ expected, received, held, ordered }) => {
    const available = received - held
    const prepared = Math.min(expected, available)
    const cartons = Math.ceil(prepared / ordered)
    return {
      '611': {
        prompt: `Sur les ${received} unités comptées, ${held} restent en contrôle. Expliquez pourquoi vous n’intégrez pas ces unités à la préparation. Calculez le stock utilisable et la quantité à indiquer sur le bon de préparation pour une commande de ${expected} unités.`,
        calculation: `${received} − ${held} = ${available} utilisables\nmin(${expected}, ${available}) = ${prepared} à préparer`,
        answer: `Les unités en contrôle ne sont pas libérées. Le stock utilisable est de ${available} unités et le bon doit indiquer ${prepared} unités.`,
        criteria: 'Justification de l’exclusion, stock utilisable et quantité à préparer (1 point chacun).', bloom: 'analyser',
      },
      '615': {
        prompt: `Vous avez préparé ${prepared} unités et vous avez placé au plus ${ordered} unités dans chacun des ${cartons} colis. Numérotez les colis à reporter sur le bordereau et calculez le nombre de places encore libres dans le dernier.`,
        calculation: `${cartons} × ${ordered} − ${prepared} = ${cartons * ordered - prepared} places libres`,
        answer: `Numérotez les colis de 1 à ${cartons} sur le bordereau. Il reste ${cartons * ordered - prepared} place(s) libre(s) dans le dernier.`,
        criteria: 'Numérotation complète (1 point), calcul (1 point) et places restantes (1 point).',
      },
      '614': {
        prompt: `Au point A, vous déposez les ${cartons} colis et recevez un justificatif. Indiquez deux contrôles à faire avant de classer cette preuve avec votre bordereau.`,
        answer: `Contrôlez que le justificatif couvre les ${cartons} colis. Vérifiez que leurs références correspondent à celles du bordereau.`,
        criteria: 'Vérification de la quantité ou de l’ensemble des colis et rapprochement des références (1 point chacun).', bloom: 'appliquer',
      },
    }
  },
}

export function logistiqueStoryAlternatives(story: LogistiqueStory): Readonly<Partial<Record<string, Alternative>>> {
  return alternatives[story.template ?? 'reception'](story)
}
