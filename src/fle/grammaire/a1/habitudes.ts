import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// La carte est un repère visuel. L’infinitif lève les ambiguïtés de l’image.
// Chaque scène garde son sujet et son complément, même au changement de tirage.
const debout=lines(`
le réveil/Je/lever/me lève/à la première sonnerie
le pyjama/Tu/coucher/te couches/en pyjama après le film
la brosse à dents/Les enfants/brosser/se brossent/les dents après le repas
le dentifrice/Nous/laver/nous lavons/les dents avec un dentifrice doux
le lavabo/Vous/rincer/vous rincez/la bouche au lavabo
le bain/Lina/détendre/se détend/dans un bain chaud
le rasoir/Mon frère/raser/se rase/avant de prendre le train
le déodorant/Je/préparer/me prépare/pour le travail après la douche
le shampoing/Tu/laver/te laves/les cheveux avec du shampoing
le fil dentaire/Le soir, Maya/nettoyer/se nettoie/les dents avec du fil dentaire
la baignoire/Les jumelles/laver/se lavent/les pieds dans la baignoire
le sèche-cheveux/Nous/sécher/nous séchons/les cheveux avant de sortir
ronfler/Vous/réveiller/vous réveillez/quand le chien ronfle
les chaussons/Le petit/lever/se lève/et cherche ses chaussons
le matelas/Je/reposer/me repose/sur le matelas du salon
le réveil/Tu/réveiller/te réveilles/chaque nuit vers trois heures
le pyjama/Les filles/changer/se changent/pour la nuit
la brosse à dents/À midi, je/brosser/me brosse/les dents à l’école
le dentifrice/Vous/brosser/vous brossez/les dents avec très peu de pâte
le lavabo/Ali/laver/se lave/les mains avant le déjeuner
le bain/Nous/reposer/nous reposons/après un long bain
le rasoir/Tu/raser/te rases/devant la glace
le déodorant/Les joueurs/préparer/se préparent/dans le vestiaire
le shampoing/Elle/rincer/se rince/les cheveux à l’eau froide
le fil dentaire/Je/nettoyer/me nettoie/les dents avant de dormir
la baignoire/Vous/détendre/vous détendez/dans la baignoire le dimanche
le sèche-cheveux/On/sécher/se sèche/la tête avec un appareil
ronfler/Le bébé/réveiller/se réveille/quand son père ronfle
les chaussons/Nous/lever/nous levons/sans bruit le matin
le matelas/Tu/reposer/te reposes/sur le lit de la chambre bleue
le réveil/Les voisins/lever/se lèvent/au lever du soleil
le pyjama/Le samedi, vous/coucher/vous couchez/un peu plus tard
la brosse à dents/Sa sœur/brosser/se brosse/les dents toute seule
le dentifrice/Les clients/rincer/se rincent/la bouche après le brossage
le lavabo/Nous/passer/nous passons/de l’eau sur le visage
le bain/Je/détendre/me détends/dans l’eau avant la nuit
le rasoir/Le matin, vous/raser/vous rasez/avec un rasoir électrique
le déodorant/Tu/changer/te changes/après ton entraînement
le shampoing/Je/rincer/me rince/la tête sous la douche
le fil dentaire/Avant le coucher, tu/nettoyer/te nettoies/les dents avec soin
la baignoire/Les deux frères/disputer/se disputent/pour le premier bain
le sèche-cheveux/Elle/coiffer/se coiffe/pendant le séchage
ronfler/Nous/réveiller/nous réveillons/souvent quand papa ronfle
les chaussons/Je/coucher/me couche/et laisse mes chaussons sous le lit
le matelas/Les voyageurs/reposer/se reposent/dans leurs chambres
le réveil/La boulangère/réveiller/se réveille/bien avant le jour
le pyjama/Nous/coucher/nous couchons/dès la fin de la lecture
le lavabo/Tu/passer/te passes/un peu d’eau sur le front
le rasoir/Je/raser/me rase/le menton avec un rasoir neuf
le matelas/Le dimanche, les enfants/coucher/se couchent/après une histoire`)

