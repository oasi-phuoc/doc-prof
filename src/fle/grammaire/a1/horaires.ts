import { makeBank } from '../model'
import { lines, task, cap } from '../a1/support'

// Chaque agenda contient trois heures du même jour. Celle du récit est à
// comparer aux deux autres. La position de l’heure varie dans l’énoncé.
const agenda=lines(`
7 h/9 h/12 h/je marche à l’aube
17 h/8 h/20 h/nous quittons le musée en fin d’après-midi
22 h/18 h/15 h/les lumières du stade s’éteignent
10 h/13 h/6 h/tu reviens du marché avec le pain
12 h/9 h/7 h/la cloche sonne à midi
6 h/11 h/16 h/les pêcheurs partent au lever du soleil
19 h/21 h/14 h/je ferme le magasin le soir
16 h/10 h/13 h/les enfants mangent leur goûter
5 h/8 h/11 h/elle allume la lumière dans la cuisine
14 h/12 h/18 h/on visite le château cet après-midi
23 h/16 h/20 h/le dernier bus passe dans la nuit
9 h/11 h/17 h/vous ouvrez les volets le matin
12 h/18 h/7 h/je dîne avec mes collègues à midi
6 h/14 h/9 h/le ciel devient rose au-dessus du lac
20 h/15 h/11 h/nous regardons le coucher du soleil
15 h/13 h/19 h/ma sœur revient de son cours de danse
8 h/16 h/10 h/tu prends un café à la gare
21 h/17 h/8 h/les voisins rentrent au crépuscule
11 h/14 h/7 h/le facteur apporte les lettres du matin
7 h/12 h/9 h/mon frère prépare le déjeuner
18 h/14 h/9 h/je retrouve ma famille pour le souper
13 h/17 h/12 h/vous reprenez le travail après le dîner
6 h/10 h/8 h/la boulangère vend ses premiers croissants
19 h/8 h/16 h/les joueurs quittent le terrain avant la nuit
9 h/13 h/7 h/nous dessinons le ciel du matin
16 h/17 h/20 h/elle prépare le goûter pour ses amis
23 h/21 h/18 h/le gardien éteint les lampes avant minuit
10 h/14 h/8 h/tu réserves une table pour midi
11 h/16 h/19 h/la famille commence sa promenade en forêt
17 h/9 h/12 h/je rends mes livres en fin de journée
8 h/7 h/11 h/les maçons chargent le camion le matin
14 h/15 h/18 h/on ouvre les portes pour la fête
22 h/20 h/16 h/vous admirez les étoiles dans le ciel
12 h/10 h/15 h/la cantine sert le repas de midi
9 h/14 h/16 h/les élèves entrent dans la cour
18 h/16 h/11 h/le train arrive à Genève le soir
7 h/11 h/6 h/ma mère arrose le jardin au soleil
5 h/9 h/12 h/nous cherchons nos vélos à l’aube
15 h/8 h/12 h/tu fais la sieste cet après-midi
20 h/18 h/22 h/les musiciens jouent au coucher du soleil
6 h/8 h/19 h/je sors avec le chien au lever du jour
21 h/13 h/17 h/les visiteurs rentrent à la nuit tombée
13 h/16 h/10 h/on range la salle après le repas
8 h/14 h/18 h/vous achetez le journal du matin
19 h/10 h/15 h/la bibliothèque ferme ses portes ce soir
11 h/9 h/13 h/nous goûtons la tarte avant midi
7 h/12 h/17 h/les clients arrivent pour le petit déjeuner
16 h/11 h/14 h/un nuage cache la lumière du soleil
18 h/15 h/21 h/tu attends le bus en début de soirée
10 h/15 h/12 h/l’équipe fait une pause dans la matinée`)

const moments=makeBank('tempsJournee',
  'D’abord annonce la première action. Puis ou ensuite annoncent la suivante. Enfin annonce la dernière.',
  'Écrivez la phrase en commençant par le mot qui indique la place de cette action.',
  agenda.map((row,i)=>{
    const [heure,a,b,action]=row.split('/')
    const heures=[heure,a,b]
    const rang=[...heures].sort((x,y)=>parseInt(x)-parseInt(y)).indexOf(heure)
    const mots=['D’abord',i%2?'Puis':'Ensuite','Enfin']
    const mot=mots[rang]
    const rangs=['la première','la deuxième','la dernière']
    const heuresDuJour=[...heures.slice(i%3),...heures.slice(0,i%3)].join(' · ')
    const indice=heuresDuJour+' → '+heure
    const source=cap(action)+'.'
    const reason=heure+' correspond à '+rangs[rang]+' action de la journée.'+
      (rang===1?' On peut dire « puis » ou « ensuite ».':'')
    return task('['+mot+'] '+action+'.',mots.filter(m=>m!==mot),source,
      'Indiquez la place de '+heure+' parmi ces trois heures · '+heuresDuJour+'.',
      'Programme · '+heuresDuJour+'. À '+heure+', '+action+'. Quel mot indique la place de cette action ?',
      indice,reason)
  }),2)

