import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import {lines} from './support'

// Les deux jours appartiennent à la même semaine. La première colonne donne
// la personne qui réalise la tâche, jamais celle qui a donné le travail.
export const notesClasse=lines(`
Mila/lire/la page 8/lundi/jeudi
Amir/rendre/le cahier de maths/mardi/vendredi
Zoé/finir/le livre de lecture/lundi/mercredi
Rami/chercher/trois mots du dictionnaire/mercredi/jeudi
Emma/réviser/le texte de l’examen/jeudi/vendredi
Luc/présenter/le premier exemple/mardi/mercredi
Nora/souligner/les titres en jaune/lundi/mardi
Alan/copier/la page 15/mercredi/vendredi
Inès/préparer/le texte de théâtre/mardi/jeudi
Marc/dessiner/les étapes de l’exercice/lundi/vendredi
Lola/relire/le brouillon de la lettre/jeudi/vendredi
Yann/changer/le deuxième exemple/lundi/jeudi
Alba/choisir/une image pour le livre/mardi/mercredi
Sandro/préparer/la lecture à voix haute/lundi/mercredi
Maya/présenter/le début du roman/mercredi/jeudi
Idris/noter/les devoirs dans le cahier/lundi/mardi
Sara/recopier/les phrases en bleu/mardi/vendredi
Diego/rapporter/le livre de français/lundi/vendredi
Lina/vérifier/le sens du mot « rue »/mercredi/vendredi
Hugo/réviser/les questions du test/mardi/jeudi
Sofia/rendre/le travail de groupe/lundi/mardi
Ali/colorier/le dessin de la page 3/mercredi/jeudi
Yara/compléter/le tableau du cahier/lundi/jeudi
Tao/traduire/le titre du texte/mardi/vendredi
Fiona/terminer/l’exercice de calcul/jeudi/vendredi
Moussa/écrire/une idée par ligne/mardi/mercredi
Simone/inventer/deux exemples/lundi/mercredi
Paul/chercher/le nom du livre/mercredi/vendredi
Nina/lire/le dialogue de la page 9/mardi/jeudi
Dani/raconter/la fin du roman/lundi/vendredi
Aya/faire/les devoirs de géographie/mercredi/jeudi
Jo/numéroter/les pages du cahier/lundi/mardi
Iris/rapporter/les livres de classe/mardi/jeudi
Ruben/vérifier/le genre des mots/lundi/vendredi
Samia/préparer/le dossier de l’examen/mardi/vendredi
Malik/signer/le cahier de lecture/jeudi/vendredi
Carla/surligner/les dates du texte/lundi/mercredi
Omar/résumer/la page 20/mardi/mercredi
Fatima/apprendre/les noms des villes/lundi/jeudi
Noé/finir/l’exercice sur les sons/mercredi/vendredi
Aïcha/envoyer/le premier brouillon/mardi/mercredi
Léo/ajouter/le pluriel dans l’exemple/jeudi/vendredi
Amina/dessiner/la carte du lac/lundi/vendredi
Éric/relire/les paroles du dialogue/mardi/jeudi
Ava/résumer/le premier chapitre/mercredi/jeudi
Ivan/envoyer/les devoirs de français/lundi/mardi
Elena/écrire/le titre du livre/lundi/mercredi
Oscar/enregistrer/la lecture du texte/mardi/vendredi
Jade/rendre/l’exercice 4/mercredi/vendredi
Sami/corriger/les réponses du cahier/lundi/jeudi
`).map((s,i)=>({ref:i+1,mots:s.split('/')}))

const dates=['lundi','mardi','mercredi','jeudi','vendredi']
const travail=['Nom de la personne','Action à l’infinitif','Objet de l’action']
const echeance={label:'À faire pour',choices:dates}
const champs:Record<number,Field[]>={
  341:[...travail,echeance],
  342:[...travail,{label:'Mot interrogatif',choices:['Qui','quoi']}],
  343:['Travail',{label:'Jour de la consigne',choices:dates},echeance],
  344:['Travail à préparer',echeance],
}
export function pratiqueCahier(id:number,draw:number,n?:number,start?:number){
  const debut=(start??debutAtelier('devoirs',id))%notesClasse.length
  const base=shuffle(createRng(draw),notesClasse)
  const rangs=base.slice(debut).concat(base.slice(0,debut)).map(({ref,mots:[qui,action,objet,donne,pour]},i)=>{
    const texte=id===341?[qui,action,objet,pour]:id===342?[qui,action,objet,(i+draw)%2?'Qui':'quoi']:
      id===343?[action+' '+objet,donne,pour]:[action+' '+objet,pour]
    return {ref,texte}
  })
  const resultat=series('devoirs-g'+id,rangs,n??etape('devoirs',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([,b,c,d])=>{
      if(id===342&&!['Qui','quoi'].includes(d))return 'Demandez la personne ou la tâche.'
      if(id===343&&dates.indexOf(b)>=dates.indexOf(c))return 'Choisissez une échéance après le jour de la consigne.'
    })
  resultat.pool.preview=([a,b,c,d])=>id===341?a+' doit '+b+' '+c+' pour '+d:id===342?d+' · '+b+' '+c:a+' · '+b
  return resultat
}
