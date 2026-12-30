// Une fiche garde la version de son tirage. Seuls les nouveaux choix et
// les renouvellements explicites adoptent une nouvelle sélection thématique.
const logement = new Set(['adresse', 'logements', 'a1-l04', 'a1-l05', 'reparateurs', 'pannes'])
export function sceneRevisionFor(unit:string):1|2 {
  return logement.has(unit) ? 2 : 1
}
