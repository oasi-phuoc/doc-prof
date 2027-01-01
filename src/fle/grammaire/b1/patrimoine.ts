import { cap, lines } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

const forms = ['lequel','laquelle','lesquels','lesquelles']
const near = ['duquel','de laquelle','desquels','desquelles']
const gender = ['masculin singulier','féminin singulier','masculin pluriel','féminin pluriel']

// La préposition fait partie de la donnée du plan. Sans cette précision,
// plusieurs lieux de rendez-vous pourraient convenir à la même phrase.
const places = lines(`
Où le guide attend-il les retardataires ?/le musée/0/devant/le guide attend les retardataires/ouvre à neuf heures
Quel accès faut-il dégager ?/la porte/1/devant/les livreurs ont laissé leurs caisses/donne sur le jardin
Dans quel bâtiment la visite libre débute-t-elle ?/le château/0/dans/la visite libre commence/a deux tours
Quelle salle reste dans le noir ?/la salle/1/dans/on projette le film sur les fouilles/reste dans le noir
Où le groupe peut-il s’abriter ?/les halles/3/dans/le groupe peut se mettre à l’abri/longent la place
Quels portraits attirent les enfants ?/les portraits/2/devant/les enfants se sont arrêtés/représentent des marins
Quelles vitrines ont une alarme ?/les vitrines/3/dans/on expose les bijoux/ont une alarme
Où le sculpteur range-t-il ses outils ?/les ateliers/2/dans/le sculpteur range ses outils/occupent le sous-sol
Où faut-il montrer son billet ?/la grille/1/devant/on présente son billet/ferme à dix-sept heures
Quel tableau sert de modèle aux élèves ?/le tableau/0/devant/les élèves dessinent/montre le port en hiver
Quelle exposition présente le patrimoine de la région ?/l’exposition/1/dans/on découvre le patrimoine local/se termine dimanche
Où sont conservés les manuscrits ?/le coffre/0/dans/on garde les manuscrits/date du siècle dernier
Quelles tours vont être restaurées ?/les tours/3/devant/le public prend des photos/seront restaurées en mai
Quel objet rappelle l’ancien marché ?/la fontaine/1/devant/notre guide raconte l’histoire du marché/est en pierre
Quel est le premier arrêt du parcours ?/le pont/0/devant/le groupe fait une première pause/traverse la rivière
Quels bâtiments sont réservés au personnel ?/les dépôts/2/dans/on entrepose les décors/sont interdits au public
Quel lieu accueille les concerts ?/la chapelle/1/dans/le chœur donne ses concerts/a une belle acoustique
Comment retrouver la caisse de la visite guidée ?/le guichet/0/devant/les visiteurs font la queue/porte un drapeau bleu
Où a lieu la rencontre avec la peintre ?/le jardin/0/dans/on rencontre la peintre/est accessible en fauteuil
Quelles photos posent problème ?/les photos/3/devant/on a placé un rideau/sont sensibles à la lumière
Où sont les œuvres prêtées par la ville ?/les galeries/3/dans/on admire les œuvres de la ville/donnent sur la cour
Quel point du parcours signale la fin de la visite ?/la maquette/1/devant/la visite se termine/représente le château
Où déposer les sacs à dos ?/les casiers/2/dans/vous pouvez déposer vos sacs/fonctionnent avec une pièce
Quels tableaux servent de cadre à la conférence ?/les tableaux/2/devant/la conférencière prendra la parole/illustrent la vie au village
Quel document contient le tracé du parcours ?/le dépliant/0/dans/vous trouverez le tracé du parcours/est gratuit
Quelle cour est animée le samedi ?/la cour/1/dans/on organise le marché des artisans/est pavée
Quels bancs faut-il laisser libres ?/les bancs/2/devant/les musiciens vont jouer/sont réservés aux invités
Quelles œuvres sont difficiles à voir ?/les statues/3/devant/on a installé des barrières/sont en réparation
Où s’arrête le car scolaire ?/le théâtre/0/devant/le car dépose la classe/se trouve rue du Lac
Quel bâtiment retrace la vie des horlogers ?/la maison/1/dans/les visiteurs découvrent la vie des horlogers/abrite aussi un café
Où les élèves doivent-ils chercher les dates ?/les catalogues/2/dans/les élèves vérifient les dates/sont à la bibliothèque
Quelles portes servent d’entrée aux groupes ?/les portes/3/devant/les classes se rassemblent/sont peintes en vert
Quel repère indique le début du sentier ?/le moulin/0/devant/le sentier commence/tourne encore
Où les visiteurs peuvent-ils essayer des costumes ?/la tente/1/dans/on essaie les costumes/est derrière le musée
Quels objets le guide utilise-t-il pour son jeu ?/les miroirs/2/devant/on imite les gestes du guide/déforment les visages
Quelles fenêtres donnent une vue sur la vieille ville ?/les fenêtres/3/devant/la classe observe les toits/sont au dernier étage
Quel est le lieu de travail de la restauratrice ?/le local/0/dans/la restauratrice nettoie les cadres/est fermé le matin
Où le groupe a-t-il entendu la légende ?/la grotte/1/dans/notre groupe a entendu la légende/est éclairée à la bougie
Où peut-on découvrir le travail des potiers ?/les films/2/dans/on suit le travail des potiers/durent dix minutes
Quelles salles ont été rénovées ?/les salles/3/dans/le musée présente ses collections permanentes/viennent de rouvrir
Comment reconnaître le point de départ de la balade ?/le clocher/0/près de/la balade débute/domine le village
Où doit-on retrouver la guide ?/la librairie/1/près de/notre guide nous attend/vend des cartes postales
Quels arbres indiquent l’aire de pique-nique ?/les tilleuls/2/près de/le groupe déjeune/ont plus de cent ans
Quelles ruines sont visibles depuis le bateau ?/les ruines/3/près de/le bateau s’arrête/appartenaient à un château
Quel repère signale la sortie de secours ?/l’escalier/0/près de/on voit la sortie de secours/est en bois
Quelle entrée permet de louer un audioguide ?/l’entrée/1/près de/on loue les audioguides/donne sur la place
Quels panneaux indiquent la station du bus de retour ?/les panneaux/2/près de/le bus nous reprendra/portent le nom du musée
Où les artistes ont-ils installé leur scène ?/les colonnes/3/près de/les artistes ont monté leur scène/soutiennent le balcon
Où se trouve le lieu de rendez-vous du soir ?/le kiosque/0/près de/on se retrouve ce soir/est au bord du lac
Quelle rue longe le parking des vélos ?/la rue/1/près de/les cyclistes garent leurs vélos/monte vers le château
`).map((row):ExerciseCase => {
  const [cue,noun,form,prep,clause,main]=row.split('/')
  const i=Number(form)
  const selected=prep==='près de' ? near : forms
  const stem=prep==='près de' ? 'près ' : prep+' '
  const answer=stem+selected[i]
  const locative=prep==='près de'
    ? 'près '+noun.replace(/^le /,'du ').replace(/^les /,'des ').replace(/^(la |l’)/,'de $1')
    : prep+' '+noun
  return [cue,
    cap(noun)+' ['+answer+'] '+clause+' '+main+'.',
    stem+selected[i^1], stem+selected[i^2],
    cap(noun)+' '+main+'. '+cap(clause)+' '+locative+'.',
    'Gardez « '+prep+' ». Reliez les faits avec une forme de « lequel ».',
    prep, '« '+cap(noun)+' » est '+gender[i]+'. Avec « '+prep+' », on obtient « '+answer+' ».']
})

const visits = makeBank('b1-l04-2',
  'Gardez la préposition. Accordez lequel, laquelle, lesquels ou lesquelles avec le nom repris.',
  'Indiquez le repère avec une forme de « lequel ».', places, 2)

export const patrimoine = {
  ...visits,
  cases: visits.cases.map(c => ({
    ...c,
    // Les autres activités s’appuient déjà sur la phrase à trous. Ici on
    // donne les deux indices indispensables pour décrire le lieu à un binôme.
    production: c.source+' Situez ce repère pour votre binôme. Employez « '+c.hint+' » et une forme de « lequel ».',
  })),
}
