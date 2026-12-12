import { fmt } from './column-arith'
import { moving, optimalTrips } from './mental-practice'
import { shuffle, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'
import { control, numericQuestionModel } from './libre-question-values'

export const COMPLEX_PROBLEMS = 'problemes-complexes'
const MOVING = 'demenagement'
const objects = '/lib/images/maths/collections/problemes-illustres/objets/'
const car = '/lib/images/maths/parcours/voiture.webp'

export type ComplexProblem = {
  title: string
  image: string
  cards: { label: string; lines: string[] }[]
  question: string
  crateLabels?: boolean
  values?: number[]
}

type ComplexField = { label: string; min: number; max: number; step?: number }
type ComplexScenario = {
  id: string
  title: string
  values: number[]
  fields: ComplexField[]
  build: (values: number[]) => MathItem | string
}

const count = (label: string, min = 1): ComplexField => ({ label, min, max: 9999 })
const clock = (label: string): ComplexField => ({ label: label + ' (minutes depuis minuit)', min: 0, max: 1439 })
const money = (label: string): ComplexField => ({ label: label + ' (CHF)', min: 0, max: 9999, step: 0.05 })

function scenario(title: string, values: number[], fields: (ComplexField | string)[],
  build: ComplexScenario['build']): ComplexScenario {
  const id = 'complexe-' + title.toLocaleLowerCase('fr-CH').normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/gu, '-')
  return { id, title, values, fields: fields.map(field => typeof field === 'string' ? count(field) : field), build }
}

function problem(title: string, asset: string, prompt: string, cards: ComplexProblem['cards'],
  question: string, work: string[], response: string): MathItem {
  return {
    layout: 'text', prompt, answer: response, responseAnswer: response, calcAnswer: work.join('\n'),
    complexProblem: { title, image: asset.startsWith('/') ? asset : objects + asset + '.webp', cards, question },
  }
}

const card = (label: string, ...lines: string[]) => ({ label, lines })
const cents = (n: number) => Math.round(n * 100) / 100
const chf = (n: number) => fmt(cents(n)) + ' CHF'
const kg = (n: number) => fmt(n) + ' kg'
const equation = (terms: (number | string)[], result: number, unit = '') =>
  terms.map(term => typeof term === 'number' ? fmt(term) : term).join(' ') + ' = ' + fmt(result) + (unit ? ' ' + unit : '')
const time = (minutes: number) => Math.floor(minutes / 60) + ' h ' + String(minutes % 60).padStart(2, '0')

const suppliers = [
  ['Des planches pour les nichoirs', 'nichoir', 'Halyna construit des nichoirs. Elle doit acheter assez de planches. Les planches restantes ne seront pas utilisées.', 'planches', 46, 8, 19, 6, 12, 19, 18],
  ['Des bocaux pour la conserverie', 'bocal', 'La conserverie prépare des cadeaux. Tous les bocaux doivent venir du même fournisseur.', 'bocaux', 77, 12, 21, 10, 16, 12, 18],
  ['Des vis pour les établis', 'vis', 'Yanis doit équiper les établis avant les travaux. Il passe une seule commande pour toutes les vis.', 'vis', 163, 25, 14, 10, 20, 13, 6],
  ['Des assiettes pour la fête', 'assiette', 'Pour la fête du quartier, Meryem veut une assiette par personne. Elle choisit un seul fournisseur.', 'assiettes', 92, 15, 20, 4, 25, 24, 24],
  ['Des cônes pour la piste', 'cone', 'Rita commande des cônes pour baliser un circuit. Les fournisseurs vendent leurs lots entiers.', 'cônes', 35, 6, 16, 10, 9, 21, 4],
] as const