const toilette=lines(`
la douche/Je/habiller/m’habille/dans la cabine après la douche
le gel douche/Tu/laver/te laves/avec un gel au citron
la serviette/Amir/essuyer/s’essuie/le dos avec une serviette
le peigne/Je/peigner/me peigne/devant la fenêtre
le miroir/Elle/observer/s’observe/de profil dans le miroir
la brosse à cheveux/Tu/brosser/te brosses/les cheveux après le sport
le gant de toilette/On/frotter/se frotte/le visage avec un gant
le parfum/Je/acheter/m’achète/un petit flacon de parfum
la serviette/Tu/essuyer/t’essuies/l’oreille avec une serviette
la pince à épiler/Emma/épiler/s’épile/les sourcils avec une pince
le peignoir/Mon fils/enrouler/s’enroule/dans un grand peignoir
le coupe-ongles/Je/couper/me coupe/les ongles après mon bain
la lotion/Elle/nettoyer/se nettoie/le cou avec une lotion
le cintre/Tu/habiller/t’habilles/et ranges le cintre en bois
le chemisier/Ma sœur/habiller/s’habille/avec un chemisier à fleurs
la douche/Au vestiaire, tu/doucher/te douches/avant la piscine
le gel douche/Il/acheter/s’achète/du gel douche au magasin
la serviette/Je/essuyer/m’essuie/les mains avec un linge propre
le peigne/Tu/peigner/te peignes/avec le peigne de voyage
le miroir/Je/approcher/m’approche/du miroir de la salle de bains
la brosse à cheveux/Noé/coiffer/se coiffe/avec une brosse ronde
le gant de toilette/Je/laver/me lave/le cou avec de l’eau chaude
le parfum/Tu/offrir/t’offres/un parfum pour ton anniversaire
le coton-tige/Léa/démaquiller/se démaquille/avec un coton-tige
la pince à épiler/Je/installer/m’installe/sous la lampe pour voir mes sourcils
le peignoir/Tu/enrouler/t’enroules/dans ton peignoir à la sortie du bain
le coupe-ongles/Elle/asseoir/s’assoit/pour se couper les ongles
la lotion/Je/habituer/m’habitue/à l’odeur de cette lotion
le cintre/Paul/changer/se change/et remet sa veste sur le cintre
le chemisier/Tu/habiller/t’habilles/en blanc pour la fête
la douche/Elle/laver/se lave/les bras sous la douche
le gel douche/Je/rincer/me rince/pour enlever la mousse
la serviette/Tu/essuyer/t’essuies/les pieds avant de mettre tes chaussons
le peigne/Il/approcher/s’approche/du lavabo pour se peigner
le miroir/Tu/observer/t’observes/dans la glace de l’entrée
la brosse à cheveux/Je/attacher/m’attache/les cheveux avec un ruban
le gant de toilette/On/essuyer/s’essuie/le front après la toilette
le parfum/Je/parfumer/me parfume/avant le rendez-vous
la lotion/Tu/nettoyer/te nettoies/le contour des yeux
la pince à épiler/Ana/regarder/se regarde/dans la petite glace
le peignoir/Je/enrouler/m’enroule/dans un peignoir à rayures
le coupe-ongles/Tu/installer/t’installes/sur le banc pour les soins des pieds
la lotion/Il/appliquer/s’applique/une lotion après le rasage
le cintre/Je/occuper/m’occupe/des vêtements dans le placard
le chemisier/Maman/préparer/se prépare/pour son entretien
la douche/Je/étirer/m’étire/après ma douche du matin
le peigne/Tu/attacher/t’attaches/les cheveux avant de courir
la serviette/La nageuse/sécher/se sèche/dès la sortie de l’eau
le miroir/Il/habiller/s’habille/devant le grand miroir
la brosse à cheveux/Tu/coiffer/te coiffes/avant la photo de classe`)

// Les autres choix représentent des personnes différentes du même verbe.
// Dans la salle de bains, opposer aussi « se » à « s’ ».
const variantes:Record<string,string[]>={
  lever:['me lève','te lèves','se lève','nous levons','vous levez','se lèvent'],
  coucher:['me couche','te couches','se couche','nous couchons','vous couchez','se couchent'],
  brosser:['me brosse','te brosses','se brosse','nous brossons','vous brossez','se brossent'],
  laver:['me lave','te laves','se lave','nous lavons','vous lavez','se lavent'],
  rincer:['me rince','te rinces','se rince','nous rinçons','vous rincez','se rincent'],
  détendre:['me détends','te détends','se détend','nous détendons','vous détendez','se détendent'],
  raser:['me rase','te rases','se rase','nous rasons','vous rasez','se rasent'],
  préparer:['me prépare','te prépares','se prépare','nous préparons','vous préparez','se préparent'],
  nettoyer:['me nettoie','te nettoies','se nettoie','nous nettoyons','vous nettoyez','se nettoient'],
  sécher:['me sèche','te sèches','se sèche','nous séchons','vous séchez','se sèchent'],
  réveiller:['me réveille','te réveilles','se réveille','nous réveillons','vous réveillez','se réveillent'],
  reposer:['me repose','te reposes','se repose','nous reposons','vous reposez','se reposent'],
  changer:['me change','te changes','se change','nous changeons','vous changez','se changent'],
  passer:['me passe','te passes','se passe','nous passons','vous passez','se passent'],
  disputer:['me dispute','te disputes','se dispute','nous disputons','vous disputez','se disputent'],
  coiffer:['me coiffe','te coiffes','se coiffe','nous coiffons','vous coiffez','se coiffent'],
}

