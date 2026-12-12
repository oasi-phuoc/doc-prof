import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion } from '../tables'
import scenarios from './pilotes-3d.scenarios.json'

export const LOGISTIQUE_PLANS_3D_REVISION = 'logistique-plans-3d-v149'
const revision = LOGISTIQUE_PLANS_3D_REVISION
const { truck, tour, storage } = scenarios
type Situation = Extract<LogistiqueUnit, { kind: 'situation' }>

function figure(module: string, view: string, alt: string, caption: string): LogistiqueDocumentQuestion['figure'] {
  const base = `/assets/logistique/${module[0]}00/${module}/commun/log-${module}-pilote-${view}`
  return { src: `${base}-eleve-schema-v001.webp`, correctionSrc: `${base}-corrige-schema-v001.webp`, alt, caption }
}

const simple = (count: number) => ({ kind: 'simple' as const, count })
const mass = (value: number) => `${value} kg`
const size = (value: number) => `${value} cm`
const formatTime = (minutes: number) => `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')}`

const truckPalletsById = new Map(truck.pallets.map(pallet => [pallet.id, pallet]))
const truckPlan = Object.entries(truck.placement)
const laneMasses = truck.lanes.map(({ id }) =>
  truckPlan.reduce((total, [slot, pallet]) => total + (slot.startsWith(id) ? truckPalletsById.get(pallet)!.mass : 0), 0))
const totalMass = laneMasses.reduce((total, n) => total + n, 0)
const difference = Math.abs(laneMasses[0]! - laneMasses[1]!)
const firstStop = truck.deliveryOrder[0]!
const tourOrder = tour.order
const stopById = new Map(tour.stops.map(stop => [stop.id, stop]))
const travel = (from: string, to: string) => tour.roads.find(road =>
  (road.from === from && road.to === to) || (road.from === to && road.to === from))!.minutes
let previous = tour.origin.id, time = tour.start
const stops = tourOrder.map(id => {
  const stop = stopById.get(id)!
  const arrival = time + travel(previous, id)
  const unload = Math.max(arrival, stop.opens)
  const departure = unload + stop.service
  previous = id
  time = departure
  return { id, arrival, unload, departure }
})
const failedFirstB = (Math.max(tour.start + travel(tour.origin.id, 'B'), stopById.get('B')!.opens) +
  stopById.get('B')!.service + travel('B', 'A'))
const returnTime = time + travel(previous, tour.origin.id)

const blockById = new Map(storage.blocks.map(block => [block.id, block]))
const rackPlacement = Object.entries(storage.placement).flatMap(([slot, pallet]) =>
  typeof pallet === 'string' ? [`${pallet} en ${slot}`] : [])
const palletById = new Map(storage.pallets.map(pallet => [pallet.id, pallet]))
const blockPallets = storage.placement.Z1.map(id => palletById.get(id)!)
const stackMass = blockPallets.reduce((total, pallet) => total + pallet.mass, 0)
const stackHeight = blockPallets.reduce((total, pallet) => total + pallet.height, 0)

