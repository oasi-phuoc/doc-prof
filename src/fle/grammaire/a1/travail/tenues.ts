import {lecon,liste,modele,distincts} from '../cahier/modele'
import {paires} from './rayon'

export const haut=['pull','chemise','débardeur','blouson','veste','tee-shirt']
export const tete=['bonnet','casquette','bandeau','chapeau']
const accessoires=[...tete,'gants','écharpe','lunettes de soleil']
const couleurs=['noir','gris','vert','bleu','blanc','violet','marron','orange']
const accords=couleurs.slice(0,6)
const tenues=['gants','chaussures','chemise','pull','casquette','survêtement','blouson','doudoune','bonnet','chaussettes']
const alternance=tenues.flatMap((mot,i)=>[0,1,2,3,4].map(k=>[mot,couleurs[(i+k)%8]]))
const portraits=accessoires.flatMap((mot,i)=>accessoires.filter(m=>m!==mot).map((m,k)=>[mot,m,(k+i+(k>=i?1:0))%2?'Elle':'Elles']))
const hauts=paires(haut,'01 34 51 23 12 04 53 41 21 03')
const scenes=hauts.flatMap(([a,b],i)=>[0,1,2,3,4].map(k=>[a,accords[(i+k+2)%6],b,accords[(i+k+4)%6]]))
const mysteres=paires(tete,'01 12 20 03 31 23 10 02 32 13')
const indices=mysteres.flatMap(([a,b],i)=>{
  const habits=paires(haut,i<6?'01 12 23 34 45':'02 13 24 35 40')
  return habits.map(([h,k])=>[h,a,b,k])
})
const couleursDuo=(nom:string)=>liste(nom,accords)
const hautsDuo=(nom:string)=>liste(nom,haut)
const tetesDuo=(nom:string)=>liste(nom,tete)
export const habits={
  tenue:lecon('tenue',3,{
    id:'tenue-porter',title:'Dire ce qu’une personne porte',
    scene:['Elle [porte] des gants noirs.','Elles [portent] un bonnet.'],
    rule:'Pour conjuguer « porter » au présent, je regarde la personne qui porte le vêtement. J’accorde la couleur avec le vêtement.',
    head:['Une personne','Plusieurs personnes'],
    rows:[['Je [porte] un pull.','Nous [portons] un pull.'],['Tu [portes] un bonnet.','Vous [portez] un bonnet.'],['Elle [porte] des gants.','Elles [portent] des gants.']],
    change:'Que faut-il changer ?',why:'Si je change de personne, je regarde le verbe. Si je change de vêtement, je regarde le nom et la couleur.',
    pairs:[['Il [porte] une chemise.','Ils [portent] une chemise.'],['Elle porte un pull [vert].','Elle porte des chaussures [vertes].']],
    remember:'Le nombre de vêtements ne change rien au verbe. Une personne porte deux gants. Deux personnes portent des gants.',
  },{
    491:modele('Reconnaître la tenue','Cochez le portrait qui correspond à la phrase.',2,
      'Vérifiez le nombre de personnes et l’accessoire. « Elle porte » désigne une personne et « elles portent » en indique plusieurs.',
      [liste('Bon accessoire',accessoires),liste('Autre accessoire',accessoires),liste('Sujet',['Elle','Elles'])],portraits,distincts),
    492:modele('Changer le sujet','Remplacez « je » par « elle », puis par « elles ». Gardez la même tenue.',2,
      'Au pluriel, « elles portent » se termine par « ent ». Ne modifiez ni le vêtement ni sa couleur.',
      [liste('Vêtement',tenues),liste('Couleur',couleurs)],alternance),
    493:modele('Réparer les légendes','Échangez les noms des vêtements. Gardez la couleur de chaque personne et accordez-la.',2,
      'Les personnages ont échangé le type de vêtement. Les couleurs restent à leur place et s’accordent avec les nouveaux noms.',
      [hautsDuo('Lina'),couleursDuo('Couleur de Lina'),hautsDuo('Ali'),couleursDuo('Couleur d’Ali')],scenes,
      ([a,b,c,d])=>distincts([a,c])??distincts([b,d])),
    494:modele('Faire deviner','Faites reconnaître le portrait indiqué. Donnez deux indices avec « porter ».',2,
      'Réponse possible. Un seul indice ne suffit pas. Vérifiez que les deux phrases ensemble désignent la bonne personne.',
      [hautsDuo('Vêtement à deviner'),tetesDuo('Accessoire à deviner'),tetesDuo('Autre accessoire'),hautsDuo('Autre vêtement')],indices,
      ([a,b,c,d])=>distincts([a,d])??distincts([b,c])),
  }),
}
