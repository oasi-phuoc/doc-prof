import { makeBank } from '../model'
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

export const b1Banks = [
  makeBank(
    'b1-l01-1',
    'Une action a eu lieu avant un autre fait passé. Mettez avoir ou être à l’imparfait. Ajoutez le participe passé.',
    'Répondez au plus-que-parfait. Racontez un fait plus ancien.',
    memories,
  ),
  makeBank(
    'b1-l01-2',
    'Avec avoir, cherche le complément direct. Pose la question « qui ? » ou « quoi ? ». Accorde le participe si le complément est placé avant le verbe.',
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
