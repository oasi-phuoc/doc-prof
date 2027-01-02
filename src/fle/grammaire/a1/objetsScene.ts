import { createRng, shuffle } from '@/math/rng'
import { series, type Field } from '../../comprehension/practice'
import { etape } from './parcours'

// soutien-scolaire · G7.1, exercices 4 et 6 (public/gram/images/R2).
// Les positions sont vérifiées sur les dessins. Par exemple, la boîte verte
// est devant la table basse, et le ballon n’est pas sous le tabouret.
type Constat = [objet:string, lieu:string, erreur:string]
const observations:Constat[][]=[
  [
    ['un sac à main','sur la chaise','sous la chaise'],
    ['une lampe','sur la table','sous la table'],
    ['des livres','sur le sol','sur la table'],
    ['une boîte jaune','sous la table','sur la table'],
    ['un parapluie','devant la table','derrière la table'],
    ['une chaise','à gauche de la table','à droite de la table'],
    ['une plante','à droite de la table','à gauche de la table'],
    ['un lapin','près des livres','sur la chaise'],
    ['des crayons','dans un pot','dans le panier'],
  ],[
    ['un appareil photo','sur la chaise','sous la chaise'],
    ['un réveil','sur l’étagère','sur la chaise'],
    ['une tasse','sur le tabouret','sous le tabouret'],
    ['une valise','devant l’étagère','sur l’étagère'],
    ['un ballon','devant les chaussures','sous le tabouret'],
    ['une chaise','à gauche de l’étagère','à droite de l’étagère'],
    ['un tabouret','à droite de l’étagère','à gauche de l’étagère'],
    ['un chapeau','près de la valise','dans la valise'],
    ['un panier','sous la petite plante','sur la chaise'],
  ],[
    ['une lampe','sur l’étagère','sur la table basse'],
    ['un chapeau','sur le fauteuil','sous le fauteuil'],
    ['un bol bleu','sur la table basse','sur l’étagère'],
    ['une boîte verte','devant la table basse','sous la table basse'],
    ['une table basse','devant l’étagère','derrière l’étagère'],
    ['une plante haute','à gauche de l’étagère','à droite de l’étagère'],
    ['un fauteuil','à droite de l’étagère','à gauche de l’étagère'],
    ['un cactus','près du bol','dans le bol'],
    ['un sac à dos','devant la grande plante','sur le fauteuil'],
  ],
]

// Les deux questions ne visent pas le même geste. L’indice sert à identifier
// un seul objet, le lieu sert à faire l’inventaire de ce qu’on y voit.
type Indice = [objet:string, indice:string, lieu:string]
const indices:Indice[][]=[
  [
    ['un sac à main','L’objet noir sur la chaise','sur la chaise rouge'],
    ['une boîte','L’objet jaune sous la table','sous la table'],
    ['une lampe','L’objet bleu à gauche du cadre','à gauche du cadre'],
    ['un lapin','La peluche près des livres','à droite des livres'],
    ['un panier','L’objet avec des anses devant la chaise','devant la chaise'],
    ['un casque','L’objet blanc près des lunettes','entre le parapluie et les lunettes'],
    ['un parapluie','L’objet vert avec une poignée','entre le panier et le casque'],
  ],[
    ['un appareil photo','L’objet noir sur la chaise','sur la chaise'],
    ['une tasse','L’objet orange sur le tabouret','sur le tabouret'],
    ['un ours en peluche','Le jouet sous les livres','sous les livres'],
    ['un réveil','L’objet rond à gauche du cadre','à gauche du cadre'],
    ['un coussin','L’objet rouge devant la valise','devant la valise'],
    ['un ballon','L’objet rond devant les chaussures','devant les chaussures'],
    ['un chapeau','L’objet beige à côté de la valise','entre la valise et les chaussures'],
  ],[
    ['un chapeau','L’objet beige sur le fauteuil','sur le fauteuil'],
    ['un bol','L’objet bleu sur la table basse','à gauche du cactus'],
    ['un sac à dos','L’objet rouge devant la plante','devant la grande plante'],
    ['une boîte','L’objet vert devant la table basse','devant la table basse'],
    ['un bateau','Le jouet au-dessus du ballon','au-dessus du ballon'],
    ['un réveil','L’objet rond à droite du bateau','à droite du bateau'],
    ['un cactus','La petite plante à côté du bol','à droite du bol'],
  ],[
    ['un coussin','L’objet vert sur la chaise','sur la chaise bleue'],
    ['un panier','L’objet sous la table','sous la table'],
    ['une casquette','L’objet noir et blanc devant la chaise','devant la chaise'],
    ['une lampe','L’objet rouge sur le tabouret','sur le tabouret'],
    ['un sac à dos','L’objet jaune près du ballon','devant le tabouret'],
    ['un vase','L’objet bleu sur la table','entre le réveil et le cadre'],
    ['un skateboard','L’objet à roulettes devant le panier','entre la casquette et le ballon'],
  ],[
    ['un chien','L’animal sur le coussin','sous la table'],
    ['une tasse','L’objet rouge sur la table','entre le vase et l’ordinateur'],
    ['un vase','L’objet bleu sous les fleurs','à gauche de la tasse'],
    ['un ordinateur','L’objet gris sur la table','à droite de la tasse'],
    ['un sac à main','L’objet brun sur la chaise','sur la chaise verte'],
    ['un ours en peluche','Le jouet à côté de la lampe','à droite de la lampe'],
    ['une boîte','L’objet bleu à pois','derrière la table'],
  ],[
    ['un chat','L’animal sous la table','sous la table'],
    ['une lampe','L’objet noir au-dessus de la table','au-dessus de la table'],
    ['un livre','L’objet bleu sur la table','sur la table'],
    ['une plante','Dans le pot, à droite de la table','dans le pot'],
    ['une boîte','L’objet en carton derrière la table','derrière la table'],
    ['un sac à dos','L’objet bleu sur la chaise','sur la chaise'],
    ['un ballon','L’objet rond devant le chat','devant le chat'],
  ],
]

