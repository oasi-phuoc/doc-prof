import {makeBank} from '../model'
import {lines,task} from '../a1/support'

// Les notes contiennent le sujet et l’infinitif. L’élève doit retrouver
// le participe et vérifier son accord, y compris pour un nom collectif.
const marche=lines(`
Le montage du stand commence. • f/La journaliste/arriver/avant les vendeurs
La halle ouvre à six heures. • p/Les producteurs/entrer/par la porte du fond
On prépare le premier direct. • m/Le photographe/monter/sur un escabeau
Le reportage porte sur les fruits. • x/Deux clientes/venir/choisir des pommes
Le câble du son est trop court. • m/Le micro/tomber/derrière la balance
Le journal cherche des témoins. • x/Les vendeuses/sortir/de la halle pour répondre
On entend des cloches au loin. • f/Une troupe de musiciens/passer/devant la caméra
Le prix du lait a changé. • m/Le fromage/devenir/plus cher cette semaine
La radio organise un jeu. • p/Des enfants/venir/près du micro
La pluie commence. • f/L’équipe de la radio/rester/sous la tente
L’interview a lieu côté rue. • p/Les deux frères/descendre/du camion de fruits
On voit la recette à l’écran. • x/Les cuisinières/aller/chercher des pommes
La pesée donne un résultat bizarre. • f/La balance de cuisine/tomber/sur le sol
Un vendeur compare les modèles. • m/Le modèle commercial/arriver/par la poste
Le son est mauvais. • f/La technicienne/retourner/chercher un autre câble
Le marché attire de nouvelles familles. • p/Les parents/venir/avec leurs enfants
Un article raconte l’ouverture du marché. • m/Le premier numéro/sortir/en avril
La presse attend une déclaration. • x/Les conseillères communales/revenir/avec les chiffres
Une dégustation est annoncée. • p/Les visiteurs/aller/goûter le pain de seigle
Un stand est vide. • f/La marchande de miel/partir/chercher un pot
Le reportage est diffusé à midi. • m/Le présentateur/rentrer/au studio en taxi
La caméra suit les livraisons. • x/Les caisses de légumes/arriver/à vélo
Un client montre son sac. • m/Un billet de banque/tomber/de sa poche
Une classe étudie les prix. • x/Trois étudiantes/monter/à la tribune
Les questions portent sur les emballages. • f/La reporter/aller/voir le marchand de sacs
Un nouvel étal attire la foule. • p/Les stands/rester/ouverts après midi
Le chemin est étroit. • m/Le livreur/passer/entre deux rangées de stands
Le quartier fête un anniversaire. • f/La fête du marché/naître/il y a dix ans
Un micro-trottoir commence. • x/Les deux animatrices/partir/à la rencontre des passants
La radio reçoit une plainte. • m/Le chef du marché/intervenir/en direct
On manque de lumière. • f/La caméra/rester/près de la fenêtre
Le magazine prépare une page de recettes. • p/Des cuisiniers/arriver/avec leurs tabliers
La dégustation est finie. • x/Les voisines/repartir/avec un morceau de fromage
Une alerte coupe le son. • m/Un message/apparaître/sur le téléphone du journaliste
Une pluie forte vide la place. • p/Les clients/rentrer/chez eux en bus
Le magazine parle de circuits courts. • f/Une ferme du village/devenir/fournisseur du marché
La caméra est à hauteur du sol. • x/Des feuilles de salade/tomber/du camion
Le journal présente une famille. • m/Le père/venir/de la ferme avec ses deux filles
Le direct doit finir à onze heures. • f/L’animatrice/revenir/à temps pour la météo
La rue est maintenant libre. • p/Les fourgons/sortir/du parking couvert
Une interview manque au montage. • f/La preneuse de son/repartir/chez la boulangère
Le ciel se dégage. • m/Le soleil/apparaître/au-dessus des toits
La radio présente les gagnants. • p/Les lauréats/monter/sur la scène du marché
Le public cherche une sortie. • x/Les familles/passer/par la cour de l’école
Les prix varient en fin de marché. • m/Le prix des fraises/descendre/à quatre francs
Le reportage est presque prêt. • f/La dernière photo/parvenir/à la rédaction
Les commerces ferment. • x/Trois productrices/rentrer/avec leurs bouquets
Un auditeur cherche le lieu du reportage. • p/Les renseignements/arriver/par message
On range le matériel. • f/La carte de presse/rester/dans la voiture
La radio annonce une prochaine visite. • m/Le journaliste/partir/avec une invitation
`)
const musee=lines(`
Le château ferme pour travaux. • f/L’exposition/partir/pour le musée de la ville
Le déménagement commence à l’aube. • p/Les camions/arriver/devant la cour du château
Les portes de service sont ouvertes. • x/Les caisses/sortir/par la grande cour
Le portique est trop bas. • m/Le premier camion/passer/par le jardin
Une œuvre est très lourde. • f/La statue/arriver/au rez-de-chaussée par le monte-charge
Le nouveau musée a deux ailes. • x/Les peintures/arriver/dans la galerie nord
Un contrôle a lieu à l’arrivée. • m/Le responsable du transport/rester/près des caisses
Une galerie est en travaux. • p/Les portraits/retourner/dans la réserve
Le musée prévoit un éclairage spécial. • f/Une spécialiste/venir/placer les lampes
Un carton ne porte pas d’adresse. • m/Le plan du château/tomber/derrière une caisse
Les travaux sont terminés. • p/Les ouvriers/repartir/avec les outils
On distingue deux pièces de loin. • x/Les grandes mosaïques/rester/sur le mur du hall
Une vitrine vient de Paris. • f/La vitrine/arriver/avec une clé
Le catalogue arrive en retard. • m/Un exemplaire/parvenir/à la réception
Une salle accueille les groupes. • x/Les premières classes/entrer/par la nouvelle porte
L’entrée change de côté. • p/Deux visiteurs/aller/à l’ancienne billetterie
La visite guidée commence en bas. • f/La guide/monter/chercher le groupe
Les billets sont gratuits ce jour-là. • m/Le public/venir/en nombre
Un petit objet est introuvable. • f/La statuette/rester/au fond de sa boîte
Les œuvres sont classées par date. • p/Les tableaux les plus anciens/entrer/dans la première salle
Le musée accueille une école de dessin. • x/Des lycéennes/venir/copier les portraits
Une étiquette indique une origine suisse. • m/Le peintre/naître/près du lac de Morat
La visite continue à l’étage. • f/Une partie du groupe/passer/par l’escalier
Le couloir principal est fermé. • p/Les touristes/revenir/vers la sortie
Une nouvelle affiche remplace l’ancienne. • f/La date du retour/apparaître/sous le titre
Le personnel donne des plans. • x/Les gardiennes/aller/au point de rencontre
Des artistes participent à un atelier. • m/Le sculpteur/entrer/avec une boule de terre
La mosaïque est enfin complète. • p/Les morceaux manquants/arriver/d’un autre musée
La salle du fond est très calme. • f/La bibliothèque du château/devenir/une salle de lecture
Les écoles veulent voir les coulisses. • x/Les enseignantes/descendre/voir la réserve
Un portrait attire les visiteurs. • m/Le modèle du portrait/revenir/voir le tableau
La cour abrite un atelier. • p/Les enfants/sortir/pour dessiner le château
L’ascenseur est en panne. • f/La conservatrice/intervenir/auprès du service technique
Une galerie accueille un petit concert. • x/Les musiciennes/monter/sur une estrade
Le musée offre une carte aux visiteurs. • m/Un garçon/repartir/avec une image de la statue
Le programme change en cours de visite. • p/Les groupes scolaires/partir/plus tôt que prévu
Un photographe suit la visite. • f/Une photo de la salle/apparaître/dans le journal local
Le château organise un concours. • x/Deux lauréates/revenir/pour recevoir leur prix
Il y a un bruit dans la salle. • m/Un petit cadre/tomber/de la table
La directrice reçoit des invités. • f/L’invitation au musée/parvenir/aux artistes
Le hall se vide. • p/Les derniers visiteurs/passer/à la boutique
On vérifie les sorties. • x/Les portes du jardin/rester/fermées
Le musée prête une œuvre. • m/Le buste en bronze/aller/à la galerie de la gare
Une gardienne termine son service. • f/La gardienne/rentrer/à pied après la fermeture
Le musée ferme pour la nuit. • p/Les guides/descendre/éteindre les lumières
Les affiches annoncent la fin du prêt. • x/Les sculptrices/retourner/au château en septembre
On prépare un bilan. • m/Le nombre de visites/monter/à mille par semaine
Un nouvel artiste est invité. • f/La peintre/arriver/avec son dernier paysage
Le personnel retrouve la salle d’origine. • p/Les bancs/rester/à leur place pendant les travaux
L’exposition se termine. • x/Les visiteuses/sortir/avec un plan en souvenir
`)