const suppliersBank = suppliers.map(([title, asset, intro, unit, need, a, priceA, feeA, b, priceB, feeB]) =>
  scenario(title, [need, a, priceA, feeA, b, priceB, feeB],
    ['Quantité nécessaire', 'Taille du lot A', money('Prix du lot A'), money('Livraison A'), 'Taille du lot B', money('Prix du lot B'), money('Livraison B')], ([need, a, priceA, feeA, b, priceB, feeB]) => {
      const lotsA = Math.ceil(need / a)
      const lotsB = Math.ceil(need / b)
      const costA = cents(lotsA * priceA + feeA)
      const costB = cents(lotsB * priceB + feeB)
      const useA = costA < costB
      return problem(title, asset, intro, [
        card('Besoin', fmt(need) + ' ' + unit),
        card('Fournisseur A', a + ' par lot', chf(priceA) + ' le lot', 'Livraison ' + chf(feeA)),
        card('Fournisseur B', b + ' par lot', chf(priceB) + ' le lot', 'Livraison ' + chf(feeB)),
      ], 'Chez quel fournisseur faut-il acheter pour payer le moins possible, livraison comprise ? Combien de lots faut-il commander ?',
      ['A · ' + lotsA + ' lots, soit ' + lotsA * a + ' ' + unit, equation([lotsA, '×', priceA, '+', feeA], costA, 'CHF'),
        'B · ' + lotsB + ' lots, soit ' + lotsB * b + ' ' + unit, equation([lotsB, '×', priceB, '+', feeB], costB, 'CHF')],
      costA === costB ? 'Les deux fournisseurs coûtent ' + chf(costA) + '. Il faut ' + lotsA + ' lots chez A ou ' + lotsB + ' lots chez B.'
        : 'Il faut commander ' + (useA ? lotsA : lotsB) + ' lots chez ' + (useA ? 'A' : 'B') + ' pour ' + chf(Math.min(costA, costB)) + '.')
    }))

const reserves = [
  ['Les lampes du refuge', 'lanterne', 'Le refuge prépare des lampes pour les groupes qui participent à la sortie. Le matériel défectueux est écarté, puis des lampes sont réservées aux guides.', 'lampes', 8, 9, 7, 5, 18],
  ['Les couvertures après le tri', 'couverture', 'Le centre trie les couvertures avant d’équiper les chambres. Chaque chambre doit recevoir le même nombre de couvertures.', 'couvertures', 7, 12, 9, 8, 11],
  ['Des gants pour les équipes', 'gant', 'À l’atelier, on compte les paires de gants intactes. Après avoir mis de côté le stock de secours, on équipe les équipes à parts égales.', 'paires', 11, 8, 6, 12, 9],
  ['Les cahiers d’une collecte', 'carnet-croquis', 'Elena trie le matériel donné. Les cahiers abîmés partent au recyclage et une partie est réservée à la bibliothèque.', 'cahiers', 12, 8, 14, 13, 7],
  ['Les bocaux pour les paniers solidaires', 'bocal', 'Louise remplit des paniers identiques. Elle retire les bocaux fêlés et réserve une partie des bocaux intacts pour la cuisine.', 'bocaux', 9, 12, 11, 16, 8],
] as const

const reservesBank = reserves.map(([title, asset, intro, unit, boxes, per, damaged, reserve, groups]) =>
  scenario(title, [boxes, per, damaged, reserve, groups],
    ['Nombre de cartons', 'Quantité par carton', count('Quantité écartée', 0), count('Quantité réservée', 0), 'Nombre de parts'], ([boxes, per, damaged, reserve, groups]) => {
      if (damaged + reserve > boxes * per) return 'Les quantités retirées dépassent le contenu de la livraison.'
      const initial = boxes * per
      const available = initial - damaged - reserve
      const share = Math.floor(available / groups)
      const remainder = available % groups
      return problem(title, asset, intro, [
        card('Livraison', boxes + ' cartons', per + ' ' + unit + ' par carton'),
        card('Tri', damaged + ' à écarter', reserve + ' à réserver'),
        card('Répartition', groups + ' parts égales'),
      ], 'Quelle est la plus grande quantité possible par part ? Combien en restera-t-il après la distribution ?',
      [equation([boxes, '×', per], initial, unit), equation([initial, '−', damaged, '−', reserve], available, unit),
        available + ' ÷ ' + groups + ' = ' + share + ', reste ' + remainder],
      'Chaque part contient ' + share + ' ' + unit + '. Il en reste ' + remainder + '.')
    }))

const journeys = [
  ['La correspondance pour le musée', 'La classe rejoint le musée depuis son école. Le musée n’accepte plus de groupes après l’heure indiquée. Le changement de véhicule prend le temps affiché.', 8 * 60 + 4, 19, 8 * 60 + 33, 21, 8 * 60 + 8, 23, 9, 8 * 60 + 37, 19, 9 * 60],
  ['Le début du tournoi', 'Aïcha doit se présenter avant ou à l’heure du début du tournoi. Elle compare deux itinéraires avec une correspondance.', 12 * 60 + 2, 24, 12 * 60 + 32, 21, 12 * 60 + 6, 18, 7, 12 * 60 + 34, 26, 13 * 60],
  ['Les musiciens au théâtre', 'Deux ensembles rejoignent le théâtre depuis le même arrêt. Ils doivent vérifier qu’ils ont le temps de changer de véhicule avec leurs instruments.', 16 * 60 + 5, 22, 16 * 60 + 40, 27, 16 * 60 + 12, 15, 8, 16 * 60 + 37, 14, 17 * 60 + 10],
  ['Une visite chez le vétérinaire', 'Firdevs prend les transports publics avec son chat. Elle doit arriver au plus tard à l’heure du rendez-vous.', 9 * 60 + 7, 18, 9 * 60 + 29, 22, 9 * 60 + 10, 14, 6, 9 * 60 + 32, 17, 9 * 60 + 51],
  ['Le dernier car de la journée', 'Nour doit rejoindre la gare avant la fermeture du guichet. Elle regarde les deux correspondances disponibles.', 18 * 60 + 1, 33, 18 * 60 + 44, 28, 18 * 60 + 8, 21, 11, 18 * 60 + 41, 24, 19 * 60 + 3],
] as const

