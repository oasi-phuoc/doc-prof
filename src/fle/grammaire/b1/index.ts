import { makeBank } from '../model'
import { relatives } from './relatives'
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
export const updatedB1 = new Map([relatives, ...souvenirs].map(bank => [bank.unit, bank]))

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