export const rituels=makeBank('rituels',
  'Je me lève et nous nous levons. Changez le pronom et la fin du verbe avec la personne.',
  'Écrivez toute la phrase au présent.',debout.map((geste,i)=>{
    const [carte,sujet,inf,groupe,fin]=geste.split('/')
    const mot='se '+inf
    const liste=variantes[inf]
    const n=liste.indexOf(groupe)
    const source=sujet+' ('+mot+') '+fin+'.'
    return task(sujet+' ['+groupe+'] '+fin+'.',[liste[(n+3)%6],liste[(n+1+i%2)%6]],
      source,'Conjuguez « '+mot+' » au présent.','« '+source+' » Comment exprimer cette habitude ?',
      carte+' • '+mot,'Avec « '+sujet.split(', ').at(-1)+' », « '+mot+' » devient « '+groupe+' ».')
  }),2)

const toiletteEtVetements=makeBank('a1-l08',
  'Devant une voyelle ou un h muet, me, te et se deviennent m’, t’ et s’.',
  'Recopiez la phrase avec le pronom qui convient.',toilette.map(geste=>{
    const [carte,sujet,inf,groupe,fin]=geste.split('/')
    const [pronom,verbe]=groupe.split(/[’ ]/)
    const court=groupe.includes('’')
    const forme=court?pronom+'’':pronom
    const mot=(court?'s’':'se ')+inf
    const texte=sujet+' ['+forme+']'+(court?'':' ')+verbe+' '+fin+'.'
    const source=sujet+' (…) '+verbe+' '+fin+'.'
    const raison=court?'Devant « '+verbe+' », le pronom perd son e. Écrivez « '+groupe+' » sans espace.':
      '« '+verbe+' » commence par une consonne. Écrivez « '+groupe+' » en deux mots.'
    const autre=pronom[0]==='m'?'t':pronom[0]==='t'?'s':'m'
    return task(texte,[court?pronom+'e':pronom[0]+'’',autre+(court?'’':'e')],source,
      'Ajoutez le pronom de « '+mot+' ». Faites attention à l’apostrophe.',
      '« '+source+' » Quel pronom faut-il écrire pour « '+mot+' » ?',carte,raison)
  }),2)