export const logistiquePilotes3D: Situation[] = [
  {
    id: 'log-606-situation-pilote-chargement-3d', module: truck.module, kind: 'situation', revision, approvedFor: ['AFP', 'CFC'],
    prompt: `La tournée dessert ${truck.deliveryOrder.join(', puis ')}. Chargez une palette de chaque arrêt dans chacune des deux files. Dans une file, sortez les palettes par la porte arrière, sans déplacer celle d’un arrêt suivant. Placez les palettes dans le sens indiqué. La charge maximale est de ${mass(truck.capacity)}. L’écart de masse entre les files doit être au plus de ${mass(truck.maxDifference)}.`,
    answer: 'Placez C à l’avant, B au milieu et A près des portes. Contrôlez la largeur des places et la masse par file.',
    table: {
      presentation: 'plan-3d', supportOnce: true, title: 'Charger le camion',
      headers: ['Palette', 'Arrêt', 'Longueur × largeur', 'Masse'],
      rows: truck.pallets.map(pallet => [pallet.id, pallet.stop, `${truck.slotLength} × ${pallet.width} cm`, mass(pallet.mass)]),
      questions: [
        {
          prompt: 'Quel arrêt doit rester accessible depuis les portes arrière ? Justifiez votre choix.',
          figure: figure(truck.module, 'camion-3d', 'Camion ouvert. Deux files de trois places, avec la cabine à l’avant et les portes à l’arrière.',
            'Vue 3D du camion. Les places 1 sont du côté de la cabine.'),
          answer: `L’arrêt ${firstStop} doit rester près des portes. C’est le premier arrêt, et les autres palettes restent dans le camion.`,
          responseLines: simple(2), points: 1,
        },
        {
          prompt: 'Écrivez les codes des palettes dans les six places du plan. Vérifiez la largeur des places et l’équilibre entre les files.',
          figure: figure(truck.module, 'camion-plan', 'Plan du plancher. La file G offre 100 cm de largeur. La file D offre 80 cm. Les portes sont du côté des places 3.',
            'Vue de dessus. Une palette par place.'),
          answer: truck.lanes.map(({ id, name }) =>
            `${name}, de l’avant vers l’arrière : ${truckPlan.filter(([slot]) => slot.startsWith(id)).map(([, pallet]) => pallet).join(' · ')}.`).join(' '),
          points: 3,
        },
        {
          prompt: 'Calculez la masse totale et celle de chaque file. Le chargement respecte-t-il les deux limites ?',
          answer: `Gauche : ${mass(laneMasses[0]!)}. Droite : ${mass(laneMasses[1]!)}. Total : ${mass(totalMass)} ≤ ${mass(truck.capacity)}. Écart : ${mass(difference)} ≤ ${mass(truck.maxDifference)}. Les deux limites sont respectées.`,
          responseLines: simple(3), points: 2,
        },
      ],
    },
  },
  {
    id: 'log-612-situation-pilote-tournee-3d', module: tour.module, kind: 'situation', revision, approvedFor: ['CFC'],
    prompt: `Vous partez du dépôt D à ${formatTime(tour.start)}. Livrez les trois clients, puis revenez au dépôt. Les créneaux indiquent l’heure possible de début de remise. Si vous arrivez tôt, attendez. Les trajets se font dans les deux sens, avec le même temps.`,
    answer: `Tournée D → ${tourOrder.join(' → ')} → D. Retour au dépôt à ${formatTime(returnTime)}.`,
    table: {
      presentation: 'plan-3d', supportOnce: true, title: 'Mettre la tournée dans l’ordre',
      headers: ['Client', 'Créneau de remise', 'Temps sur place'],
      rows: tour.stops.map(stop => [`${stop.id} · ${stop.name}`, `${formatTime(stop.opens)} à ${formatTime(stop.closes)}`, `${stop.service} min`]),
      questions: [
        {
          prompt: 'Mettez les trois livraisons dans l’ordre. Expliquez pourquoi commencer par B empêche de livrer A dans son créneau.',
          figure: figure(tour.module, 'tournee-3d', 'Carte isométrique du dépôt D et des trois clients A, B et C. Les six durées de trajet sont indiquées.',
            'Vue 3D du secteur. Les durées sont en minutes.'),
          answer: `${tourOrder.join(' → ')}. En commençant chez B, la remise au plus tôt à ${formatTime(stopById.get('B')!.opens)} mène chez A à ${formatTime(failedFirstB)}, après la fin de son créneau à ${formatTime(stopById.get('A')!.closes)}.`,
          responseLines: simple(2), points: 2,
        },
        {
          prompt: 'Tracez la tournée et notez l’heure de début de remise à chaque arrêt. Indiquez l’attente éventuelle.',
          figure: figure(tour.module, 'tournee-plan', 'Plan routier avec les quatre arrêts et les six durées de trajet entre eux.',
            'Plan de tournée. Partez du dépôt D et revenez-y.'),
          answer: stops.map(stop => `${stop.id} : ${formatTime(stop.unload)}${stop.unload > stop.arrival ? ` après ${stop.unload - stop.arrival} min d’attente` : ''}`).join(' · '),
          points: 3,
        },
        {
          prompt: 'À quelle heure revenez-vous au dépôt ? Montrez votre calcul.',
          answer: `Départ de C à ${formatTime(stops.at(-1)!.departure)}. Le trajet C–D dure ${travel('C', 'D')} min. Retour à ${formatTime(returnTime)}.`,
          responseLines: simple(2), points: 1,
        },
      ],
    },
  },
  {
    id: 'log-403-situation-pilote-rangement-3d', module: storage.module, kind: 'situation', revision, approvedFor: ['AFP', 'CFC'],
    prompt: `Toutes les palettes mesurent ${size(storage.palletLength)} de long et gardent le sens indiqué. Placez les moteurs, le textile, l’outillage et les pièces en rayonnage, à raison d’une palette par place. Gerbez les deux palettes identiques de bacs dans un seul bloc. Les capacités sont indiquées sur les plans.`,
    answer: `${rackPlacement.join(' · ')}. ${storage.placement.Z1.join(' et ')} en Z1.`,
    table: {
      presentation: 'plan-3d', supportOnce: true, title: 'Ranger les palettes en stock',
      headers: ['Palette', 'Article', 'Largeur × hauteur', 'Masse'],
      rows: storage.pallets.map(pallet => [pallet.id, pallet.article, `${pallet.width} × ${pallet.height} cm`, mass(pallet.mass)]),
      questions: [
        {
          prompt: 'Repérez le rayonnage et les deux blocs. Indiquez les codes des palettes à empiler au sol.',
          figure: figure(storage.module, 'stock-3d', 'Entrepôt en coupe avec deux travées de rayonnage, deux niveaux et deux blocs de stockage au sol.',
            'Vue 3D de l’entrepôt. L’allée dessert les deux zones.'),
          answer: `${storage.placement.Z1.join(' et ')} vont ensemble en stockage en bloc. Elles contiennent les mêmes bacs et sont gerbables selon la consigne.`,
          responseLines: simple(2), points: 1,
        },
        {
          prompt: 'Placez les quatre autres palettes dans le rayonnage. Notez leurs codes sur le plan. L’adresse indique l’allée, la travée et le niveau.',
          figure: figure(storage.module, 'stock-rayonnage', 'Vue de face avec quatre adresses et les limites de largeur, hauteur et masse de chaque place.',
            'Vue de face du rayonnage. Niveau 01 en bas, niveau 02 en haut.'),
          answer: rackPlacement.join(' · '),
          points: 3,
        },
        {
          prompt: 'Inscrivez les deux palettes dans le bloc choisi. Justifiez ce choix par la masse et la hauteur de la pile.',
          figure: figure(storage.module, 'stock-blocs', 'Plan au sol des blocs Z1 et Z2. Les deux acceptent une hauteur de 200 cm. Leurs masses maximales sont 1 000 et 600 kg.',
            'Vue de dessus du stockage au sol. Une seule pile.'),
          answer: `Z1 : ${mass(stackMass)} et ${size(stackHeight)} au total. La pile respecte les limites de Z1 et dépasse les ${mass(blockById.get('Z2')!.capacity)} autorisés en Z2.`,
          responseLines: simple(2), points: 2,
        },
      ],
    },
  },
]