const journeysBank = journeys.map(([title, intro, startA, lengthA, nextA, endA, startB, lengthB, transfer, nextB, endB, deadline]) =>
  scenario(title, [startA, lengthA, nextA, endA, startB, lengthB, transfer, nextB, endB, deadline],
    [clock('Départ A'), 'Durée du premier trajet A (min)', clock('Correspondance A'), 'Durée du second trajet A (min)', clock('Départ B'), 'Durée du premier trajet B (min)', 'Durée du changement (min)', clock('Correspondance B'), 'Durée du second trajet B (min)', clock('Heure limite')], ([startA, lengthA, nextA, endA, startB, lengthB, transfer, nextB, endB, deadline]) => {
      if (nextA < startA || nextB < startB || nextA + endA >= 1440 || nextB + endB >= 1440) {
        return 'Placez les départs, les correspondances et les arrivées dans l’ordre, le même jour.'
      }
      const readyA = startA + lengthA + transfer
      const readyB = startB + lengthB + transfer
      const arrivalA = nextA + endA
      const arrivalB = nextB + endB
      const usableA = readyA <= nextA
      const usableB = readyB <= nextB
      const earliest = usableA && (!usableB || arrivalA <= arrivalB) ? 'A' : 'B'
      const arrival = earliest === 'A' ? arrivalA : arrivalB
      const answer = usableA || usableB
        ? 'L’itinéraire ' + earliest + ' arrive le premier, à ' + time(arrival) + '. ' +
          (arrival <= deadline ? 'Cette arrivée est à temps.' : 'Cette arrivée dépasse l’heure limite.')
        : 'Les deux correspondances sont manquées.'
      return problem(title, car, intro, [
        card('Itinéraire A', 'Départ ' + time(startA) + ' · ' + lengthA + ' min', 'Correspondance ' + time(nextA) + ' · ' + endA + ' min'),
        card('Itinéraire B', 'Départ ' + time(startB) + ' · ' + lengthB + ' min', 'Correspondance ' + time(nextB) + ' · ' + endB + ' min'),
        card('Contraintes', 'Pour changer ' + transfer + ' min', 'Arrivée au plus tard à ' + time(deadline)),
      ], 'Quel itinéraire permet d’arriver le plus tôt sans rater la correspondance ? Arrive-t-on à temps ?',
      ['A · Prêt à ' + time(readyA) + (readyA > nextA ? ' : correspondance manquée.' : ' · arrivée à ' + time(arrivalA) + '.'),
        'B · Prêt à ' + time(readyB) + (readyB > nextB ? ' : correspondance manquée.' : ' · arrivée à ' + time(arrivalB) + '.')],
      answer)
    }))

const dimensions = [
  ['Le marché sous l’abri', 'planche', 'On place des stands rectangulaires côtés alignés. Une allée est réservée sur toute la longueur. Tous les stands sont orientés de la même façon.', 'stands', 16, 12, 3, 4, 2],
  ['Les tables de la salle de fête', 'assiette', 'La commune met les tables en grille, toutes dans le même sens. Une bande reste libre le long du mur, sur toute la longueur.', 'tables', 13, 10, 2, 3, 2],
  ['Les tapis de l’atelier sportif', 'genouilleres', 'Ugo place les tapis bord à bord en grille. Une allée occupe une partie de la largeur et s’étend sur toute la longueur.', 'tapis', 19, 12, 2, 4, 3],
  ['Les parcelles des jardiniers', 'nichoir', 'Le plan du jardin sépare une allée et des parcelles identiques. Les parcelles sont en grille, toutes dans la même orientation.', 'parcelles', 23, 15, 3, 5, 3],
  ['Organiser les palettes', 'planche', 'Dans l’entrepôt, les palettes sont posées en grille, sans se chevaucher. Le passage doit rester libre sur toute la longueur.', 'palettes', 19, 14, 3, 3, 2],
] as const

