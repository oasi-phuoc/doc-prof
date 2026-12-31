import { makeBank } from '../model'
import { cap,lines,task } from '../a1/support'

// Pour chaque geste, le contexte précise le besoin et le destinataire.
// Les deux formes sont vérifiées séparément, y compris les accents.
const animaux=lines(`
Le lapin a faim./Tu/nourrir/nourris/nourrissez/le lapin
Le chien attend sa promenade./Vous/sortir/sors/sortez/le chien
Le chat perd ses poils./Tu/brosser/brosse/brossez/le chat
Le bol du hamster est vide./Vous/remplir/remplis/remplissez/le bol du hamster
L’eau de la tortue est sale./Tu/changer/change/changez/l’eau de la tortue
L’oiseau est dans une pièce fermée./Vous/ouvrir/ouvre/ouvrez/la cage
Le parc est près de la route./Tu/attacher/attache/attachez/la laisse du chien
Le cheval veut quitter le pré./Vous/fermer/ferme/fermez/le portail
Les canards restent près du chemin./Tu/observer/observe/observez/les canards de loin
La niche est pleine de boue./Vous/nettoyer/nettoie/nettoyez/la niche
La vache refuse de manger./Tu/appeler/appelle/appelez/le vétérinaire
Le mouton attend son repas./Vous/donner/donne/donnez/du foin au mouton
La promenade va commencer./Tu/mettre/mets/mettez/le collier au chiot
La poule a fini de boire./Vous/laver/lave/lavez/la gamelle
Le cavalier descend./Tu/tenir/tiens/tenez/le cheval
Les poissons viennent de naître./Vous/regarder/regarde/regardez/l’aquarium
Les oiseaux ont fini leur repas./Tu/acheter/achète/achetez/des graines
Le petit chat vient de rentrer./Vous/laisser/laisse/laissez/dormir le chat
La souris a besoin de calme./Tu/préparer/prépare/préparez/une cachette
Le rendez-vous est demain./Vous/lire/lis/lisez/le carnet de santé du chien
Le vétérinaire veut connaître son poids./Tu/peser/pèse/pesez/le chaton
La porte du jardin est ouverte./Vous/chercher/cherche/cherchez/la tortue
Le cheval rentre du pré./Tu/enlever/enlève/enlevez/la boue des sabots
Le repas du chien est terminé./Vous/ranger/range/rangez/les croquettes
La souris traverse la cuisine./Tu/prendre/prends/prenez/une boîte vide
Le chat ronronne sur le canapé./Vous/caresser/caresse/caressez/le chat doucement
Une aile semble blessée./Tu/montrer/montre/montrez/l’oiseau au vétérinaire
Le hamster est très actif./Vous/choisir/choisis/choisissez/une roue adaptée
La pluie commence./Tu/ramener/ramène/ramenez/le chien à la maison
Les deux chats se disputent./Vous/séparer/sépare/séparez/les deux chats
Le bac du lapin sent mauvais./Tu/vider/vide/videz/le bac
Le sol est très chaud./Vous/protéger/protège/protégez/les pattes du chien
Il fait trente degrés./Tu/garder/garde/gardez/le lapin à l’ombre
La souris aime les tunnels./Vous/installer/installe/installez/un tunnel dans la cage
Une famille cherche un animal./Tu/visiter/visite/visitez/le refuge
Les moutons vont dans le pré./Vous/vérifier/vérifie/vérifiez/la clôture
Les vaches occupent le champ./Tu/suivre/suis/suivez/le sentier avec le chien
Sa poule est dans notre jardin./Vous/prévenir/préviens/prévenez/la voisine
Le chat doit partir en voiture./Tu/porter/porte/portez/la caisse du chat
Le chaton est perdu./Vous/afficher/affiche/affichez/la photo du chaton
La nuit sera froide./Tu/poser/pose/posez/une couverture dans la niche
La vache protège son petit./Vous/rester/reste/restez/loin du veau
Le collier a une étiquette./Tu/écrire/écris/écrivez/le nom du chien
Le chien est devant une boutique./Vous/attendre/attends/attendez/son maître
Le cheval est fatigué./Tu/faire/fais/faites/une pause
L’aquarium est près du radiateur./Vous/demander/demande/demandez/conseil au vendeur
Le chiot veut jouer./Tu/lancer/lance/lancez/la balle
Le chemin est étroit./Vous/marcher/marche/marchez/au pas avec le cheval
Le chien a marché dans une flaque./Tu/essuyer/essuie/essuyez/ses pattes
Le canard est blessé./Vous/noter/note/notez/le numéro du refuge
`)

