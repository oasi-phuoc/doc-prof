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
const portrait:Record<number,Etape>={
  111:['Le portrait mystère','Lisez les deux indices. Écrivez la lettre du bon portrait.',3,12,'Vérifiez la taille et la longueur des cheveux. Un seul indice ne suffit pas.'],
  112:['Être ou avoir ?','Reliez les deux moitiés de chaque phrase.',5,50,'Avec être, décrivez la personne. Avec avoir, précisez la partie du corps.'],
  113:['Qui est décrit ?','Entourez le mot que décrit l’adjectif.',6,50,'L’adjectif décrit la personne, les cheveux ou les yeux.'],
  114:['Les légendes de l’album','Observez les portraits. Complétez les légendes. Accordez les adjectifs entre parenthèses.',3,20,'Vérifiez l’accord avec la personne, puis avec les cheveux ou les yeux.'],
  115:['Changez de personnage','Réécrivez les deux phrases avec le nouveau sujet.',3,50,'Le verbe suit le sujet. Les cheveux et les yeux sont toujours au pluriel.'],
  116:['Une erreur au casting','Corrigez l’accord de l’adjectif. Réécrivez la phrase.',5,50,'Une seule erreur dans chaque phrase.'],
  117:['Faites reconnaître un personnage','Cachez le prénom demandé. Écrivez trois indices avec être et avoir. Lisez-les à votre partenaire.',2,12,'Acceptez toute description qui donne la taille, un détail des cheveux et la couleur des yeux. Le partenaire doit reconnaître une seule personne.'],
}
const caractere:Record<number,Etape>={
  121:['Qui parle ?','Lisez chaque réplique. Écrivez la lettre du portrait qui correspond.',3,50,'Cherchez dans chaque réplique un indice sur le comportement.'],
  122:['De qui parle-t-on ?','Soulignez les prénoms dans la première phrase et le pronom qui les reprend dans la deuxième.',5,50,'Le pronom reprend une personne ou tout le groupe.'],
  123:['La fiche de l’équipe','Complétez la fiche. Accordez l’adjectif entre parenthèses.',6,50,'Observez le pronom pour trouver le genre et le nombre.'],
  124:['Seul ou à plusieurs','Réécrivez chaque phrase avec le nouveau sujet.',4,50,'Accordez le verbe et l’adjectif. Au masculin pluriel, un x final reste un x.'],
  125:['Un témoignage à corriger','Corrigez l’accord de l’adjectif. Réécrivez chaque phrase.',5,50,'Gardez le même adjectif et corrigez sa terminaison.'],
  126:['Les bénévoles','Écrivez deux phrases avec être. Décrivez une personne, puis les deux bénévoles. Accordez les adjectifs.',3,50,'Exemples possibles. Acceptez toute formulation qui respecte les deux descriptions et les accords.'],
}
const collections:Record<string,Record<number,Etape>>={descriptionLieu:lieux,portrait,caractere}
export const quantites = new Map(Object.values(collections).flatMap(t=>
  Object.entries(t).map(([code,e])=>[Number(code),e[2]] as const)))
export function debutAtelier(unit:string,id:number) {
  return Object.entries(collections[unit]).reduce((n,[code,e])=>Number(code)<id?n+e[2]:n,0)
}
export function ateliers(unit:string) { return collections[unit] }
export function etape(unit:string,id:number):Etape|undefined { return collections[unit]?.[id] }