const dimensionsBank = dimensions.map(([title, asset, intro, unit, length, width, aisle, a, b]) =>
  scenario(title, [length, width, aisle, a, b],
    ['Longueur disponible (m)', 'Largeur disponible (m)', 'Largeur de l’allée (m)', 'Premier côté d’un emplacement (m)', 'Deuxième côté d’un emplacement (m)'], ([length, width, aisle, a, b]) => {
      if (aisle >= width) return 'L’allée doit être moins large que l’espace disponible.'
      const available = width - aisle
      const columnsA = Math.floor(length / a)
      const rowsA = Math.floor(available / b)
      const columnsB = Math.floor(length / b)
      const rowsB = Math.floor(available / a)
      const totalA = columnsA * rowsA
      const totalB = columnsB * rowsB
      return problem(title, asset, intro, [
        card('Espace', length + ' m × ' + width + ' m'),
        card('Allée', aisle + ' m de large'),
        card('Chaque emplacement', a + ' m × ' + b + ' m'),
      ], 'Quelle orientation permet de placer le plus de ' + unit + ' ? Combien peut-on en placer ? Comparez les deux orientations.',
      [equation([width, '−', aisle], available, 'm'),
        'Côté de ' + a + ' m parallèle à la longueur : ' + equation([columnsA, '×', rowsA], totalA),
        'Côté de ' + b + ' m parallèle à la longueur : ' + equation([columnsB, '×', rowsB], totalB)],
      totalA === totalB ? 'Les deux orientations permettent de placer ' + totalA + ' ' + unit + '.'
        : 'On peut placer ' + Math.max(totalA, totalB) + ' ' + unit + ' avec le côté de ' + (totalA > totalB ? a : b) + ' m parallèle à la longueur.')
    }))

const budgets = [
  ['La commande de casques', 'casque-velo', 'Le club doit équiper ses nouveaux membres. Le magasin facture le même tarif par casque. Le club a aussi besoin de réparer sa pompe.', 'casques', 228, 24, 25, 4, 5, 3],
  ['Les lanternes du parcours', 'lanterne', 'Pour la marche de la fête, on répartit la même quantité de lanternes entre les équipes. Une partie du budget sert aussi au transport.', 'lanternes', 255, 29, 17, 5, 11, 5],
  ['La peinture du local', 'pot-peinture', 'Le local a plusieurs salles. L’équipe veut le même stock de peinture dans chaque salle. Elle doit aussi payer le ruban de protection.', 'pots', 410, 26, 49, 4, 3, 3],
  ['Les boîtes de craies de l’école', 'craie', 'L’école équipe toutes les classes de la même façon. Une livraison commune est facturée, et plusieurs boîtes sont déjà en stock.', 'boîtes', 182, 12, 13, 5, 6, 4],
  ['Les gants pour la serre', 'gant', 'Le responsable achète les paires de gants manquantes. Chaque équipe doit recevoir le même nombre de paires.', 'paires', 240, 24, 16, 4, 7, 6],
] as const

const budgetsBank = budgets.map(([title, asset, intro, unit, budget, fee, price, groups, stock, needed]) =>
  scenario(title, [budget, fee, price, groups, stock, needed],
    [money('Budget'), money('Frais fixes'), money('Prix par unité'), 'Nombre de groupes', count('Quantité en stock', 0), 'Quantité visée par groupe'], ([budget, fee, price, groups, stock, needed]) => {
      const gap = Math.max(0, groups * needed - stock)
      const total = cents(gap * price + fee)
      return problem(title, asset, intro, [
        card('À équiper', groups + ' groupes', needed + ' ' + unit + ' par groupe'),
        card('Stock', stock + ' ' + unit),
        card('Achat', chf(budget) + ' de budget', chf(price) + ' par unité', chf(fee) + ' de frais fixes'),
      ], 'Le budget couvre-t-il les achats nécessaires et les frais fixes ? Indiquez combien il reste ou combien il manque.',
      [gap > 0 ? equation([groups, '×', needed, '−', stock], gap, unit) : 'Le stock couvre les besoins.',
        equation([gap, '×', price, '+', fee], total, 'CHF'),
        equation([Math.max(budget, total), '−', Math.min(budget, total)], Math.abs(budget - total), 'CHF')],
      total > budget ? 'Le budget ne suffit pas. Il manque ' + chf(total - budget) + '.'
        : 'Le budget suffit. Il reste ' + chf(budget - total) + '.')
    }))

