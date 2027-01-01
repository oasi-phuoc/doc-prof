import { parcoursScenes } from './scenes-catalogue'

// Une fiche garde la version de son tirage. Seuls les nouveaux choix et
// les renouvellements explicites adoptent une nouvelle sélection thématique.
export const revisedSceneUnits = new Set([
  ...Object.keys(parcoursScenes),
  'adresse', 'logements', 'a1-l04', 'a1-l05', 'reparateurs', 'pannes',
  'a1-l06', 'qualites', 'voisinage', 'animaux', 'vieClasse', 'a1-l07', 'campus',
  'materiel', 'devoirs', 'inscription', 'tempsJournee', 'rituels', 'a1-l08', 'troisRepas', 'quotidien', 'outilsBureau', 'a1-l09',
])
export function sceneRevisionFor(unit:string):1|2 {
  return revisedSceneUnits.has(unit) ? 2 : 1
}
