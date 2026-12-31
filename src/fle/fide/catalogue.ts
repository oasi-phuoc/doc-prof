import illustrated from './illustrated.json'
import records from './missions.json'
import additions from './propositions.json'

export type MissionId = `atelier-${string}`
export type Mission = {
  id:string, title:string, question:string, answer:string, alternative:string, detail:string
  speakers?:string[], exchange?:string[], scenes?:string[], firstClue?:string, transferAlt?:string
}
export const missions = new Map<MissionId,{unit:string, position:number, item:Mission, transfer:Mission}>()
const named = {
  ecole: 'Saluer à l’école',
  visiteur: 'Accueillir un visiteur',
  nouvelles: 'Prendre des nouvelles',
  fermeture: 'Dire au revoir',
  amis: 'Présenter deux amis',
  cartecours: 'Corriger sa carte de cours',
  retrait: 'Retirer un colis',
  homonymes: 'Retrouver son badge',
  agesport: 'S’inscrire au sport',
  attestation: 'Demander une attestation',
  portraits: 'Corriger un portrait',
  cafe: 'Au café des langues',
  binomes: 'Former des binômes',
  interprete: 'Demander un interprète',
  carte: 'La carte du groupe',
  boulangerie: 'Une journée en boulangerie',
  horlogere: 'Le bon service de réparation',
  affichepro: 'L’affiche des métiers',
  menuisier: 'Le portrait du menuisier',
  jardinage: 'Un atelier pour deux',
  voisin: 'Présenter sa famille à un voisin',
  sortie: 'La sortie de l’école',
  album: 'La légende de l’album',
  affaires: 'Les objets trouvés',
  accueilfrere: 'Accueillir mon frère à la gare',
  commune: 'La fiche de la commune',
  assurance: 'Prévenir mon assurance',
  profils: 'Vérifier deux inscriptions',
  foyer: 'Un panier pour ma famille',
  grandsparents: 'La visite aux grands-parents',
  arbre: 'Notre arbre de famille',
  mariage: 'Les invités du mariage',
  urgence: 'Qui prévenir en cas de besoin ?',
  souvenir: 'Le souvenir enregistré',
  canari:'Aider un ami à retrouver son oiseau',
  retour: 'Retourner un article',
  vue: 'Passer le test de vue',
}
export type Parcours = keyof typeof named | MissionId
export const titles:Record<Parcours,string> = {...named}

export const ready: Partial<Record<string,Parcours[]>> = {
  salutations:['ecole','visiteur','nouvelles','fermeture','amis'],
  identite:['cartecours','retrait','homonymes','agesport','attestation'],
  nationalites:['portraits','cafe','binomes','interprete','carte'],
  metiers:['boulangerie','horlogere','affichepro','menuisier','jardinage'],
  'a1-l02':['voisin','sortie','album','affaires','accueilfrere'],
  'etatCivil':['commune','assurance','profils','foyer'],
  'parente':['grandsparents','arbre','mariage','urgence','souvenir'],
  descriptionLieu:['canari'],
  'a1-l10':['retour'], tenue:['retour'], voiture:['vue'],
  savA2:['retour'], autoA2:['vue'],
}

// Les identifiants des fiches enregistrées ne dépendent pas de la position dans le menu.
for (const [unit,group] of Object.entries(records)) {
  const ids = ready[unit] ?? []
  group.forEach((item,position)=>{
    const id=item.id as MissionId
    titles[id]=item.title
    // Les anciens identifiants restent lisibles dans les dossiers enregistrés.
    if (!['a1-l02','etatCivil','parente'].includes(unit)) ids.push(id)
    missions.set(id,{unit,position,item,transfer:group[(position+1)%group.length]})
  })
  ready[unit]=ids
}

// Les huit fichiers d’une mission sont activés ensemble après contrôle.
export const withoutArt = new Set<Parcours>(['canari', ...missions.keys()])
for (const id of illustrated) withoutArt.delete(id as Parcours)

const extensions: Partial<Record<string,{ grammar:string, tasks:string[] }>> = additions

export function situationsFor(unit:string,label:string) {
  const available = (ready[unit] ?? []).map(id=>titles[id])
  const extra = extensions[unit]
  const tasks = extra?.tasks ?? []
  return {
    grammar: extra?.grammar,
    available,
    planned: available.length ? tasks : [label.replace(/^\d+\. /,''), ...tasks],
  }
}