const tickets = [
  ['Le concert du conservatoire', 'carnet-croquis', 'Le conservatoire organise une sortie. Si le groupe atteint le seuil, le tarif de groupe s’applique à tous les billets, même aux enfants.', 9, 13, 19, 12, 24, 12, 16],
  ['La séance au planétarium', 'ampoule', 'Iryna réserve pour sa classe et les familles. Le forfait de groupe peut être réservé dès que l’effectif requis est atteint.', 12, 16, 14, 8, 25, 10, 12],
  ['Une visite au château', 'lanterne', 'Sofiane compare l’achat individuel et le tarif de groupe. L’offre de groupe impose un nombre minimal de visiteurs.', 7, 17, 23, 13, 20, 12, 30],
  ['La sortie à la patinoire', 'genouilleres', 'La patinoire propose deux offres. Le prix de groupe comprend un droit fixe, auquel s’ajoute un prix par personne.', 11, 13, 16, 11, 22, 13, 17],
  ['Le spectacle de marionnettes', 'couverture', 'Le théâtre doit recevoir une seule réservation pour toute la troupe. Les tarifs et le seuil sont indiqués pour les deux offres.', 10, 18, 17, 7, 24, 8, 35],
] as const

const ticketsBank = tickets.map(([title, asset, intro, adults, children, adultPrice, childPrice, threshold, groupPrice, fee]) =>
  scenario(title, [adults, children, adultPrice, childPrice, threshold, groupPrice, fee],
    [count('Nombre d’adultes', 0), count('Nombre d’enfants', 0), money('Prix par adulte'), money('Prix par enfant'), 'Seuil du tarif de groupe', money('Tarif de groupe par personne'), money('Frais du tarif de groupe')], ([adults, children, adultPrice, childPrice, threshold, groupPrice, fee]) => {
      if (adults + children === 0) return 'Prévoyez au moins une personne.'
      const people = adults + children
      const individual = cents(adults * adultPrice + children * childPrice)
      const group = cents(groupPrice * people + fee)
      const groupAvailable = people >= threshold
      const chooseGroup = groupAvailable && group < individual
      return problem(title, asset, intro, [
        card('Participants', adults + ' adultes', children + ' enfants'),
        card('Billets individuels', 'Adulte ' + chf(adultPrice), 'Enfant ' + chf(childPrice)),
        card('Tarif de groupe', 'Dès ' + threshold + ' personnes', chf(groupPrice) + ' par personne', chf(fee) + ' de frais'),
      ], 'Quel tarif l’organisateur devrait-il prendre pour payer le moins possible ? Vérifiez d’abord si le groupe a droit à l’offre.',
      [equation([adults, '+', children], people, 'personnes'), equation([adults, '×', adultPrice, '+', children, '×', childPrice], individual, 'CHF'),
        groupAvailable ? equation([people, '×', groupPrice, '+', fee], group, 'CHF') : 'Le groupe compte moins de ' + threshold + ' personnes.'],
      'Le tarif ' + (chooseGroup ? 'de groupe' : 'individuel') + ' revient à ' + chf(chooseGroup ? group : individual) + '.')
    }))

const ingredients = [
  ['Les paniers de bienvenue', 'bocal', 'Une association fabrique des paniers identiques. Elle met de côté les objets réservés avant de commencer.', 'pots', 'sachets', 75, 80, 6, 5, 3, 2],
  ['Les lampes de secours', 'lanterne', 'Nabil prépare des équipements pour les bénévoles. Chaque équipement doit être complet. Le stock de secours reste à la réserve.', 'lampes', 'piles', 48, 160, 5, 12, 1, 4],
  ['Les nichoirs à monter', 'nichoir', 'La classe monte des nichoirs identiques. Certaines pièces du stock sont déjà promises à un autre projet.', 'planches', 'vis', 97, 189, 12, 19, 5, 8],
  ['Les nécessaires de bricolage', 'ciseaux', 'Les enfants reçoivent chacun un nécessaire complet. L’animatrice retire du matériel pour équiper sa table.', 'ciseaux', 'feuilles', 31, 112, 4, 6, 1, 5],
  ['Les lots pour le parcours à vélo', 'casque-velo', 'Le club prépare des lots pour les départs. Des casques et des lampes doivent rester en prêt au bureau.', 'casques', 'lampes', 32, 54, 6, 4, 2, 3],
] as const

