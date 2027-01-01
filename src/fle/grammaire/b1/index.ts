import { makeBank } from '../model'
import { relatives } from './relatives'
import { patrimoine } from './patrimoine'
import { reparation } from './reparation'
import { emploi } from './emploi'
import { annonces } from './annonces'
import { reunion } from './reunion'
import { cabinet } from './cabinet'
import { pauses } from './pauses'
import { terrasse } from './terrasse'
import { prototype } from './prototype'
import { communique } from './communique'
import { riviere } from './riviere'
import { compromis } from './compromis'
import { brigue } from './brigue'
import { formation } from './formation'
import { souvenirs } from './souvenirs'
import { memories } from '../anteriorite'
import { agreements } from '../accord'
import { parcours, movement } from './parcours'
import { future, condition } from './voyage'
import { dont, compound } from './sorties'
import { shop, doubles } from './achats'
import { goal, housing, project } from './projets'
import { report, habit, regret } from './sante'
import { meal, passive } from './repas'
import { facts, neutral } from './medias'
import { nature, concession } from './quartier'

// La leçon et les exercices de la bibliothèque changent de série ensemble.
export const secondB1 = new Map([relatives, ...souvenirs, ...formation, ...brigue, patrimoine, ...reparation, emploi, annonces, reunion, cabinet, ...pauses, terrasse, prototype, ...communique, riviere, compromis].map(bank => [bank.unit, bank]))

// Les nouveaux supports accompagnent les mêmes 50 cas. Les anciens
// tirages sans ce support gardent leur révision et leurs identifiants.
const withSupports = [...souvenirs, relatives].map(bank => ({
  ...bank,
  revision: 3 as const,
  cases:bank.cases.map(c=>({...c,id:c.id.replace('/2/','/3/')})),
}))
export const updatedB1 = new Map([...secondB1.values(), ...withSupports].map(bank => [bank.unit, bank]))

export const b1Banks = [
  makeBank(
    'b1-l01-1',
    'Une action a eu lieu avant un autre fait passé. Mettez avoir ou être à l’imparfait. Ajoutez le participe passé.',
    'Répondez au plus-que-parfait. Racontez un fait plus ancien.',
    memories,
  ),
  makeBank(
    'b1-l01-2',
    'Avec avoir, cherchez le complément direct. Posez la question « qui ? » ou « quoi ? ». Accordez le participe si ce complément précède le verbe.',
    'Répondez au passé composé avec avoir. Vérifiez l’accord du participe.',
    agreements,
  ),
  parcours,
  movement,
  future,
  condition,
  dont,
  compound,
  shop,
  doubles,
  goal,
  housing,
  project,
  report,
  habit,
  regret,
  meal,
  passive,
  facts,
  neutral,
  nature,
  concession,
]
