import { createRng, shuffle } from '@/math/rng'
import { series, type Field } from '../../../comprehension/practice'
import { rencontres } from './modeles'
import { saluer } from './saluer'
import { identite } from './identite'
import { nationalites, metiers } from './travail'
import { civil, parente } from './proches'
import type { Cas } from './principes'

const banques:Record<string,(id:number,seed:number)=>Cas[]>={
  salutations:saluer,identite,nationalites,metiers,etatCivil:civil,parente,
}

const phrase=['Phrase','Réponse']
const choix=['Choix 1','Choix 2','Choix 3']
const triple=['Phrase avec …','Réponse',...choix]
const double=['Phrase 1','Réponse 1','Phrase 2','Réponse 2']
const groupes=['Phrase à reconstituer']
const lettre={label:'Lettre correcte',choices:['A','B','C']}
const champs:Record<number,Field[]>={
  1001:['Situation 1','Question 1','Situation 2','Question 2','Réponse'],
  1002:['Formule',{label:'Registre · A formel, B informel, AB les deux',choices:['A','B','AB']}],
  1003:['Portrait 1','Question 1','Portrait 2','Question 2'],
  1004:groupes,
  1005:['Situation','Réponse','Première réplique','Seconde réplique avec …'],
  1006:['Situation','Réponse','Première réplique avec …','Seconde réplique'],
  1007:['Repère','Réponse','Phrase avec …',...choix],
  1008:['Portrait 1','Réponse','Portrait 2','Phrase avec …'],
  1009:phrase,
  1010:['Badge','Réponse','Phrase avec …',...choix],
  1011:['Phrase','Sujet','Verbe'],
  1012:double,
  1013:groupes,
  1014:['Champ 1','Réponse 1','Champ 2','Réponse 2','Question 1','Question 2'],
  1015:['Champ connu','Question attendue','Champ manquant','Réponse au guichet'],
  1016:['Trajet','Réponse','Départ','Arrivée'],
  1017:['Trajet','Réponse','Départ','Arrivée'],
  1018:['Prénom','Phrase','Pays de départ'],
  1019:triple,
  1020:['Situation',lettre],
  1021:['Fiche','Réponse','Phrase avec …'],
  1022:['Fiche 1','Réponse','Fiche 2'],
  1023:['Personne','Provenance','Départ','Présentation','Nationalité'],
  1024:['Badge','Réponse','Phrase avec …','Choix 1','Choix 2'],
  1025:phrase,
  1026:['Badge 1','Réponse','Badge 2','Légende avec …'],
  1027:triple,
  1028:phrase,
  1029:double,
  1030:['Métier','Exemple 1','Activité','Exemple 2','Équipement'],
  1052:['Déclaration A','Reformulation A','Déclaration B','Reformulation B'],
  1053:phrase,
  1054:[...double,'Phrase 3','Réponse 3'],
  1055:double,
  1056:['Phrase A',lettre,'Phrase B','Phrase C','Correction'],
  1057:['Message','Correction','Légende','Mot à utiliser'],
  1058:['Phrase','Réponse','Portrait 1','Portrait 2'],
  1059:['Indices','Phrase possible'],
  1060:['Carte 1','Légende 1','Carte 2','Légende 2'],
  1061:['Phrase','Préposition 1','Préposition 2','Frère ou sœur','Parent','Enfant 1','Enfant 2'],
  1062:['Fiche','Lien','Phrase avec …'],
  1063:['Données','Début 1','Fin 1','Début 2','Fin 2','Début 3','Fin 3'],
  1064:['Phrase','Préposition 1','Préposition 2'],
  1065:phrase,
  1066:['Phrase attendue','Parent','Enfant','Lien'],
  1067:['Phrase','Réponse','Indice'],
  1068:[...double,'Parent','Enfant','Conjoint ou conjointe'],
  1069:['Portrait 1','Phrase 1','Portrait 2','Phrase 2','Enfant'],
  1070:['Personne','Couple','Frère ou sœur','Partenaire','Enfant','Question','Réponse','Lien','Fratrie','Lien avec l’enfant'],
}

export function pratiqueRencontres(unit:string,id:number,draw:number,n?:number) {
  const [,,initial,max]=rencontres[unit][id]
  const source=banques[unit](id,draw%2147483647)
  const rows=draw && ![1002,1019,1020].includes(id)?shuffle(createRng(draw+id*5101),source):source
  const repere=[1007,1010,1024].includes(id)?3:2
  const {valeurs}=rows[0]
  const selection=series<Cas>(unit+'-cahier-'+id,rows,Math.min(max,Math.max(1,n??initial)),champs[id],
    r=>r.valeurs,(r,valeurs)=>({...r,valeurs}),1,v=>{
      if(v.some(s=>!s.trim()))return 'Complétez les champs de la fiche.'
      if(v.some((s,k)=>s.split('…').length!==valeurs[k].split('…').length))
        return 'Gardez les emplacements des réponses indiqués par le signe « … ».'
      if([1007,1010,1019,1024,1027].includes(id)){
        const choix=v.slice(repere)
        if(new Set(choix).size!==choix.length || !choix.includes(v[1]))return 'Proposez des choix différents, dont la bonne réponse.'
      }
      if(id===1011 && !v[0].startsWith(v[1]+' '+v[2]+' '))return 'Gardez le sujet et le verbe au début de la phrase.'
      if([1004,1013].includes(id) && !v[0].endsWith('?'))return 'Gardez le point d’interrogation.'
      if(id===1066 && v[0]!==v[1]+' est '+v[3]+' '+(/^[aeioué]/i.test(v[2])?'d’':'de ')+v[2]+'.')
        return 'La phrase et les trois données du mini-arbre doivent correspondre.'
      if([1020,1056].includes(id) && !lettre.choices.includes(v[1]))return 'Choisissez A, B ou C.'
    })
  selection.pool.preview=v=>[1004,1013,1066].includes(id)?v[0]:
    (id===1007||id===1010||id===1024||id===1062)?v[0]+' · '+v[2]:
    [1014,1022,1023,1026,1052,1060,1069].includes(id)?v[0]+' · '+v[2]:v[0]
  return selection
}