const ingredientsBank = ingredients.map(([title, asset, intro, first, second, stockA, stockB, spareA, spareB, a, b]) =>
  scenario(title, [stockA, stockB, spareA, spareB, a, b],
    [count('Stock de ' + first, 0), count('Stock de ' + second, 0), count('Réserve de ' + first, 0), count('Réserve de ' + second, 0), first + ' par lot', second + ' par lot'], ([stockA, stockB, spareA, spareB, a, b]) => {
      if (spareA > stockA || spareB > stockB) return 'Chaque quantité réservée doit tenir dans le stock correspondant.'
      const availA = stockA - spareA
      const availB = stockB - spareB
      const countA = Math.floor(availA / a)
      const countB = Math.floor(availB / b)
      const count = Math.min(countA, countB)
      return problem(title, asset, intro, [
        card('Stock', stockA + ' ' + first, stockB + ' ' + second),
        card('À mettre de côté', spareA + ' ' + first, spareB + ' ' + second),
        card('Pour un lot', a + ' ' + first, b + ' ' + second),
      ], 'Combien de lots complets peut-on préparer au maximum ? Quelle quantité de chaque matériel restera disponible ?',
      [equation([stockA, '−', spareA], availA, first) + ' · au plus ' + countA + ' lots',
        equation([stockB, '−', spareB], availB, second) + ' · au plus ' + countB + ' lots',
        equation([availA, '−', count, '×', a], availA - count * a, first),
        equation([availB, '−', count, '×', b], availB - count * b, second)],
      'On peut préparer ' + count + ' lots complets. Il reste ' + (availA - count * a) + ' ' + first + ' et ' + (availB - count * b) + ' ' + second + '.')
    }))

const balances = [
  ['Les planches des trois équipes', 'planche', 'Après la livraison, Noura compte les planches. Elle doit retrouver la quantité reçue par chaque équipe avec les indications du bon.', 'planches', 21, 7, 4],
  ['Les carnets des trois écoles', 'carnet-croquis', 'Le livreur n’a noté que le total et deux comparaisons. Le secrétariat reconstitue le détail de la livraison.', 'carnets', 44, 16, 5],
  ['Le tri des ampoules', 'ampoule', 'Le magasin a réparti tout un stock entre trois casiers. Il faut retrouver les quantités sans ouvrir les casiers.', 'ampoules', 36, 20, 12],
  ['Les caisses de bocaux', 'bocal', 'Trois ateliers ont reçu des bocaux. La secrétaire connaît le total et deux écarts entre les ateliers.', 'bocaux', 57, 23, 6],
  ['Les cônes rangés par secteur', 'cone', 'Le responsable des terrains vérifie un inventaire. Il connaît les différences entre les secteurs, mais les trois quantités sont effacées.', 'cônes', 28, 13, 9],
] as const

const balancesBank = balances.map(([title, asset, intro, unit, a, moreB, lessC]) =>
  scenario(title, [3 * a + moreB - lessC, moreB, lessC],
    [count('Total pour A, B et C', 0), count('Écart de B par rapport à A', 0), count('Écart de C par rapport à A', 0)], ([requestedTotal, moreB, lessC]) => {
      const a = (requestedTotal - moreB + lessC) / 3
      if (!Number.isInteger(a) || a < lessC) return 'Choisissez un total et des écarts qui donnent trois quantités entières et positives ou nulles.'
      const b = a + moreB
      const c = a - lessC
      const total = a + b + c
      return problem(title, asset, intro, [
        card('Total pour A, B et C', total + ' ' + unit),
        card('Comparaison de B', moreB + ' de plus que A'),
        card('Comparaison de C', lessC + ' de moins que A'),
      ], 'Combien y a-t-il de ' + unit + ' dans chacun des trois groupes ? Expliquez comment vous retrouvez la quantité de A.',
      ['Trois quantités égales à A feraient : ' + equation([total, '−', moreB, '+', lessC], 3 * a),
        'A · ' + equation([3 * a, '÷', 3], a), 'B · ' + equation([a, '+', moreB], b), 'C · ' + equation([a, '−', lessC], c)],
      'A a ' + a + ' ' + unit + ', B en a ' + b + ' et C en a ' + c + '.')
    }))

