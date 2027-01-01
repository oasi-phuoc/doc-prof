import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import {lines,lower,vowel} from './support'
import lexique from '../../dossier/banques.json'

// Chaque tâche a un seul matériel indiqué. Le nombre porte sur les objets
// de l’action et non sur les outils. L’enseignant peut adapter chaque élément.
export const postes=lines(`
Découpez/découpe/trois/feuilles/les ciseaux
Tracez/trace/deux/traits/la règle
Effacez/efface/quatre/lettres/la gomme
Dessinez/dessine/deux/cercles/le compas
Complétez/complète/cinq/lignes/le stylo bleu
Signez/signe/deux/formulaires/le stylo noir
Collez/colle/trois/photos/la colle
Numérotez/numérote/six/pages/le crayon
Décorez/décore/quatre/cartes/le feutre vert
Soulignez/souligne/trois/titres/la règle
Mesurez/mesure/deux/côtés/la règle
Corrigez/corrige/cinq/erreurs/le stylo rouge
Entourez/entoure/trois/verbes/le feutre
Pliez/plie/deux/feuilles/la règle
Rangez/range/quatre/leçons/les intercalaires
Taillez/taille/trois/crayons/le taille-crayon
Écrivez/écrit/six/mots/le crayon gris
Marquez/marque/quatre/points/le feutre bleu
Coupez/coupe/deux/bandes de papier/les ciseaux
Recopiez/recopie/cinq/noms/le stylo
Fixez/fixe/deux/images/la colle
Coloriez/colorie/trois/dessins/les feutres
Barrez/barre/quatre/nombres/le crayon
Copiez/copie/deux/phrases/le stylo bleu
Reliez/relie/six/points/la règle
Redessinez/redessine/trois/roues/le compas
Classez/classe/cinq/textes/les intercalaires
Cochez/coche/quatre/cases/le crayon rouge
Enlevez/enlève/deux/traces de crayon/la gomme
Ajoutez/ajoute/trois/dates/le stylo noir
Notez/note/quatre/adresses/le crayon
Réparez/répare/deux/enveloppes/la colle
Séparez/sépare/six/étiquettes/les ciseaux
Prolongez/prolonge/trois/lignes/la règle
Remplissez/remplit/deux/fiches/le stylo
Préparez/prépare/quatre/ronds en papier/les ciseaux
Vérifiez/vérifie/deux/longueurs/la règle
Indiquez/indique/trois/lieux/le feutre
Changez/change/deux/chiffres/le stylo rouge
Assemblez/assemble/trois/parties du plan/la colle
Retirez/retire/deux/marques/la gomme
Reproduisez/reproduit/deux/arcs/le compas
Découpez/découpe/trois/étoiles/les ciseaux
Surlignez/surligne/quatre/expressions/le feutre jaune
Repassez/repasse/cinq/lettres/le stylo
Collez/colle/deux/bouts de papier/la colle
Inscrivez/inscrit/trois/prénoms/le crayon
Tracez/trace/deux/arcs de cercle/le compas
Découpez/découpe/six/tickets/les ciseaux
Dessinez/dessine/quatre/flèches/le feutre
`).map((s,i)=>({ref:i+1,mots:s.split('/')}))

export const outils=[
  ['un stylo','signer le formulaire'],['un crayon','écrire le brouillon'],['une gomme','effacer le trait'],
  ['une feuille de papier','faire une affiche'],['un compas','dessiner un cercle'],
  ['une règle','mesurer la page'],['un taille-crayon','tailler le crayon'],['des ciseaux','découper les étiquettes'],
  ['de la colle','fixer la photo'],['un feutre','colorier le titre'],
].map(([objet,geste])=>{
  const nom=objet.replace(/^(une? |des |de la )/,'')
  const carte=lexique.materiel.find(m=>m.word.endsWith(' '+nom))!
  return {objet,geste,image:carte.image}
})
export const reperesMateriel=['Action','Outil','Nombre']
export function quantiteObjet(nom:string){
  return (vowel(nom)?'combien d’':'combien de ')+nom
}
const champs:Record<number,Field[]>={
  331:['Verbe de la consigne','Nombre en lettres','Nom au pluriel','Outil avec article',{label:'Groupe à repérer',choices:reperesMateriel}],
  332:['Verbe après « on »','Nombre en lettres','Nom au pluriel','Outil avec article',{label:'Information manquante',choices:reperesMateriel}],
  333:['Action à l’infinitif',{label:'Objet demandé',choices:outils.map(r=>r.objet)}],
  334:['Verbe après « on »','Nom au pluriel'],
}
export function pratiqueMateriel(id:number,draw:number,n?:number,start?:number){
  const debut=(start??debutAtelier('materiel',id))%postes.length
  const base=shuffle(createRng(draw),postes)
  const ordre=shuffle(createRng(draw+15),reperesMateriel)
  const objets=outils.map(({objet,geste},i)=>({ref:i+1,texte:[geste,objet]}))
  const regle=objets.find(o=>o.texte[1]==='une règle')!
  const rangs=id===333?[regle,...shuffle(createRng(draw),objets.filter(o=>o!==regle))]:
    base.slice(debut).concat(base.slice(0,debut)).map(({ref,mots:[verbe,on,nombre,nom,outil]},i)=>({
      ref,texte:id===334?[on,nom]:[id===331?verbe:on,nombre,nom,outil,ordre[i%3]],
    }))
  const resultat=series('materiel-g'+id,rangs,n??etape('materiel',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([,objet,,,cible])=>{
      if(id===333&&!outils.some(r=>r.objet===objet))return 'Choisissez un objet illustré.'
      if(id<=332&&!reperesMateriel.includes(cible))return 'Choisissez l’action, l’outil ou le nombre.'
    })
  resultat.pool.preview=([a,b,c])=>id===333?b+' · '+a:id===334?'On '+a+' des '+b:lower(a)+' '+b+' '+c
  return resultat
}
