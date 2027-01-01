import {lecon,liste,modele,distincts} from '../cahier/modele'
import {paires} from './rayon'

const objets=['sac à main','parapluie','lunettes de soleil','ceinture','foulard','anneau','chapeau','broche','nœud papillon','sacoche','pochette de soirée','sandales','bottes','barrette','béret']
const accessoire=(label:string)=>liste(label,objets)
const vitrines=paires(objets,`
13 54 02 67 8b 9c 1a 4d 3e b5
bd ad e2 07 18 29 34 56 6c 7d
80 9a b1 c3 de e5 09 16 2b 3a
cd 58 69 7a 8d 9e 0b 12 24 35
48 5a 6d 7e 8c d0 ab ce d1 be`)
const simples=objets.filter(o=>!['lunettes de soleil','sandales','bottes'].includes(o))
const changements=paires(simples,`
20 14 32 40 a5 86 73 09 51 97
56 01 17 24 31 48 b0 75 82 93
54 46 10 29 38 03 61 78 85 a2
58 42 16 28 30 07 64 79 81 b5
59 47 12 a6 35 08 63 b2 84 91`)
const etiquettes=vitrines.map(([a,b],i)=>[a,b,...['anneau',...objets.slice(i%15),...objets].filter(c=>![a,b].includes(c)).slice(i%3,i%3+1)])
etiquettes[0]=['anneau','chapeau','lunettes de soleil']
const retrait=vitrines.map(([a,b])=>[b,a])
retrait[0]=['broche','bottes']
export const vitrine={
  accessoires:lecon('accessoires',6,{
    id:'objets-montrer',title:'Montrer un accessoire',
    scene:['À qui sont [ces] lunettes ?','[Cette] ceinture et [cet] anneau sont à moi.'],
    rule:'Pour montrer un accessoire, je remplace « le », « la » ou « les » par un mot qui dépend du genre et du nombre du nom.',
    head:['Le nom','Je montre'],
    rows:[['Un sac','[ce] sac'],['Un anneau','[cet] anneau'],['Une ceinture','[cette] ceinture'],['Des bottes','[ces] bottes']],
    change:'Un ou plusieurs ?',why:'Devant un nom masculin singulier qui commence par une voyelle, je dis « cet ». Au pluriel, je choisis toujours « ces ».',
    pairs:[['[Cet] anneau','[Ces] anneaux'],['[Ce] chapeau','[Ces] chapeaux'],['[Cette] broche','[Ces] broches']],
    remember:'On dit « ce chapeau » et « cet anneau ». Avec un nom féminin, on garde « cette », même devant une voyelle, comme dans « cette écharpe ».',
  },{
    471:modele('Suivre le geste','Suivez la flèche. Entourez les mots qui désignent l’objet montré.',2,
      'La flèche pointe le numéro de la vitrine. Vérifiez le déterminant et le nom ensemble.',
      [accessoire('Vitrine choisie'),accessoire('Autre vitrine')],vitrines,distincts),
    472:modele('Rendre les étiquettes','Complétez avec « ce », « cet », « cette » ou « ces ».',3,
      '« Cet » précède « anneau ». Au pluriel, utilisez « ces ».',
      [accessoire('Mon objet'),accessoire('Mon autre objet'),accessoire('Votre objet')],etiquettes,
      a=>new Set(a).size===3?undefined:'Choisissez trois accessoires différents.'),
    473:modele('Réunir deux objets','Réécrivez le premier groupe au pluriel, puis le second au singulier.',2,
      'Au pluriel, remplacez le déterminant par « ces ». Au singulier, retrouvez le genre et vérifiez la première lettre.',
      [liste('Un objet',simples),liste('Deux objets',simples)],changements,distincts),
    474:modele('Retrouver ses affaires','Au guichet, réclamez les deux accessoires avec deux démonstratifs.',2,
      'Réponse possible. Acceptez aussi « Je cherche » suivi des deux accessoires avec leur démonstratif.',
      [accessoire('Premier accessoire'),accessoire('Second accessoire')],retrait,distincts),
  }),
}