const sell = [
  ['Les lampes rechargeables du marché', 'lanterne', 'Un atelier achète des lampes pour le marché. Il en retire quelques-unes car elles ne fonctionnent pas. Les lampes retirées sont déjà payées.', 'lampes', 54, 7, 6, 9, 11, 31, 25],
  ['Les pots pour la kermesse', 'bocal', 'La classe finance une sortie en vendant des bocaux décorés. Les bocaux cassés ont déjà été payés au fournisseur.', 'bocaux', 63, 8, 5, 5, 12, 27, 38],
  ['Les carnets de l’exposition', 'carnet-croquis', 'Une association vend ses carnets à deux prix. Des carnets payés sont gardés pour les intervenants et ne rapporteront rien.', 'carnets', 72, 11, 4, 6, 8, 29, 40],
  ['Les nichoirs du jardin public', 'nichoir', 'Le club a fabriqué des nichoirs. Il en offre une partie aux écoles, vend certains à prix réduit et vend les autres au tarif normal.', 'nichoirs', 37, 6, 16, 12, 27, 14, 45],
  ['L’atelier de création en bois', 'planche', 'L’atelier revend des panneaux. Il donne quelques panneaux déjà payés à un projet local et met une partie des autres en promotion.', 'panneaux', 46, 7, 15, 17, 22, 19, 51],
] as const

const sellBank = sell.map(([title, asset, intro, unit, stock, removed, cost, discount, price, discounted, fixed]) =>
  scenario(title, [stock, removed, cost, discount, price, discounted, fixed],
    ['Quantité achetée', count('Quantité sans recette', 0), money('Coût par unité'), money('Prix réduit'), money('Prix normal'), count('Quantité vendue à prix réduit', 0), money('Frais fixes')], ([stock, removed, cost, discount, price, discounted, fixed]) => {
      if (removed + discounted > stock) return 'Les quantités retirées et vendues à prix réduit dépassent le stock.'
      if (discount > price) return 'Le prix réduit doit être inférieur ou égal au prix normal.'
      const normal = stock - removed - discounted
      const revenue = cents(normal * price + discounted * discount)
      const expense = cents(stock * cost + fixed)
      const net = cents(revenue - expense)
      return problem(title, asset, intro, [
        card('Achat', stock + ' ' + unit, chf(cost) + ' par unité', 'Frais fixes ' + chf(fixed)),
        card('Vente réduite', discounted + ' à ' + chf(discount), removed + ' sans recette'),
        card('Vente normale', 'Le reste à ' + chf(price) + ' par unité'),
      ], 'Après toutes les ventes, l’équipe a-t-elle un bénéfice ou une perte ? Calculez de combien.',
      [equation([stock, '−', removed, '−', discounted], normal, unit) + ' au tarif normal',
        equation([normal, '×', price, '+', discounted, '×', discount], revenue, 'CHF') + ' de recettes',
        equation([stock, '×', cost, '+', fixed], expense, 'CHF') + ' de dépenses',
        equation([revenue, '−', expense], net, 'CHF')],
      net < 0 ? 'L’équipe perd ' + chf(-net) + '.'
        : 'L’équipe dégage un bénéfice de ' + chf(net) + '.')
    }))

const paired = [
  ['Les caisses fragiles du musée', 'Le transporteur doit garder A et B ensemble. Les caisses peuvent être regroupées mais ne peuvent pas être ouvertes.', 100, [38, 27, 51, 34, 47, 33, 46]],
  ['Déménager l’atelier radio', 'Les deux caisses A et B contiennent le même appareil et voyagent ensemble. Chaque caisse doit arriver entière.', 120, [31, 36, 63, 52, 62, 46, 61]],
  ['Le matériel de scène', 'Les fixations A voyagent avec le mécanisme B. Sur chaque trajet, la charge totale doit respecter la capacité indiquée.', 150, [52, 46, 77, 76, 73, 59, 48]],
  ['Les bacs de l’épicerie mobile', 'Les caisses A et B doivent arriver ensemble au point de vente. Le véhicule revient chercher les autres caisses autant de fois que nécessaire.', 110, [35, 39, 59, 57, 52, 50, 32]],
  ['L’envoi du club de randonnée', 'Les deux caisses A et B forment le kit de secours et doivent partir ensemble. Les autres caisses peuvent partir séparément.', 95, [39, 30, 46, 43, 41, 51, 37]],
] as const