// Le relevé fixe la fréquence. La légende des fiches distingue une
// activité occasionnelle d’une activité fréquente sans imposer de barème.
const semaine=lines(`
marcher/Tu/marches/jusqu’à la poste/tous les jours
aller en cours/Nous/allons/en cours le samedi/aucun samedi
faire ses devoirs/Amir/fait/ses devoirs à la bibliothèque/presque tous les soirs
cuisiner/Je/cuisine/avec ma mère/de temps en temps
téléphoner/Ma sœur/téléphone/pendant les repas/aucune fois
dormir/Les enfants/dorment/chez leur tante/quelques nuits par an
manger/Nous/mangeons/ensemble après le cours/à chaque cours
boire/Mon père/boit/du thé le soir/presque chaque soir
courir/Vous/courez/dans la forêt le dimanche/aucun dimanche
écrire/Noé/écrit/dans son carnet au réveil/chaque matin
faire du vélo/Tu/fais/du vélo pour aller au lycée/presque tous les matins
rentrer à pied/On/rentre/à pied après le cinéma/de temps en temps
lire dans un fauteuil/Paul/lit/dans un fauteuil avant de dormir/tous les soirs
aller à la bibliothèque/Elles/vont/à la bibliothèque le lundi/aucun lundi
aller à la piscine/Je/vais/à la piscine avant le dîner/une fois par mois
marcher/Les collègues/marchent/au bord du Rhône/presque chaque midi
aller en cours/Vous/allez/en cours avec le bus du matin/chaque jour de classe
faire ses devoirs/Je/fais/mes devoirs dans le train/aucune fois
cuisiner/Éva/cuisine/pour tout le foyer/presque tous les jours
téléphoner/Nous/téléphonons/à nos grands-parents en vacances/quelques jours par été
dormir/Tu/dors/avec la porte ouverte/chaque nuit
manger/Le stagiaire/mange/sur son lieu de travail/aucune fois
boire/Je/bois/un chocolat chaud au goûter/de temps en temps
courir/Mes amis/courent/autour du stade après les cours/presque chaque jour
écrire/Elle/écrit/à son frère en Suisse/aucune fois
faire du vélo/Nous/faisons/du vélo au bord du lac/chaque week-end
rentrer à pied/Je/rentre/à pied du bureau/presque tous les soirs
lire dans un fauteuil/Vous/lisez/dans un fauteuil près du feu/quelques soirs par hiver
aller à la bibliothèque/Les élèves/vont/à la bibliothèque après le français/à chaque leçon
aller à la piscine/Léo/va/à la piscine avec ses cousins/aucune fois
marcher/Je/marche/pour rejoindre la gare/de temps en temps
aller en cours/Tu/vas/en cours le ventre vide/aucune fois
faire ses devoirs/Les filles/font/leurs devoirs avant le souper/chaque soir de classe
cuisiner/Vous/cuisinez/avec les légumes du jardin/quelques fois par été
téléphoner/Il/téléphone/à sa fille en Italie/presque chaque soir
dormir/Nous/dormons/dans le salon/aucune nuit
manger/Tu/manges/un fruit à la pause/chaque jour
boire/Les joueurs/boivent/de l’eau pendant le match/à chaque match
courir/Je/cours/avec mon chien le matin/quelques matins par mois
écrire/Vous/écrivez/des cartes postales/presque à chaque voyage
faire du vélo/Ma voisine/fait/du vélo en ville/aucune fois
rentrer à pied/Les garçons/rentrent/à pied du collège/tous les midis
lire dans un fauteuil/Je/lis/dans mon fauteuil près de la fenêtre/presque chaque jour
aller à la bibliothèque/Nous/allons/à la bibliothèque de quartier/quelques fois par an
aller à la piscine/Tu/vas/à la piscine après la danse/presque chaque vendredi
écrire/Les amis/écrivent/pendant le film/aucune fois
aller en cours/Elle/arrive/en cours avec une amie/de temps en temps
manger/Nous/prenons/le petit déjeuner à la maison/chaque matin
courir/On/court/dans les couloirs de l’école/aucune fois
marcher/Vous/marchez/en montagne avec un guide/presque tous les dimanches`)

const frequences=makeBank('quotidien',
  'Toujours, souvent et parfois se placent après le verbe. Pour zéro fois, entourez le verbe avec ne ou n’ et jamais.',
  'Écrivez une phrase au présent qui exprime cette fréquence.',
  semaine.map((row,i)=>{
    const [activite,sujet,verbe,fin,indice]=row.split('/')
    const mots=['toujours','souvent','parfois','jamais']
    const n=indice.startsWith('aucun')?3:indice.startsWith('presque')?1:
      /^(quelques|de temps|une fois)/.test(indice)?2:0
    const voyelle=/^[aeéio]/.test(verbe)
    const nom=sujet+' '
    const formes=mots.map(m=>m==='jamais'?(voyelle?'n’':'ne ')+verbe+' jamais':verbe+' '+m)
    const phrase=nom+'['+formes[n]+'] '+fin+'.'
    const depart=nom+verbe+' '+fin+'.'
    const cause=n===3?'Zéro fois. Écrivez « '+formes[n]+' », sans « pas ».':
      '« '+indice+' » indique « '+mots[n]+' ». Placez ce mot après « '+verbe+' ».'
    const erreurs=[formes[(n+1)%4],formes[(n+2+i%2)%4]]
    return task(phrase,erreurs,depart,'Indiquez la fréquence · '+indice+'.',
      '« '+depart+' » '+indice[0].toUpperCase()+indice.slice(1)+'. Comment dire la fréquence ?',
      activite+' • '+indice,cause)
  }),2)

export const matinees=[rituels,toiletteEtVetements,frequences]