// Les heures fixent le sens des noms de repas en Suisse romande.
// L’infinitif distingue la rencontre au lieu convenu du début du repas.
const repas=lines(`
7 h/petit déjeuner/Je/m/à table avec une tartine de miel
12 h/dîner/Nous/r/à la cantine pour le poisson du jour
19 h/souper/Les invités/m/à table autour de la fondue
8 h/déjeuner/Tu/r/avec ta sœur devant la boulangerie
12 h/dîner/Vous/m/à table près du buffet de salades
18 h/souper/Lina/r/avec ses parents au restaurant du port
6 h/petit déjeuner/Le boulanger/m/à table avant les premières livraisons
13 h/dîner/Les élèves/r/dans le parc avec leurs sandwichs
20 h/souper/Je/m/à table quand le poulet est cuit
7 h/déjeuner/Nous/m/à table après le café de maman
12 h/dîner/Tu/m/à table pour manger ton riz
19 h/souper/Vous/r/chez Paul pour la soupe de légumes
8 h/petit déjeuner/On/r/au café de la gare avant le train
12 h/dîner/Mon père et moi/m/à table sous le parasol
18 h/souper/Les voisins/r/au jardin autour du gril
7 h/déjeuner/Je/r/avec mon ami pour un verre de lait
13 h/dîner/La famille/m/à table au retour du marché
20 h/souper/Tu/r/avec tes collègues à la pizzeria
6 h/petit déjeuner/Vous/m/à table dès le réveil
12 h/dîner/Les ouvriers/m/à table dans la salle de pause
19 h/souper/Nous/r/sur la terrasse pour les pâtes
8 h/déjeuner/Ma fille/m/à table devant son bol de céréales
12 h/dîner/Je/r/avec les autres stagiaires au self
18 h/souper/Ta mère et toi/m/à table après les courses
7 h/petit déjeuner/Les enfants/r/dans la cuisine pour le chocolat chaud
13 h/dîner/Tu/m/à table en face de ta grand-mère
20 h/souper/Mon frère/m/à table pour le gratin de pommes de terre
6 h/déjeuner/Nous/r/près du four à pain
12 h/dîner/Vous/r/au bord du lac avec vos pique-niques
19 h/souper/Elles/m/à table devant les assiettes de saumon
8 h/petit déjeuner/Je/m/à table en pyjama le dimanche
12 h/dîner/Le groupe/r/devant le camion de crêpes
18 h/souper/Tu/m/à table avec une soupe bien chaude
7 h/déjeuner/Vous/r/à la cafétéria avant les cours
13 h/dîner/Nos cousins/m/à table à la fin du match
20 h/souper/Nous/m/à table pour partager une pizza
6 h/petit déjeuner/L’équipe/r/au chalet autour du pain frais
12 h/dîner/Je/m/à table chez mon oncle à Sion
19 h/souper/Tes amis/r/à la buvette pour la viande grillée
8 h/déjeuner/Tu/r/avec les guides à l’hôtel
12 h/dîner/Vous/m/à table avec le directeur de l’école
18 h/souper/Mes sœurs et moi/r/au foyer pour le repas du soir
7 h/petit déjeuner/Les garçons/m/à table avec du yaourt et de la confiture
13 h/dîner/Anna/m/à table près de la fenêtre ouverte
20 h/souper/Je/r/avec mes voisins au festival de cuisine
6 h/déjeuner/Nous/m/à table pour goûter les biscuits de Julie
12 h/dîner/Luc et toi/r/devant la salle du personnel
19 h/souper/Les musiciens/m/à table avant le concert
8 h/petit déjeuner/Tu/m/à table quand les tartines sont prêtes
12 h/dîner/La classe/r/à l’entrée du réfectoire`)
const formes={
  m:['me mets','te mets','se met','nous mettons','vous mettez','se mettent'],
  r:['me retrouve','te retrouves','se retrouve','nous retrouvons','vous retrouvez','se retrouvent'],
}
const table=makeBank('troisRepas',
  'Je me mets à table. Tu te retrouves avec tes amis. Le pronom et le verbe changent avec la personne.',
  'Écrivez la phrase avec le verbe au présent. Indiquez aussi l’heure.',
  repas.map((row,i)=>{
    const [heure,nom,sujet,code,fin]=row.split('/')
    const n=sujet==='Je'?0:sujet==='Tu'?1:sujet==='Nous'||sujet.endsWith(' et moi')?3:
      sujet==='Vous'||sujet.endsWith(' et toi')?4:/^(Les |Nos |Tes |Elles$)/.test(sujet)?5:2
    const liste=formes[code as keyof typeof formes]
    const infinitif=code==='m'?'se mettre':'se retrouver'
    const rappel=nom+' • '+heure+' • '+infinitif
    const personne=['je','tu','il ou elle','nous','vous','ils ou elles'][n]
    const base=sujet+' ('+infinitif+') '+fin+' à '+heure+'.'
    const erreurs=[liste[(n+3)%6],liste[(n+1+i%2)%6]]
    return task(base.replace('('+infinitif+')','['+liste[n]+']'),erreurs,
      base,'Mettez le verbe au présent.',
      'En Suisse romande, pour le '+nom+' à '+heure+', comment compléter la phrase « '+base+' » ?',
      rappel,'Avec « '+sujet+' » ('+personne+'), écrivez « '+liste[n]+' ».')
  }),2)

export const tempsEtRepas=[moments,table]