function packing(title: string, intro: string, limit: number, weights: readonly number[], pairs = false): MathItem {
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  const loads = pairs ? [weights[0]! + weights[1]!, ...weights.slice(2)] : [...weights]
  const trips = optimalTrips(loads, limit).map(trip => pairs
    ? trip.flatMap(index => index === 0 ? [0, 1] : [index + 1]) : trip)
  const label = (index: number) => String.fromCharCode(65 + index)
  const min = Math.ceil(total / limit)
  const calc = [fmt(total) + ' kg au total, donc au moins ' + min + ' trajets.',
    ...(trips.length > min ? [pairs && loads.filter(weight => weight > limit / 2).length > min
      ? 'Les charges de plus de ' + kg(limit / 2) + ', en comptant A et B ensemble, nécessitent des trajets distincts.'
      : 'Il n’existe pas de répartition en ' + min + ' trajets compatible avec les contraintes.'] : []),
    ...trips.map(trip => trip.map(label).join(' + ') + ' · ' + trip.map(index => weights[index]).join(' + ') + ' = ' +
      kg(trip.reduce((sum, index) => sum + weights[index]!, 0)))]
  const response = 'Il faut au minimum ' + trips.length + ' trajets.'
  return {
    layout: 'text', prompt: intro + ' Le véhicule peut porter au maximum ' + kg(limit) + ' par trajet.',
    complexProblem: { title, image: car, cards: weights.map((weight, index) => card(label(index), kg(weight))),
      question: 'Combien de trajets faut-il au minimum ? Montrez la répartition des caisses.', crateLabels: true },
    calcAnswer: calc.join('\n'), responseAnswer: response, answer: response,
  }
}

function packingScenario(title: string, intro: string, limit: number, weights: readonly number[], pairs: boolean) {
  return scenario(title, [limit, ...weights],
    ['Charge maximale (kg)', ...weights.map((_, i) => 'Masse de la caisse ' + String.fromCharCode(65 + i) + ' (kg)')],
    ([capacity, ...loads]) => {
      if (loads.some(weight => weight > capacity) || pairs && loads[0]! + loads[1]! > capacity) {
        return pairs ? 'Les caisses A et B voyagent ensemble. Vérifiez que leur masse totale et chaque autre caisse respectent la limite.'
          : 'Chaque caisse doit pouvoir être transportée seule.'
      }
      return packing(title, intro, capacity, loads, pairs)
    })
}

const scenarios = [
  ...suppliersBank, ...reservesBank, ...journeysBank, ...dimensionsBank, ...budgetsBank,
  ...ticketsBank, ...ingredientsBank, ...balancesBank, ...sellBank,
  ...paired.map(([title, intro, limit, weights]) => packingScenario(title, intro, limit, weights, true)),
]

function buildScenario(scenario: ComplexScenario, values = scenario.values, id = scenario.id): MathItem | string {
  const next = scenario.build(values)
  if (typeof next === 'string') return next
  return { ...next, problemTemplateId: id, complexProblem: { ...next.complexProblem!, values } }
}

const staticItems = scenarios.map(entry => {
  const item = buildScenario(entry)
  if (typeof item === 'string') throw new Error(entry.title + ' · ' + item)
  return item
})

export const complexProblemOptions = [
  { id: MOVING, label: 'Déménagement · Le moins de trajets' },
  ...scenarios.map(({ id, title }) => ({ id, label: title })),
]

export function complexProblemValueEditor(item: MathItem) {
  const problem = item.complexProblem
  if (!problem) return
  const moving = item.problemTemplateId === MOVING
  const capacity = Number(item.prompt?.match(/maximum (\d+) kg/u)?.[1])
  const selected = moving
    ? packingScenario(problem.title, 'Inès et Sami doivent transporter ces ' + problem.cards.length + ' caisses.',
      capacity, problem.cards.map(({ lines }) => Number(lines[0]?.match(/^(\d+) kg$/u)?.[1])), false)
    : scenarios.find(({ id }) => id === item.problemTemplateId)
  if (!selected) return
  return numericQuestionModel(item, true)(selected.fields.map(({ label, min, max, step }, i) =>
    ({ ...control(label, (problem.values ?? selected.values)[i]!, min, max, step === undefined), step })), values => {
    if (values.some((value, i) => selected.fields[i]?.step && Math.abs(value * 20 - Math.round(value * 20)) > 1e-7)) {
      return 'Saisissez les montants par pas de 0,05 CHF.'
    }
    return buildScenario(selected, values, item.problemTemplateId)
  })
}

export function complexProblemItems(count: number, difficulty: Difficulty, rng: Rng, selection?: string): MathItem[] {
  const drawMoving = () => {
    const data = moving(difficulty, rng).mentalPractice
    if (data?.kind !== 'move') throw new Error('Données du déménagement manquantes.')
    const setup = packingScenario('Déménagement', 'Inès et Sami doivent transporter ces ' + data.weights.length + ' caisses.',
      data.limit, data.weights, false)
    const item = buildScenario(setup, setup.values, MOVING)
    if (typeof item === 'string') throw new Error(item)
    return item
  }
  if (selection === MOVING) return Array.from({ length: count }, drawMoving)
  const fixed = staticItems.find(item => item.problemTemplateId === selection)
  return fixed ? [fixed] : shuffle(rng, [drawMoving(), ...staticItems]).slice(0, count)
}
