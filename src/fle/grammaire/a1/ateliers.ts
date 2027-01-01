import { etape } from './parcours'
import { ateliersDescriptions } from './ateliersDescriptions'
import { ateliersTemps } from './ateliersTemps'
import {familyWorkshop} from './famille'

// Une seule définition pour le menu, les pages, le guide et l’inventaire.
// Une fiche d’une ancienne révision ou modifiée à la main garde un énoncé
// compatible avec ses questions, y compris sur la page suivante.
type Atelier = [titre:string,consigne:string]
const heure='Lisez les aiguilles. Complétez avec à et l’heure en lettres.'
const legende='Écrivez chaque légende avec être ou avoir au présent.'
const meteo='Complétez le bulletin de chaque lieu ou moment. Utilisez une formule météo au présent.'
const ateliers:Record<string,Partial<Record<number,Atelier>>>={
  'a1-l20':{
    4:['Choisir une sortie sur l’affiche','Montrez le spectacle ou l’instrument. Choisissez ce, cet, cette ou ces.'],
    7:['Présenter le programme','Complétez chaque annonce avec le démonstratif. Regardez le début du nom et son nombre.'],
    8:['Vérifier les annonces du festival','Corrigez le premier mot en gras et recopiez chaque annonce du programme.'],
    16:['Annoncer les spectacles du quartier','Retrouvez le mot qui désigne le spectacle ou l’instrument sans modèle. Lisez le programme au groupe.'],
  },
  musees:{
    4:['Observer les œuvres au musée','Lisez la légende. Choisissez le démonstratif qui va avec le nom de l’œuvre, du lieu ou de l’outil.'],
    7:['Compléter le carnet de visite','Écrivez ce, cet, cette ou ces dans les commentaires du carnet.'],
    8:['Corriger les notes du guide','Corrigez le mot en gras et recopiez le commentaire entier. Vérifiez le premier son du nom masculin.'],
    16:['Montrer une œuvre à la classe','Complétez sans liste avec le démonstratif qui convient. Lisez les commentaires à deux.'],
  },
  lieuxCulturels:{
    4:['Repérer le lieu de rendez-vous','Lisez le message de la sortie et choisissez le mot qui désigne le lieu.'],
    7:['Donner le bon repère','Indiquez le lieu avec ce, cet, cette ou ces. Vérifiez le nombre et le premier son.'],
    8:['Rectifier les indications du plan','Corrigez le mot en gras avant le nom du lieu et recopiez le message.'],
    16:['Retrouver le groupe sur place','Complétez les indications sans liste pour montrer le lieu à vos amis.'],
  },
  artistes:{
    4:['Annoncer les artistes','Regardez la fiche de la personne ou du groupe. Choisissez la bonne forme du démonstratif.'],
    7:['Présenter les invités','Complétez les portraits avec ce, cet, cette ou ces. Regardez si la fiche indique un artiste, une artiste ou plusieurs personnes.'],
    8:['Relire le programme de la scène','Vérifiez le genre et le nombre. Corrigez le mot en gras et recopiez la présentation.'],
    16:['Présenter une personne ou un groupe','Retrouvez le premier mot sans liste puis présentez les artistes au public.'],
  },
  chambre:{
    4:['Observer la chambre de face','Situez l’objet en gras sur le plan. Choisissez les mots qui indiquent sa position.'],
    7:['Retrouver les objets dans la chambre','Complétez selon le plan. Utilisez à gauche, à droite, sur, sous ou dans.'],
    8:['Rectifier la description de la chambre','Regardez où se trouve l’objet en gras sur le plan. Corrigez la position et recopiez la phrase.'],
    16:['Indiquer où se trouve un objet','Observez le plan de face et complétez sans liste. Situez chaque objet en gras par rapport à l’autre.'],
  },
  paysages:{
    4:['Lire les légendes de la promenade','Choisissez la forme à placer après près ou au bord. Regardez l’article du lieu.'],
    7:['Placer un repère sur le parcours','Complétez avec du, de la, de l’ ou des pour situer chaque point du parcours.'],
    8:['Relire un itinéraire en Suisse','Corrigez les mots en gras après près ou au bord, puis recopiez la légende entière.'],
    16:['Présenter les lieux de la balade','Écrivez les mots manquants sans modèle. Lisez ensuite les légendes à votre groupe.'],
  },
  'a1-l18':{
    4:['S’adresser à la réception','Choisissez où est ou où sont selon le nombre de personnes ou de choses que vous cherchez.'],
    7:['Retrouver ses affaires à l’hôtel','Commencez la question avec où et le verbe être. Vérifiez le singulier et le pluriel.'],
    8:['Corriger les questions des clients','Le verbe en gras ne va pas avec le sujet. Corrigez-le et recopiez la question complète.'],
    16:['Demander où se trouve un service','Écrivez le début des questions sans aide. Jouez la conversation entre le client et la réceptionniste.'],
  },
  pension:{
    4:['Se renseigner sur le séjour','Lisez la réponse. Choisissez où pour un lieu et quand pour un moment.'],
    7:['Demander le lieu ou le moment','Complétez avec où ou quand. Aidez-vous de la réponse du personnel.'],
    8:['Vérifier une demande à l’accueil','Le mot en gras ne correspond pas à la réponse. Corrigez le début et recopiez la question.'],
    16:['Questionner le personnel','Retrouvez le premier mot sans modèle. À deux, posez la question puis donnez le renseignement.'],
  },
  voiture:{
    4:['Répondre au conducteur','Lisez le message. Choisissez quel ou quelle pour poser une question sur le trajet en voiture.'],
    7:['Préparer un covoiturage','Complétez chaque réponse avec quel ou quelle. Vérifiez le nom au singulier.'],
    8:['Relire les messages du trajet','Corrigez le premier mot en gras et recopiez la question avant de l’envoyer.'],
    16:['Préciser le départ entre amis','Écrivez le mot interrogatif au singulier sans modèle. Lisez le message et la réponse à deux.'],
  },
  autocar:{
    4:['Interroger le guide du car','Lisez le programme. Choisissez quels ou quelles pour poser une question sur la sortie.'],
    7:['Compléter le carnet de voyage','Écrivez quels ou quelles devant le nom pluriel. Vérifiez son genre.'],
    8:['Vérifier les questions du groupe','Corrigez le mot interrogatif en gras et recopiez la question au pluriel.'],
    16:['Préparer la visite en autocar','Retrouvez le premier mot de chaque question au pluriel sans modèle. Posez les questions au guide.'],
  },
  'a1-l16':{
    4:['Questionner au guichet de la gare','Lisez la réponse. Pour poser la question, choisissez la forme de quel qui va avec le nom.'],
    7:['Demander une information sur un départ','Complétez les questions avec quel, quelle, quels ou quelles. Le nom peut être après le verbe.'],
    8:['Vérifier les questions du voyageur','Corrigez le premier mot en gras et recopiez la question. Gardez la réponse de la personne au guichet.'],
    16:['Jouer un dialogue en gare','Écrivez le début des questions sans liste. Jouez les dialogues à deux en changeant de rôle.'],
  },
  billets:{
    4:['Lire les options de l’automate','Observez la rubrique. Choisissez le mot interrogatif qui va avec le nom de la question.'],
    7:['S’informer avant de payer','Complétez chaque question avec la bonne forme de quel. Regardez le nom du billet, de la carte ou du service demandé.'],
    8:['Relire la demande d’aide','Corrigez le mot en gras et recopiez la question. Vérifiez le genre et le nombre du nom.'],
    16:['Demander de l’aide devant l’automate','Écrivez le mot interrogatif sans modèle. Posez ensuite les questions à la personne qui vous aide.'],
  },
  'a1-l15':{
    4:['Prendre le bon bus','Qui va à cette destination ? Choisissez la forme du verbe aller qui correspond au sujet.'],
    7:['Décrire les trajets des voyageurs','Conjuguez aller au présent. Regardez la personne ou le moyen de transport au début de la phrase.'],
    8:['Vérifier les annonces du réseau','Corrigez le verbe en gras et recopiez l’annonce. Gardez la destination indiquée.'],
    16:['Renseigner un voyageur à l’arrêt','Complétez chaque trajet avec aller au présent sans modèle. Lisez les annonces à deux.'],
  },
  lieuxVille:{
    4:['Choisir un lieu en ville','Observez le lieu et son article. Choisissez les mots qui relient aller au nom du lieu.'],
    7:['Organiser des démarches','Complétez avec au, à la, à l’ ou aux. Aidez-vous du nom à côté de chaque image.'],
    8:['Corriger le programme de la visite','Le groupe en gras ne va pas avec le lieu. Corrigez-le et recopiez la phrase complète.'],
    16:['Expliquer où on va et pourquoi','Retrouvez sans liste le groupe qui précède le lieu. Présentez ensuite les démarches à deux.'],
  },
  blessures:{
    4:['Qui est tombé ?','Repérez la personne ou le groupe. Choisissez la forme de tomber qui convient au récit.'],
    7:['Raconter une chute','Complétez avec tomber au passé composé. Pensez à accorder le participe passé.'],
    8:['Vérifier les témoignages','Relisez le nom de la personne ou du groupe. Corrigez les mots en gras et recopiez le récit.'],
    16:['Écrire le récit pour le club','Complétez sans modèle avec tomber au passé composé. Gardez le lieu et le moment de la chute.'],
  },
  garde:{
    4:['Trouver le chemin de la pharmacie','Qui pose la question ? Qui donne le chemin ? Choisissez la bonne forme de devoir.'],
    7:['Questionner un passant','Complétez les questions et les indications avec devoir au présent. Observez le sujet.'],
    8:['Rectifier les échanges dans la rue','Corrigez le verbe en gras et recopiez la réplique. Le verbe de déplacement reste à l’infinitif.'],
    16:['Indiquer le chemin de nuit','Écrivez devoir au présent sans aide. Jouez les rôles du visiteur et du passant à deux.'],
  },
  'a1-l14':{
    4:['De la caisse à l’affiche','Lisez le message. Choisissez la forme qui convient à la personne ou à l’affiche.'],
    7:['Expliquer ce qu’il faut faire','Complétez avec il faut pour une affiche ou avec devoir au présent pour un client.'],
    8:['Corriger les consignes de la caisse','Remplacez les mots en gras par la bonne forme. Recopiez la consigne sans changer l’action.'],
    16:['Préparer les messages de la pharmacie','Reformulez chaque message sans aide. Respectez le verbe demandé et gardez le second verbe à l’infinitif.'],
  },
  medicaments:{
    4:['Reconnaître les produits au comptoir','Regardez le produit. Choisissez la forme de quel qui va avec le nom dans la question.'],
    7:['Demander la bonne boîte','Complétez avec quel, quelle, quels ou quelles. Le nombre de produits peut changer.'],
    8:['Relire la liste des commandes','Corrigez le mot en gras. Recopiez la question avec le bon accord.'],
    16:['Renseigner un client','Écrivez la forme de quel sans liste. Posez les questions à deux, à tour de rôle.'],
  },
  soins:{
    4:['Vérifier les produits de la trousse','Comparez la liste et la quantité disponible. Choisissez le début de la phrase.'],
    7:['Compter les produits manquants','Complétez avec il y a ou il manque. Vérifiez si le nombre indique le contenu ou ce qu’il faut ajouter.'],
    8:['Corriger le relevé des produits','La personne a confondu les produits disponibles et les produits manquants. Corrigez les mots en gras et recopiez la phrase.'],
    16:['Préparer une nouvelle sortie','Décrivez le stock sans liste de réponses. Écrivez il y a pour le contenu ou il manque pour ce qu’il faut ajouter.'],
  },
  'a1-l13':{
    4:['Où avez-vous mal ?','Lisez la partie du corps. Choisissez les mots à écrire après « mal ».'],
    7:['Situer la douleur','Complétez avec au, à la, à l’ ou aux. Lisez le nom avant de choisir.'],
    8:['Corriger les notes du cabinet','Le groupe en gras ne convient pas. Corrigez-le et recopiez la phrase du patient.'],
    16:['Transmettre le message du patient','Complétez sans aide. Gardez le côté ou le moment indiqué par la personne.'],
  },
  symptomes:{
    4:['Reconnaître un état ou une sensation','Observez les mots après le trait. Choisissez la forme correcte du verbe être ou du verbe avoir.'],
    7:['Décrire ce que l’on ressent','Écrivez le verbe être ou avoir au présent. Vérifiez de qui on parle.'],
    8:['Relire les messages des patients','Corrigez le verbe en gras. Recopiez le message sans changer le symptôme.'],
    16:['Expliquer un problème au cabinet','Complétez les messages sans modèle. Utilisez être ou avoir au présent.'],
  },
  consultation:{
    4:['Identifier la demande au téléphone','Lisez la réponse du secrétariat. Choisissez le début de la question.'],
    7:['Changer un rendez-vous','Complétez les demandes en tenant compte de la réponse. Pour demander un service, pensez à « Pouvez-vous ».'],
    8:['Vérifier les renseignements demandés','La question ne va pas avec la réponse. Corrigez les mots en gras et recopiez la question.'],
    16:['Appeler le secrétariat','Retrouvez le début de chaque question sans liste. Jouez les échanges à deux.'],
  },
  monCorps:{
    4:['Un côté du corps ou les deux ?','Lisez le nombre à côté du dessin. Choisissez le bon groupe de mots pour chaque geste.'],
    7:['Montrer les parties du corps','Écrivez le nom avec le, la, l’ ou les. Vérifiez la fin du nom quand vous montrez plusieurs parties.'],
    8:['Corriger la fiche des mouvements','Corrigez les mots en gras selon le nombre indiqué. Recopiez toute la phrase.'],
    16:['Décrire les gestes sans modèle','Complétez avec le nom et son article. Pensez aux noms qui ne changent pas au pluriel.'],
  },
  descriptionLieu:{
    4:['Nommer, montrer ou situer ?','Lisez la question. Choisissez les premiers mots de la réponse. Le canari vous rappelle le mot de lieu.'],
    7:['Où sont les objets ?','Complétez chaque dialogue. Pour répondre à une question avec « où », reprenez le nom avec il, elle, ils ou elles.'],
    8:['Vérifier les réponses du guide','Le début de la réponse est incorrect. Corrigez les mots en gras. Recopiez la réponse complète.'],
    16:['Guider un visiteur','Répondez sans modèle. Nommez ce que vous montrez, dites ce que vous voyez ou indiquez la position.'],
  },
  buffet:{
    4:['Répartir les préparatifs du buffet','Regardez la carte et le sujet. Entourez la bonne forme du verbe.'],
    7:['Qui apporte quoi ?','Complétez les notes du buffet avec apporter ou partager au présent. Regardez le verbe de chaque carte.'],
    8:['Vérifier la liste des organisateurs','Recopiez les notes du buffet. Corrigez le verbe en gras. Pensez aux sujets qui désignent plusieurs personnes.'],
    16:['Annoncer les plats à partager','Conjuguez le verbe de chaque carte. Lisez le programme du buffet à voix haute.'],
  },
  'a1-l03':{
    4:['Répondre non à une invitation','Lisez le message et l’explication. Choisissez le groupe de mots qui convient pour répondre non.'],
    7:['Donner une réponse négative','Complétez la réponse avec le verbe de la question. Placez ne ou n’ et pas autour du verbe conjugué.'],
    8:['Corriger les réponses des invités','Lisez l’explication. Corrigez les mots en gras et recopiez toute la réponse négative.'],
    16:['Réagir aux messages sans modèle','Répondez non avec le verbe de chaque question. Lisez votre réponse et son explication.'],
  },
  rituels:{
    4:['Associer chaque geste à la bonne personne','Observez la carte. Choisissez le pronom et le verbe qui vont avec le sujet.'],
    7:['Du réveil au coucher','Conjuguez le verbe indiqué pour chaque habitude. Écrivez aussi le petit mot qui accompagne le verbe.'],
    8:['Corriger les gestes du matin et du soir','Corrigez les mots en gras. Recopiez la phrase en gardant le sujet.'],
    16:['Raconter les habitudes de la maison','Décrivez chaque habitude avec le verbe indiqué au présent. Faites attention au sujet.'],
  },
  'a1-l08':{
    4:['Se laver et s’habiller','Lisez le verbe après le trait. Choisissez le pronom avec ou sans apostrophe.'],
    7:['La toilette après le sport','Ajoutez le pronom qui manque avant chaque geste. Pensez à l’apostrophe.'],
    8:['Réparer les apostrophes du vestiaire','Corrigez le pronom en gras. Recopiez la phrase en vérifiant l’espace après le pronom.'],
    16:['Décrire sa préparation','Complétez les gestes sans modèle. Relisez le pronom et le verbe à voix haute.'],
  },
  quotidien:{
    4:['Lire le relevé des activités','Lisez la fréquence en gras. Choisissez les mots qui correspondent à cette habitude.'],
    7:['Une semaine à la maison et en cours','Complétez le verbe et la fréquence à partir de la carte. Pour zéro fois, pensez à la négation.'],
    8:['Corriger le relevé de la semaine','La fréquence de la phrase ne correspond pas à celle de la carte. Rectifiez les mots en gras et écrivez la phrase.'],
    16:['Parler de ses habitudes','Écrivez le verbe avec toujours, souvent, parfois ou ne… jamais selon la fréquence indiquée.'],
  },
  tempsJournee:{
    4:['Repérer le début et la fin du programme','Classez les trois heures de la journée. Choisissez le mot qui convient pour l’heure en gras.'],
    7:['Raconter un moment de la journée','Comparez les trois heures. Ajoutez le mot qui indique si l’action à cette heure est la première, la deuxième ou la dernière.'],
    8:['Corriger un récit de la journée','Retrouvez la place de l’action dans la journée. Remplacez le mot en gras dans la phrase et recopiez-la.'],
    16:['Du matin au soir','Lisez le programme. Commencez la phrase par un mot qui indique la place de cette action.'],
  },
  troisRepas:{
    4:['Préparer trois rendez-vous pour manger','Regardez le repas et son heure. Choisissez le pronom et le verbe qui vont avec le sujet.'],
    7:['Se retrouver ou se mettre à table','Conjuguez le verbe indiqué. N’oubliez pas le pronom devant le verbe.'],
    8:['Relire les invitations aux repas','Le groupe en gras ne va pas avec le sujet. Corrigez-le et recopiez la phrase avec son heure.'],
    16:['Annoncer le programme des repas','Complétez les rendez-vous au présent sans liste. Dites à quelle heure chaque personne mange.'],
  },
  materiel:{
    4:['Comprendre la demande de matériel','Regardez l’objet et lisez la réponse. Choisissez les mots qui manquent dans la question.'],
    7:['Emprunter ou ranger le matériel','Complétez les demandes des élèves. Distinguez une personne, un objet, un outil, un lieu ou un nombre.'],
    8:['Rectifier les demandes de la classe','Le groupe en gras ne convient pas. Réécrivez la question qui correspond à la réponse.'],
    16:['Poser une question sur un objet','Complétez chaque échange sans aide. Relisez le dialogue à deux.'],
  },
  devoirs:{
    4:['Vérifier les devoirs de la semaine','Lisez la réponse de votre camarade. Choisissez la bonne question.'],
    7:['Préparer une révision à deux','Complétez la question. Pour un nombre de pages ou d’exemples, pensez à « de » ou « d’ ».'],
    8:['Revoir les questions avant l’examen','Remplacez les mots en gras et recopiez la question. Vérifiez le renseignement demandé.'],
    16:['S’informer après une absence','Retrouvez le mot ou le groupe manquant dans chaque échange sans consulter de liste.'],
  },
  'a1-l07':{
    4:['Lire l’agenda du cours','Choisissez le début de la question. Repérez le jour, l’heure, la durée ou un autre moment.'],
    7:['Interroger un camarade sur son horaire','Lisez chaque note de l’agenda. Complétez la question avec le repère précis.'],
    8:['Vérifier les questions du délégué','Le début en gras ne correspond pas à l’agenda. Réécrivez la question.'],
    16:['Demander une précision sur le cours','Retrouvez le début de chaque question sans liste de mots.'],
  },
  campus:{
    4:['Repérer une salle ou un trajet','Lisez la réponse de l’accueil. Choisissez le début de la question.'],
    7:['Chercher son chemin sur le campus','Complétez la question. S’il s’agit d’une salle ou d’un étage, employez ce nom dans votre question.'],
    8:['Corriger les questions des visiteurs','Remplacez le groupe en gras pour retrouver la question posée à l’accueil. Recopiez la question.'],
    16:['Interroger la réception sans modèle','Retrouvez la question à partir de la réponse. Utilisez « salle » ou « étage » quand le repère est indiqué.'],
  },
  inscription:{
    4:['Associer les questions et les réponses du guichet','Lisez la réponse du secrétariat et choisissez le bon début de question.'],
    7:['Préparer une inscription','Complétez chaque question selon la réponse donnée par le secrétariat. Pour une heure précise, utilisez le mot « heure ».'],
    8:['Rectifier une demande au secrétariat','Le mot en gras ne correspond pas à la réponse du guichet. Corrigez toute la question.'],
    16:['Demander un renseignement sans aide','Complétez la question sans liste de mots. Pour une heure précise, utilisez le mot « heure ».'],
  },
  'a1-l09':{
    4:['Reconnaître les qualités au travail','Lisez le portrait. Choisissez le groupe qui convient au sujet.'],
    7:['Décrire l’équipe','Complétez avec le verbe être au présent et la qualité indiquée. Accordez les deux mots.'],
    8:['Corriger les portraits des collègues','Corrigez l’accord de la qualité en gras. Recopiez la phrase.'],
    16:['Présenter ses collègues sans modèle','Conjuguez être au présent et accordez l’adjectif avec le sujet.'],
  },
  qualites:{
    4:['Conseiller une personne dans l’immeuble','Tutoyez la personne indiquée. Choisissez le conseil qui lui convient.'],
    7:['Compléter un conseil de voisinage','Utilisez « Sois » et accordez la qualité avec la personne indiquée.'],
    8:['Relire les conseils aux voisins','Corrigez l’accord du mot en gras. Réécrivez le conseil en tutoyant la personne.'],
    16:['Donner un conseil sans aide','Commencez par être à l’impératif. Tutoyez la personne et accordez la qualité.'],
  },
  outilsBureau:{
    4:['Demander le matériel du bureau','Choisissez de, d’un ou d’une selon le matériel demandé.'],
    7:['Compléter une demande de fournitures','Lisez le besoin. Regardez le genre et le nombre du nom puis complétez.'],
    8:['Corriger les demandes de l’équipe','Remplacez le groupe en gras après besoin et recopiez la phrase.'],
    16:['Expliquer un besoin sans modèle','Ajoutez les mots manquants entre besoin et le nom du matériel.'],
  },
  entreprise:{
    4:['Annoncer la prochaine tâche','Choisissez la forme du verbe aller qui convient au sujet. Gardez le deuxième verbe à l’infinitif.'],
    7:['Préparer la journée de travail','Conjuguez aller pour dire ce que chaque personne va faire.'],
    8:['Corriger le programme de la journée','Corrigez le verbe en gras et réécrivez le projet au futur proche.'],
    16:['Présenter ses projets au travail','Retrouvez la forme du verbe aller au présent sans liste de mots.'],
  },
  logements:{
    4:['Découvrir les types de logements','Observez le logement. Choisissez un, une ou des pour le présenter.'],
    7:['Présenter une annonce de logement','Écrivez l’article indéfini devant le nom. Regardez le genre et le nombre.'],
    8:['Corriger les annonces de location','Remplacez le mot en gras et recopiez la phrase avec un, une ou des.'],
    16:['Parler d’un nouveau logement','Présentez le logement avec le bon article sans liste de mots.'],
  },
  'a1-l04':{
    4:['Visiter les pièces de la maison','Retrouvez le nom de la pièce dans la première phrase. Choisissez le, la, l’ ou les.'],
    7:['Reprendre le nom d’une pièce','Ajoutez l’article défini. Regardez la première lettre du nom au singulier.'],
    8:['Corriger les notes de visite','Corrigez l’article en gras et recopiez la deuxième phrase.'],
    16:['Décrire la maison sans modèle','Complétez chaque phrase avec l’article défini qui convient.'],
  },
  adresse:{
    4:['Lire les indications du facteur','Reprenez le nom déjà cité. Choisissez le bon article devant le nom.'],
    7:['Compléter une adresse ou une livraison','Ajoutez le, la, l’ ou les pour désigner ce qui est déjà connu.'],
    8:['Rectifier les messages de la poste','Remplacez l’article en gras. Réécrivez la deuxième phrase.'],
    16:['Retrouver les repères du quartier','Complétez chaque message sans modèle. Respectez le singulier et le pluriel.'],
  },
  'a1-l05':{
    4:['Choisir une solution avec pouvoir','Lisez la situation et choisissez la forme de pouvoir qui convient au sujet.'],
    7:['Expliquer comment utiliser un appareil','Conjuguez pouvoir. Gardez le verbe suivant à l’infinitif.'],
    8:['Vérifier les conseils pour la maison','Le mot en gras ne correspond pas au sujet. Corrigez pouvoir puis réécrivez la phrase.'],
    16:['Dire ce qu’on peut faire','Complétez sans modèle avec pouvoir au présent.'],
  },
  reparateurs:{
    4:['Annoncer qui vient réparer','Repérez la personne qui se déplace. Choisissez la forme de venir.'],
    7:['Compléter le carnet des interventions','Écrivez venir au présent avec le sujet indiqué.'],
    8:['Corriger les messages des artisans','Accordez le verbe en gras avec le sujet et recopiez le message.'],
    16:['Présenter une visite de dépannage','Conjuguez venir sans liste de réponses.'],
  },
  pannes:{
    4:['Choisir quoi prendre en cas de panne','Lisez le problème et choisissez la forme de prendre qui convient.'],
    7:['Préparer le matériel et les démarches','Complétez chaque réponse avec prendre au présent.'],
    8:['Revoir les messages au concierge','Changez le verbe en gras et réécrivez toute la phrase au présent.'],
    16:['Réagir à un problème à la maison','Écrivez la forme de prendre sans modèle. Regardez le sujet.'],
  },
  'a1-l06':{
    4:['Lire les consignes du hall','Choisissez la forme du verbe pour parler à tous les habitants.'],
    7:['Compléter les affiches de l’immeuble','Mettez le verbe indiqué à l’impératif avec vous.'],
    8:['Rectifier une affiche pour les habitants','Le verbe en gras s’adresse à une seule personne. Réécrivez la consigne pour tous.'],
    16:['Donner une consigne à tous les voisins','Écrivez le verbe sans modèle. Commencez la consigne par une majuscule.'],
  },
  vieClasse:{
    4:['Reconnaître les consignes de classe','Regardez le geste demandé. Choisissez le verbe qui s’adresse à toute la classe.'],
    7:['Faire participer les élèves','Complétez chaque consigne pour plusieurs élèves. Écrivez seulement le verbe.'],
    8:['Passer d’un élève à toute la classe','Changez le verbe en gras et recopiez la nouvelle consigne.'],
    16:['Donner les instructions du cours','Utilisez la forme avec vous sans écrire le pronom.'],
  },
  itineraire:{
    4:['Guider un ami ou des visiteurs','Suivez le trajet et choisissez le verbe selon la personne indiquée.'],
    7:['Indiquer le chemin à pied','Écrivez le verbe à l’impératif. Faites attention à tu et vous.'],
    8:['Corriger les indications de trajet','Changez le verbe en gras pour parler à la bonne personne. Réécrivez la consigne.'],
    16:['Orienter les passants sans modèle','Observez le repère et complétez chaque indication à l’impératif.'],
  },
  animaux:{
    4:['Prendre soin des animaux','Choisissez le verbe pour parler à un ami (tu) ou à un groupe (vous).'],
    7:['Donner une consigne pour un animal','Écrivez le verbe à l’impératif. Regardez à qui vous parlez.'],
    8:['Corriger une consigne au refuge','Le verbe en gras ne correspond pas à la personne. Corrigez et recopiez la consigne.'],
    16:['Dire comment aider un animal','Donnez la consigne sans modèle. Gardez le verbe sans écrire tu ou vous.'],
  },
  voisinage:{
    4:['Reconnaître une interdiction','Choisissez la forme qui interdit une action à tous les voisins.'],
    7:['Compléter le règlement de la laverie','Écrivez ne ou n’, le verbe à l’impératif et pas.'],
    8:['Relire une affiche pour les voisins','Les mots en gras sont dans le désordre. Réécrivez toute l’interdiction.'],
    16:['Rappeler les règles des espaces communs','Écrivez le début de l’interdiction sans modèle. Adressez-vous à tous les voisins.'],
  },
  'a1-l19':{
    4:['Au programme du club','Retrouvez le nom du sport avec du, de la ou de l’ après le verbe faire.'],
    7:['Quel sport pour ce rendez-vous ?','Reprenez le nom de l’activité avec le bon article. Aidez-vous du nom du sport.'],
    16:['Présenter son activité sportive','Complétez chaque proposition avec le nom du sport et son article après faire.'],
  },
  'a1-l17':{
    4:['Retrouver la destination du vol','Choisissez le pays d’arrivée avec en, au ou aux.'],
    7:['Où arrive cet avion ?','Complétez la phrase avec en, au ou aux et le pays de destination.'],
    16:['Lire les vols au départ','Écrivez le pays et sa préposition pour chaque vol.'],
  },
  bagages:{
    4:['Lire une étiquette de bagage','Retrouvez la provenance indiquée sur l’étiquette avec de, d’, du ou des.'],
    7:['Retrouver le pays de départ','Complétez chaque phrase avec le nom du pays et la préposition de provenance.'],
    16:['Signaler la provenance du bagage','Indiquez le pays de départ de chaque bagage avec la préposition correcte.'],
  },
  formalites:{
    4:['Relier le document au trajet','Lisez le sens du trajet et choisissez le groupe qui convient au pays indiqué.'],
    7:['Provenance ou destination ?','Observez le sens du voyage. Écrivez la préposition puis le pays.'],
    16:['Préciser le trajet sur les documents','Complétez chaque phrase avec le pays et la préposition qui indique le bon sens du trajet.'],
  },
  soignants:{
    4:['Chez qui ou à quel endroit ?','Lisez la fiche du rendez-vous et choisissez le groupe qui convient à chaque phrase.'],
    7:['Un professionnel ou un lieu ?','Écrivez le groupe complet avec chez ou avec la forme correcte de à.'],
    16:['Indiquer un rendez-vous de santé','Complétez la phrase avec le nom et la préposition qui convient.'],
  },
  centres:{
    4:['Se repérer au centre de soins','Associez chaque lieu au bon groupe avec au, à la, à l’ ou aux.'],
    7:['Trouver le bon service','Complétez la phrase avec au, à la, à l’ ou aux et le nom du lieu.'],
    16:['Donner un lieu de rendez-vous','Écrivez le groupe manquant en reprenant le lieu indiqué.'],
  },
  'a1-l12':{
    4:['Associer le pain et sa garniture','Complétez les commandes avec au, à la ou aux. Aidez-vous de l’article du nom.'],
    7:['Préciser le goût du pain','Regardez le nom de l’ingrédient et choisissez au, à la ou aux.'],
    13:['Au comptoir des sandwichs','Écrivez la phrase entière avec au, à la ou aux et la garniture indiquée.'],
  },
  viennoiseries:{
    4:['Vérifier la commande de viennoiseries','Retrouvez la réponse qui remplace le produit par en et garde le bon nombre.'],
    7:['Combien en voulez-vous ?','Utilisez en avant le verbe et conservez le nombre après le verbe.'],
    16:['Confirmer la quantité','Complétez la réponse sans répéter le nom des viennoiseries. Gardez le nombre.'],
  },
  patisseries:{
    4:['Les goûts à la pâtisserie','Choisissez la forme de préférer qui correspond à la personne.'],
    7:['Quel dessert choisir ?','Complétez chaque choix avec le verbe préférer au présent. Vérifiez les accents.'],
    16:['Exprimer une préférence','Écrivez la forme de préférer qui convient à chaque personne.'],
  },
  marche:{
    4:['Composer le panier du marché','Lisez la liste de courses et trouvez le groupe qui convient à chaque achat.'],
    7:['Commander un fruit ou un légume','Reprenez la mesure de la liste puis écrivez de ou d’ et le produit.'],
    16:['Du panier à la phrase','Complétez les achats avec la quantité et le produit indiqués.'],
  },
  recette:{
    4:['Retrouver les ingrédients','Utilisez le nom proposé pour compléter la recette avec de ou d’ et cet ingrédient.'],
    7:['Une mesure pour chaque ingrédient','Lisez la mesure et ajoutez de ou d’ devant le nom de l’ingrédient.'],
    16:['Compléter les étapes de cuisine','Écrivez le groupe manquant après la quantité indiquée.'],
  },
  'a1-l11':{
    4:['Corriger une commande au restaurant','Refusez le produit. Complétez avec ne … pas de ou d’ et gardez le même sujet.'],
    7:['Refuser un ingrédient','Transformez le verbe et l’article pour dire le contraire. Écrivez aussi le nom de l’aliment.'],
    16:['Une commande à rectifier','Écrivez la partie manquante de chaque phrase à la forme négative.'],
  },
  boissons:{
    4:['Ajouter ou retirer un supplément','Lisez la modification. Choisissez le groupe qui commence par « avec » ou « sans ».'],
    7:['Modifier la commande au café','Employez « avec » et un article ou « sans » suivi du nom du supplément.'],
    16:['Servir la bonne boisson','Écrivez la fin de la commande en respectant chaque modification.'],
  },
  'a1-l10':{
    4:['Demander un article ou une permission','Complétez la demande avec la forme polie du verbe indiqué.'],
    7:['Je parle pour moi ou pour nous','Choisissez la forme polie selon la personne et le verbe.'],
    13:['Dans la cabine d’essayage','Adressez-vous au personnel avec la personne et le verbe indiqués.'],
  },
  tenue:{
    4:['Associer la tenue et la personne','Complétez la phrase avec la tenue indiquée. Observez le sujet.'],
    7:['Que porte chaque personne ?','Utilisez porter au présent. Accordez la couleur avec le vêtement.'],
    16:['Décrire une tenue sans modèle','Complétez chaque phrase avec porter, le nom et la couleur.'],
  },
  accessoires:{
    4:['Au guichet des objets trouvés','Complétez avec ce, cet, cette ou ces pour montrer la personne ou l’objet.'],
    7:['Reconnaître un accessoire perdu','Écrivez le démonstratif qui convient. Observez le mot qui suit.'],
    13:['Signaler un objet perdu','Répondez à chaque interlocuteur. Montrez l’objet ou la personne avec ce, cet, cette ou ces.'],
  },
  couleurs:{
    4:['Les commandes de couleurs','Complétez avec la couleur de la commande. Accordez avec le nom.'],
    7:['Préciser la couleur','Écrivez la couleur indiquée. Vérifiez le genre et le nombre du nom.'],
    16:['Lire une commande sans modèle','Ajoutez la couleur dans chaque phrase. Faites les accords.'],
  },
  cadeaux:{
    4:['Un cadeau ou plusieurs ?','Complétez la question ou la réponse avec coûte ou coûtent.'],
    7:['Au comptoir des cadeaux','Complétez avec coûter au présent. Repérez le sujet avant ou après le verbe.'],
    13:['Un échange sur le prix','Posez la question ou annoncez le prix avec le nom du cadeau.'],
  },
  matieres:{
    4:['Les étiquettes de la boutique','Choisissez la forme qui correspond à la matière et au nombre de vêtements.'],
    7:['La composition des vêtements','Utilisez le nom de la matière. Complétez avec être et en.'],
    16:['Présenter un vêtement sans modèle','Écrivez la composition à partir du renseignement de chaque étiquette.'],
  },
  dateInvitation:{
    4:['Les jours de mon agenda','Complétez avec le jour proposé, avec ou sans « le ». Observez les indices de fréquence.'],
    7:['Un rendez-vous ou une habitude ?','Pour chaque activité, indiquez le jour ou la date. Vérifiez si « le » est nécessaire.'],
    16:['Compléter mon agenda sans aide','Complétez chaque phrase avec le jour ou la date.'],
  },
  heureInvitation:{
    4:['Associer les heures aux cadrans',heure],
    7:['Lire les aiguilles et compléter',heure],
    16:['Donner le rendez-vous sans aide',heure],
  },
  portrait:{
    4:['Classer les détails du portrait','Écrivez le verbe conjugué dans la bonne colonne.'],
    7:['Écrire les légendes',legende],
    16:['Décrire une personne sans aide',legende],
  },
  meteo:{
    4:['Associer les formules météo','Choisissez une formule pour chaque bulletin. Une formule peut servir plusieurs fois.'],
    7:['Compléter les bulletins',meteo],
    16:['Annoncer le temps sans aide',meteo],
  },
}
export function atelierA1(unit:string,id:number,revision=2,edite=false):Atelier|undefined {
  const t=etape(unit,id)
  if (revision===3 && t) return [t[0],t[1]]
  if (revision===3) return edite ? undefined : (ateliersDescriptions[unit] ?? ateliersTemps[unit])?.[id]
  if (ateliers[unit]) return revision===2 && !edite ? ateliers[unit][id] : undefined
  if (edite && (unit==='a1-l02' || unit==='parente') && [4,7,8,14].includes(id)) return
  return familyWorkshop(unit,id,revision)
}