const participes:Record<string,string>={
  arriver:'arrivé',entrer:'entré',monter:'monté',venir:'venu',tomber:'tombé',sortir:'sorti',passer:'passé',devenir:'devenu',
  rester:'resté',descendre:'descendu',aller:'allé',retourner:'retourné',revenir:'revenu',partir:'parti',
  rentrer:'rentré',naître:'né',intervenir:'intervenu',repartir:'reparti',apparaître:'apparu',parvenir:'parvenu',
}
function fait(unit:string,rows:string[]) {
  return makeBank(unit,'Au passé composé avec être, le participe passé s’accorde avec le sujet. Au féminin, ajoutez un e. Au pluriel, ajoutez un s.',
    unit==='reportageA2'?'Pour le journal, écrivez une phrase au passé composé avec être.':'Racontez ce déplacement au passé composé avec être.',
    rows.map(row=>{
      const [indice,notes]=row.split(' • ')
      const [genre,sujet,infinitif,fin]=notes.split('/')
      const accord='mfpx'.indexOf(genre)
      const participe=participes[infinitif]
      if(accord<0 || !participe) throw Error(row)
      const variantes=['','e','s','es'].map(terminaison=>participe+terminaison)
      const aux=accord<2?'est':'sont'
      const mots=sujet+' • '+infinitif+' • '+fin
      return task(sujet+' '+aux+' ['+variantes[accord]+'] '+fin+'.',[variantes[accord^1],variantes[accord^2]],mots,
        'Utilisez être au passé composé. Accordez le participe passé.',indice+' '+mots+'. '+(unit==='reportageA2'?'Quelle nouvelle annoncez-vous ?':'Que racontez-vous sur le musée ?'),infinitif,
        '« '+sujet+' » est '+['masculin singulier','féminin singulier','masculin pluriel','féminin pluriel'][accord]+
          '. Écrivez « '+aux+' '+variantes[accord]+' ».')
    }),2)
}
export const actualites=[fait('reportageA2',marche),fait('a2-l05',musee)]