// Les paires de la production écrite sont orientées pour permettre une
// réponse naturelle avec « il y a ». La première expression reste à nommer.
const paires:[objet:string, repere:string, reponse:string][][]=[
  [
    ['le coussin','la chaise','Sur la chaise, il y a un coussin.'],
    ['la lampe','la table','À droite de la table, il y a une lampe.'],
    ['les fleurs','le vase','Dans le vase, il y a des fleurs.'],
    ['le sac','la chaise','À droite de la chaise, il y a un sac.'],
    ['le coffre','la couverture','Au-dessus de la couverture, il y a un coffre.'],
    ['le ballon','le tabouret','Devant le tabouret, il y a un ballon.'],
    ['le réveil','la table','Sur la table, il y a un réveil.'],
    ['le panier','la chaise','À droite de la chaise, il y a un panier.'],
    ['la casquette','la chaise','Devant la chaise, il y a une casquette.'],
    ['le tabouret','la table','À droite de la table, il y a un tabouret.'],
    ['le coussin','le tabouret','À gauche du tabouret, il y a un coussin.'],
    ['la lampe','le tabouret','Sur le tabouret, il y a une lampe.'],
    ['le sac','la table','À droite de la table, il y a un sac.'],
    ['le coffre','la chaise','À droite de la chaise, il y a un coffre.'],
  ],[
    ['la chaise','le coussin','À gauche du coussin, il y a une chaise.'],
    ['le chien','la chaise','À droite de la chaise, il y a un chien.'],
    ['la lampe','la table','À droite de la table, il y a une lampe.'],
    ['les fleurs','le vase','Dans le vase, il y a des fleurs.'],
    ['la tasse','la table','Sur la table, il y a une tasse.'],
    ['la boîte','la table','Derrière la table, il y a une boîte.'],
    ['l’ordinateur','la table','Sur la table, il y a un ordinateur.'],
    ['la peluche','la chaise','À droite de la chaise, il y a une peluche.'],
    ['le ballon','la table','Devant la table, il y a un ballon.'],
    ['le sac','la chaise','Sur la chaise, il y a un sac.'],
    ['le chien','la peluche','À gauche de la peluche, il y a un chien.'],
    ['la tasse','l’ordinateur','À gauche de l’ordinateur, il y a une tasse.'],
    ['le coussin','la chaise','À droite de la chaise, il y a un coussin.'],
    ['la boîte','le sac','À droite du sac, il y a une boîte.'],
  ],[
    ['le chat','la chaise','À droite de la chaise, il y a un chat.'],
    ['la lampe','la table','Au-dessus de la table, il y a une lampe.'],
    ['le livre','la table','Sur la table, il y a un livre.'],
    ['la plante','le pot','Dans le pot, il y a une plante.'],
    ['la boîte','la table','Derrière la table, il y a une boîte.'],
    ['le sac','la chaise','Sur la chaise, il y a un sac.'],
    ['le ballon','la table','Devant la table, il y a un ballon.'],
    ['le chat','le livre','Il y a un chat sous la table, juste en dessous du livre.'],
    ['la plante','la table','À droite de la table, il y a une plante.'],
    ['le pot','la table','À droite de la table, il y a un pot.'],
    ['le livre','la chaise','À droite de la chaise, il y a un livre.'],
    ['la boîte','la chaise','À droite de la chaise, il y a une boîte.'],
  ],
]

type Question={prompt:string,answer:string,solution?:string}
export function pratiqueScene(id:number,draw:number,quantity?:number) {
  const [,,initial,max]=etape('descriptionLieu',id)!
  const rng=createRng(draw+id*1531)
  const n=Math.abs(draw)%6
  // Pour un tirage commun, les quatre ateliers utilisent quatre images distinctes.
  const scene=id===107?n%3:id===110?3+n%3:id===108?(n+1)%6:(n+2)%6
  const image='/lib/images/grammaire/fle/lieux/description-'+(scene+1)+'.webp'
  let rows:Question[]
  let fields:Field[]
  if(id===107){
    const truth=shuffle(rng,[true,false,true,false,true,false])
    rows=shuffle(rng,observations[scene]).map(([objet,lieu,erreur],i)=>{
      const ok=truth[i%truth.length]
      return {prompt:'Il y a '+objet+' '+(ok?lieu:erreur)+'.',answer:ok?'Vrai':'Faux',solution:'Il y a '+objet+' '+lieu+'.'}
    })
    fields=['Affirmation',{label:'Réponse',choices:['Vrai','Faux']},'Phrase exacte']
  }else if(id===110){
    rows=shuffle(rng,paires[scene-3]).slice(0,max).map(([a,b,answer])=>({prompt:a+' · '+b,answer}))
    fields=['Deux éléments','Réponse possible']
  }else{
    rows=shuffle(rng,indices[scene]).map(([objet,indice,lieu])=>id===108
      ? {prompt:indice+', qu’est-ce que c’est ?',answer:'C’est '+objet+'.'}
      : {prompt:'Qu’est-ce qu’il y a '+lieu+' ?',answer:'Il y a '+objet+'.'})
    fields=['Question','Réponse possible']
  }
  const bank=series('descriptionLieu-g'+id+'-'+draw,rows,quantity??initial,fields,
    r=>[r.prompt,r.answer,...(r.solution?[r.solution]:[])],
    (r,[prompt,answer,solution])=>({...r,prompt,answer,solution}))
  return {...bank,image}
}
