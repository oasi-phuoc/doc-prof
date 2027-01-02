import { defini, garniture, produit, imageGarniture } from '../travail/sandwichs'
import { parcours } from './modele'

const noms=['thon','fromage','poulet','jambon','chorizo','tomate','moutarde','mayonnaise','œuf','oignon','olives','cornichons','oignons']
const mots=noms.map(nom=>({
  nom,forme:produit(nom).slice(0,-nom.length).trim(),pluriel:defini(nom)==='les',
  feminin:defini(nom)==='la'||nom==='olives',
  image:nom==='cornichons'?'/lib/images/tcf/co/objets/cornichons.webp':imageGarniture(nom),
}))
// Le nombre de produits varie indépendamment du nombre de garnitures.
const transformations=noms.flatMap(n=>{
  const fin=' '+produit(n)
  return [
    ['un sandwich'+fin,'deux sandwichs'+fin],
    ['un wrap'+fin,'deux wraps'+fin],
    ['Je prends un sandwich'+fin+'.','Je prends deux sandwichs'+fin+'.'],
    ['Je veux un wrap'+fin+'.','Je veux deux wraps'+fin+'.'],
  ]
})
const pains=['fromage','chorizo','olives','oignons']
const mesures=['une tranche','deux tranches','un morceau','deux morceaux','une moitié']
const quantites=mesures.flatMap(m=>pains.map(n=>[m+' + '+garniture(n),m+' de pain '+produit(n)]))

export const sandwichs=parcours(1141,{
  formes:['au','à la','à l’','aux'],mots,transformations,
  debuts:['Je prends un sandwich','Tu veux un wrap','Il demande un sandwich','Elle préfère un wrap','Nous commandons un sandwich','Vous choisissez un wrap'],
  illustres:noms.filter(n=>!['olives','oignons'].includes(n)),
  consignes:{
    relier:'Reliez chaque forme à la bonne garniture.',
    indice:['Nommer la garniture','Lisez l’indice. Complétez avec au, à la, à l’ ou aux.'],
    genre:'Cochez le genre et le nombre de la garniture. Ajoutez au, à la, à l’ ou aux.',
    classer:'Classez les garnitures sous au, à la, à l’ ou aux.',
    aller:['Commander deux produits','Remplacez « un » par « deux ». Gardez la garniture.'],
    retour:['Commander un seul produit','Remplacez « deux » par « un ». Gardez la garniture.'],
    changer:['Changer de garniture','Réécrivez la commande avec la nouvelle garniture.','Je prends un sandwich au thon. → les olives → Je prends un sandwich aux olives.'],
    remplacer:['Complétez le nom du produit avec au, à la, à l’ ou aux.','Voici le thon. → Un sandwich au thon.'],
    images:['Reconnaître les garnitures','Observez chaque garniture. Complétez avec au, à la, à l’ ou aux.'],
    tableau:['Écrivez la quantité de pain et sa garniture.','Mesure et garniture','Commande de pain'],
    repondre:'Confirmez la commande. Répondez avec « je » et nommez la garniture.',
    demander:'Retrouvez la question du vendeur avec « vous ». Précisez la garniture.',
  },
  indice:m=>garniture(m.nom),
  changer:(m,n)=>['Je prends un sandwich '+produit(m.nom)+'.','Je prends un sandwich '+produit(n.nom)+'.',garniture(n.nom)],
  remplacer:m=>[['Voici','Un sandwich'],['Voici','Un wrap'],['Je vois','Je prends un wrap'],['Je vois','Je veux un sandwich']]
    .map(([a,b])=>[a+' …'+m.nom+'.',defini(m.nom),b+' …'+m.nom+'.',m.forme]),
  tableau:quantites,
  erreur:m=>m.forme==='au'?'à le':m.forme==='aux'?'à les':'au',
  dialogues:m=>{
    const fin=produit(m.nom)
    return [
      ['Vous prenez un sandwich '+fin+' ?','Oui, je prends un sandwich '+fin+'.'],
      ['Vous voulez un wrap '+fin+' ?','Oui, je veux un wrap '+fin+'.'],
      ['Vous commandez deux sandwichs '+fin+' ?','Oui, je commande deux sandwichs '+fin+'.'],
      ['Vous préférez deux wraps '+fin+' ?','Oui, je préfère deux wraps '+fin+'.'],
    ]
  },
})
