// Les numéros 1 à 16 restent réservés aux fiches déjà composées.
// Chaque atelier possède un support, un objectif et une consigne propres.
export type Etape = [titre:string, consigne:string, quantite:number, capacite:number, critere:string]
const lieux:Record<number,Etape>={
  101:['Le détail ou l’ensemble','Associez chaque question à sa réponse. Écrivez la lettre sur le trait.',3,50,'Une réponse nomme l’objet pointé. L’autre indique ce qui se trouve à cet endroit.'],
  102:['Le panier du marché','Lisez la question du client. Entourez le bon début de réponse.',4,50,'La question demande un nom ou signale un emplacement à observer.'],
  103:['Deux regards sur la table','Observez les deux vues. Complétez les légendes avec « c’est » ou « il y a ».',3,50,'La flèche désigne un objet. Sans flèche, on indique ce qui se trouve là.'],
  104:['Le détail disparu','Comparez les images A et B. Dites ce qui apparaît en B. Utilisez le repère indiqué.',3,50,'Nommer chaque ajout avec « il y a ». Le lieu peut précéder ou suivre le groupe.'],
  105:['L’album mal légendé','Lisez la légende. Répondez à la question du visiteur en nommant seulement l’objet pointé.',3,50,'Nommer un seul objet avec « c’est ». Une liste ne répond pas à la question.'],
  106:['Le poste de travail','Écrivez deux phrases pour votre collègue. Nommez l’objet marqué, puis dites ce qu’il y a à côté.',2,50,'Donner le nom de l’objet pointé et signaler le groupe voisin. Accepter un autre ordre du complément de lieu.'],
}
const collections:Record<string,Record<number,Etape>>={descriptionLieu:lieux}
export const quantites = new Map(Object.values(collections).flatMap(t=>
  Object.entries(t).map(([code,e])=>[Number(code),e[2]] as const)))
export function debutAtelier(unit:string,id:number) {
  return Object.entries(collections[unit]).reduce((n,[code,e])=>Number(code)<id?n+e[2]:n,0)
}
export function ateliers(unit:string) { return collections[unit] }
export function etape(unit:string,id:number):Etape|undefined { return collections[unit]?.[id] }