const voisinage=lines(`
Le concierge vient de laver le hall./bloquer/bloquez/le passage avec un seau
Le ménage est terminé./laisser/laissez/la serpillière sur le sol
Un voisin dort./utiliser/utilisez/la machine à laver cette nuit
La boîte porte un autre nom./prendre/prenez/le courrier du voisin
Le couloir est glissant./courir/courez/dans le couloir
Le local est privé./ouvrir/ouvrez/la porte du local
Les fenêtres sont ouvertes./faire/faites/du bruit après minuit/de bruit après minuit
Cette poubelle est pour le carton./jeter/jetez/du verre ici/de verre ici
La balayette sert à tout le monde./garder/gardez/la balayette chez vous
Les produits sont dangereux./mettre/mettez/les produits ménagers au sol
Une affiche interdit le tabac./fumer/fumez/dans le hall
La peinture est neuve./salir/salissez/les murs de la laverie
Le concierge doit passer./fermer/fermez/la porte avant son départ
La cour est un lieu de passage./vendre/vendez/des meubles ici/de meubles ici
Le sol est fragile./utiliser/utilisez/le balai dur
Un endroit est prévu pour les vélos./laver/lavez/votre vélo dans le hall
La lessive appartient à un voisin./employer/employez/sa lessive
Le camion de recyclage arrive./déplacer/déplacez/les poubelles
Les fleurs viennent de pousser./marcher/marchez/sur les fleurs
Le couloir doit rester libre./poser/posez/le linge devant la porte
Les arbres appartiennent à la commune./couper/coupez/les branches
Le seau est plein./laisser/laissez/le robinet ouvert
La porte vient de sécher./dessiner/dessinez/sur la porte
Le toit est en travaux./monter/montez/sur le toit
Le trottoir est réservé aux piétons./garer/garez/la voiture sur le trottoir
La cour est près des chambres./allumer/allumez/un feu dans la cour/de feu dans la cour
Le produit peut brûler la peau./toucher/touchez/ce produit sans gants
La laverie doit rester propre./manger/mangez/dans la laverie
La clé est commune./changer/changez/la serrure
Le voisin a du linge dehors./secouer/secouez/le tapis par la fenêtre
Le bébé fait la sieste./crier/criez/dans l’escalier
Un locataire a peur des chiens./laisser/laissez/le chien seul dans le hall
Le concierge transporte les déchets./prendre/prenez/son chariot
La salle est vide./oublier/oubliez/d’éteindre la lumière
La pluie arrive./ranger/rangez/les outils dehors
La commune protège la fontaine./nourrir/nourrissez/les pigeons près du bassin
Un tableau est prévu au sous-sol./coller/collez/des affiches sur la vitre/d’affiches sur la vitre
Le garage est complet./occuper/occupez/deux places
C’est dimanche matin./utiliser/utilisez/la perceuse
Le jardin est commun./arracher/arrachez/les plantes
La sortie est obligatoire en cas de feu./cacher/cachez/la sortie avec des cartons
Le dépôt des meubles est demain./déposer/déposez/le canapé dans la cour ce soir
Le parquet est neuf./entrer/entrez/avec des patins
Les voisins se couchent tôt./sonner/sonnez/après minuit
Une alarme retentit./prendre/prenez/l’ascenseur en cas de feu
L’éponge est pleine de savon./essuyer/essuyez/le miroir avec cette éponge
La barrière protège les enfants./enlever/enlevez/la barrière
Les déchets vont au recyclage./abandonner/abandonnez/les sacs sur la pelouse
La pelle vient de casser./ramasser/ramassez/le verre avec cette pelle
Le chiffon est encore humide./remettre/remettez/le chiffon dans le tiroir
`)

export const consignes=[
  makeBank('animaux','Pour parler à un ami, utilisez la forme avec tu sans le sujet. Pour un groupe, utilisez la forme avec vous sans le sujet.',
    'Donnez une consigne adaptée à la personne ou au groupe.',animaux.map(row=>{
      const [situation,qui,infinitif,tu,vous,fin]=row.split('/')
      const ami=qui==='Tu'
      const verbe=cap(ami?tu:vous)
      const autre=cap(ami?vous:tu)
      const cible=ami?'à un ami':'au groupe'
      return task('['+verbe+'] '+fin+' !',[autre,cap(infinitif)],autre+' '+fin+' !','Adressez la consigne '+cible+'.',
        situation+' '+cap(infinitif)+' '+fin+'. Que dites-vous '+cible+' ?',qui+' • '+infinitif,
        'Pour parler '+cible+', dites « '+verbe+' » sans le pronom '+qui.toLowerCase()+'.')
    }),2),
  makeBank('voisinage','Pour interdire, placez ne avant le verbe et pas après. Devant une voyelle, ne devient n’.',
    'Rédigez une interdiction pour tous les voisins.',voisinage.map(row=>{
      const [situation,infinitif,vous,objet,objetNegatif]=row.split('/')
      const ne=/^[aeioué]/.test(vous)?'N’':'Ne '
      return task('['+ne+vous+' pas] '+(objetNegatif||objet)+' !',[cap(vous)+' ne pas','Ne pas '+vous],
        cap(vous)+' '+objet+' !','Transformez la consigne en interdiction pour les voisins.',
        situation+' '+cap(infinitif)+' '+objet+' est interdit. Que dites-vous aux voisins ?',infinitif,
        (ne==='N’'?'Devant la voyelle, écrivez n’. ':'Écrivez ne avant le verbe. ')+'Ajoutez pas après « '+vous+' ».'+
        (objetNegatif?' Après la négation, utilisez de ou d’.':''))
    }),2),
]
