import {makeBank} from '../model'
import {lines,task,vowel} from '../a1/support'

// Chaque problème donne une intention précise. Les constructions acceptées
// avec les deux prépositions, comme commencer à ou commencer de, sont évitées.
const parole=lines(`
Ma voix tremble devant la classe./Je cherche/à/parler plus lentement
Tu es en colère contre un ami./Tu décides/de/attendre avant de répondre
Le groupe parle trop fort./Nous essayons/de/baisser la voix
Deux élèves parlent en même temps./La maîtresse demande/de/lever la main
La remarque surprend le joueur./Il prend le temps/de/observer le visage de son ami
Ses yeux se remplissent de larmes./Elle arrive/à/dire ce qui la rend triste
La salle devient silencieuse./Vous pensez/à/remercier le groupe
Les enfants ont peur de parler./Ils apprennent/à/demander de l’aide
Je sens mon cœur battre plus vite./Je choisis/de/faire une courte pause
Une amie raconte sa journée./Tu évites/de/interrompre son récit
Un enfant serre les poings./Sa mère lui propose/de/ouvrir les mains
Les invités parlent tous ensemble./Nous cherchons/à/retrouver le calme
La question est délicate./Vous acceptez/de/écouter une autre opinion
Le visage de Lina est très rouge./Elle essaie/de/reprendre son souffle
Les voisins font beaucoup de bruit./On demande/de/fermer la fenêtre
Je peine à regarder le groupe./Je cherche/à/lever les yeux
Le premier essai est difficile./Tu réussis/à/prononcer la première phrase
Le bébé pleure./Son père essaie/de/le rassurer avec un sourire
Nous avons besoin de silence./Nous décidons/de/éteindre la radio
La voix de votre collègue est faible./Vous cherchez/à/comprendre les derniers mots
Les élèves entendent un grand bruit./Ils arrêtent/de/parler un instant
Une larme coule sur ma joue./Je demande/de/attendre une minute
Ton frère prépare un discours./Tu l’aides/à/contrôler sa respiration
La voisine veut donner son avis./Elle pense/à/faire un geste de la main
Le groupe a entendu la mauvaise nouvelle./Nous essayons/de/exprimer notre tristesse
La réunion va finir./Vous prenez le temps/de/dire un mot gentil
Les amis se retrouvent après une dispute./Ils arrivent/à/parler sans colère
Ma réponse a blessé une amie./Je tiens/à/présenter mes excuses
Ton regard montre ton inquiétude./Tu acceptes/de/expliquer ta peur
Le garçon vient de perdre un jeu./Il apprend/à/garder un visage calme
La classe fait une pause./Nous pensons/à/respirer avant de reprendre
Le bruit vous gêne./Vous choisissez/de/attendre dans le couloir
Les sœurs sont heureuses de se revoir./Elles cherchent/à/partager leur joie
Je vais rencontrer mes voisins./Je pense/à/saluer chacun avec le sourire
Ton amie finit son histoire./Tu prends le temps/de/accueillir ses émotions
Le professeur baisse la main./Il arrête/de/donner des exemples
Le groupe apprend un nouveau geste./Nous nous entraînons/à/montrer notre accord sans parler
La nouvelle vous touche./Vous arrivez/à/mettre des mots sur votre joie
Les participants écoutent une chanson./Ils oublient/de/garder le silence
Mon collègue parle très vite./Je lui demande/de/articuler les mots
Tu as envie de rire./Tu essaies/de/rester sérieux
Elle veut rassurer un enfant./Elle choisit/de/parler avec une voix douce
Une dispute éclate à la pause./Nous cherchons/à/entendre les deux personnes
Le public attend votre réponse./Vous hésitez/à/raconter un souvenir triste
Les amis entendent un cri./Ils décident/de/aller voir leur voisine
Je ressens une grande joie./Je pense/à/annoncer la nouvelle à mes parents
Tu dois répondre à une question personnelle./Tu refuses/de/parler devant tout le monde
La classe reste silencieuse./Elle invite les élèves/à/donner leur avis
Notre collègue a le regard triste./Nous proposons/de/écouter son histoire
Vous préparez une lecture./Vous apprenez/à/changer de voix selon le personnage
`)
const local=lines(`
Le bureau donne sur la rue./Je demande/de/fermer la fenêtre
Le son du couloir te dérange./Tu penses/à/prendre ton casque audio
La chaise est trop dure./Elle propose/de/ajouter un coussin
La salle de classe est déjà occupée./Nous cherchons/à/réserver un autre local
Le fauteuil de bureau grince./Vous décidez/de/changer de siège
Deux collègues travaillent face à face./Ils essaient/de/installer un paravent
La réunion est confidentielle./Je tiens/à/garder la porte fermée
Tu travailles parfois dans le salon./Tu choisis/de/replier le canapé-lit
Un collègue veut lire au calme./Il hésite/à/utiliser la petite salle
Les bruits de la rue nous gênent./Nous arrivons/à/travailler dans la pièce du fond
La lumière est trop forte./Vous demandez/de/baisser les stores
Les élèves préparent un contrôle./Ils apprennent/à/rester concentrés dans le silence
La cloison laisse passer les voix./Je suggère/de/éloigner mon poste de travail
Le panneau est encore dans le placard./Tu oublies/de/afficher les heures de silence
Un bureau est libre cet après-midi./Ma collègue accepte/de/échanger sa place
La pièce est sombre./Nous pensons/à/allumer la lampe près du fauteuil
Les visiteurs parlent à la porte./Vous les invitez/à/attendre dans le hall
Les employés ont une réunion en ligne./Ils demandent/de/utiliser la cabine
Je partage mon bureau avec un collègue./Je réussis/à/porter un casque
La musique du voisin te gêne./Tu lui proposes/de/baisser le son pendant une heure
Le canapé-lit bloque le passage./Le responsable décide/de/déplacer le meuble
Nous cherchons un lieu calme pour le cours./Nous réussissons/à/obtenir la salle du haut
Le mur est encore vide./Vous proposez/de/accrocher un panneau de silence
Les étagères cachent la lumière./Les employées essaient/de/rapprocher la table de la fenêtre
Ma concentration baisse près de l’entrée./Je décide/de/travailler dans le couloir
Ton siège ne convient plus./Tu cherches/à/ajuster le dossier du fauteuil
Un collègue libère une table./Il accepte/de/prêter son bureau demain
Le secrétariat a plusieurs demandes./Nous prenons le temps/de/expliquer notre besoin de calme
La cloison mobile est lourde./Vous demandez aux collègues/de/aider à la déplacer
Les nouveaux élèves découvrent la bibliothèque./Ils pensent/à/couper le son du téléphone
Le paravent est disponible./Je choisis/de/séparer les deux espaces
Tu entends les conversations du hall./Tu essaies/de/écouter le cours avec un casque
La poignée de la porte est cassée./La gardienne demande/de/laisser cette salle libre
Le bruit vient de l’imprimante./Nous cherchons/à/déplacer la machine
Vous préparez une lecture à voix haute./Vous acceptez/de/quitter la zone de silence
Les bénévoles rangent le matériel./Ils font attention/à/éviter le bruit
J’ai besoin de prendre un appel./Je pense/à/sortir de la salle
Tu veux travailler seul./Tu décides/de/occuper le bureau du fond
Une place est libre près du mur./Elle essaie/de/finir son travail au calme
Le bureau est encombré./Nous demandons/de/ranger les dossiers ailleurs
Les lampes clignotent./Vous pensez/à/signaler le problème à l’accueil
Les apprentis ont peu de temps./Ils renoncent/à/chercher une autre salle
Je dois écouter un enregistrement./Je demande/de/emprunter le casque de la classe
Ton bureau est près de la porte./Tu tiens/à/conserver cette place
Le local se vide à midi./Le professeur propose/de/organiser la séance après le repas
La pause va commencer./Nous invitons le groupe/à/parler dans la cour
Le panneau indique une réunion./Vous évitez/de/entrer dans le bureau
Les voisins de classe changent de place./Ils aident le gardien/à/installer la nouvelle cloison
Mon rendez-vous est à dix heures./Je pense/à/confirmer la réservation du bureau
Ton entretien est terminé./Tu prends soin/de/remettre le fauteuil à sa place
`)

function intentions(unit:string,rows:string[]){
  return makeBank(unit,'Le premier verbe détermine la préposition devant l’infinitif. On cherche à agir et on décide de parler. Devant une voyelle ou un h muet, de devient d’.',
    'Reliez les verbes avec à, de ou d’.',rows.map(row=>{
      const [contexte,amorce,lien,infinitif]=row.split('/')
      const prep=lien==='de' && vowel(infinitif)?'d’':lien
      const source=amorce+' • '+infinitif
      return task(amorce+' ['+prep+']'+(prep==='d’'?'':' ')+infinitif+'.',[lien==='à'?(vowel(infinitif)?'d’':'de'):'à',prep==='d’'?'de':prep==='de'?'d’':'pour'],
        source,'Ajoutez la préposition qui relie les deux verbes.',contexte+' '+source+'. Comment relier les deux verbes ?',
        undefined,'On dit « '+amorce.toLowerCase()+' '+lien+' » avant un infinitif.'+(prep==='d’'?' Devant cette voyelle, de devient d’.':''))
    }),2)
}
export const souffler=[intentions('pauseA2',parole),intentions('a2-l19',local)]
