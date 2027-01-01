import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// Les clients reformulent la consigne de la caisse avec devoir.
// Les affiches généralisent une demande personnelle avec il faut.
const caisse=lines(`
Je/présenter la nouvelle ordonnance
Tu/garder le ticket de caisse
La cliente/signer la facture de mars
Nous/montrer la carte d’assurance
Vous/reprendre la carte bancaire
Les clients/faire la queue à la caisse
Mon frère/poser la pièce sur le comptoir
Nous/demander un reçu pour la livraison
Les parents/apporter les documents du bébé
Je/compter la monnaie avant de sortir
Tu/choisir le paiement en espèces
Vous/glisser le billet dans la machine
La voisine/remplir le chèque au guichet
Mes amis/garder le chéquier dans le sac
Nous/vérifier la taxe sur le ticket
Je/indiquer le nom du médecin
Les familles/attendre le numéro à l’écran
Tu/rapporter la boîte vide
On/confirmer l’adresse pour la facture
Vous/ranger le reçu avec les autres papiers
Nous/chercher la carte dans le portefeuille
Elle/écrire la date sur le formulaire
Je/payer la différence par carte
Les patients/lire le montant avant de signer
Tu/donner le prénom de la personne malade
Vous/demander une copie de l’ordonnance
Nous/conserver la preuve du paiement
Le père/vérifier le nom sur la carte
Les collègues/réunir les tickets dans une enveloppe
Je/récupérer la commande au comptoir
Ma sœur/régler la facture avant vendredi
Tu/préparer deux pièces de cinq francs
Nous/choisir entre la carte et les espèces
Les visiteurs/prendre un ticket à l’entrée
Vous/regarder le prix sur l’étiquette
Je/présenter le bon de la pharmacie
Le client/déposer les pièces dans la coupelle
Tu/faire corriger une erreur sur le reçu
Nous/donner le nouveau numéro de téléphone
Les enfants/attendre un adulte avant de payer
Vous/montrer la confirmation sur le téléphone
Je/chercher le courrier de l’assurance
Tu/revenir à midi avec le ticket
Les étudiants/demander une facture séparée
La mère/indiquer la date de naissance
Vous/donner le numéro de la commande
Nous/garder les petites pièces pour le parking
Le voisin/prévenir la caisse du changement d’adresse
Je/mettre la carte dans le lecteur
Les clients/vérifier la somme rendue`)

const devoir=['dois','doit','devons','devez','doivent']
function forme(sujet:string){
  return sujet==='Je'||sujet==='Tu'?'dois':sujet==='Nous'?'devons':sujet==='Vous'?'devez':
    /^(Les |Mes |Elles|Ils)/.test(sujet)?'doivent':'doit'
}
export const paiement=makeBank('a1-l14',
  'Il faut pour une consigne générale. Avec une personne, accordez devoir. Le verbe suivant reste à l’infinitif.',
  'Transformez le message en gardant la même action.',
  caisse.map((row,i)=>{
    const [sujet,action]=row.split('/')
    const formeSujet=forme(sujet)
    const affiche=i%2===1
    const groupe=affiche?'Il faut':formeSujet
    const sujetActif=sujet+' '+formeSujet+' '+action+'.'
    const general='Il faut '+action+'.'
    const source=affiche?sujetActif:general
    const demande=affiche?'Donnez la consigne à tous les clients avec falloir.':'Utilisez devoir avec « '+sujet+' ».'
    const erreurs=affiche?['Il faut de','Il faut à']:devoir.filter(v=>v!==formeSujet)
    const faux=affiche?erreurs:[erreurs[i%4],erreurs[(i+1)%4]]
    const cible=affiche?'Affiche · falloir':'Client · devoir'
    return task((affiche?'':sujet+' ')+'['+groupe+'] '+action+'.',faux,source,demande,
      '« '+source+' » '+demande+' Que dites-vous à la caisse ?',cible,
      (affiche?'« Il faut » reste fixe.':'Avec « '+sujet+' », dites « '+formeSujet+' ».')+
      ' Gardez « '+action.split(' ')[0]+' » à l’infinitif.')
  }),2)

const produits=lines(`
le comprimé/m/comprimé/est dans le petit sachet
le sirop/m/sirop/coûte huit francs
la pommade/f/pommade/est sur votre ordonnance
la gélule/q/gélules/sont dans le pilulier bleu
le pilulier/m/pilulier/ferme avec un bouton
la boîte de médicaments/f/boîte de médicaments/porte le nom de Lina
le médicament/p/médicaments/le client attend-il ce matin
l’antibiotique/m/antibiotique/est écrit sur cette ligne
la vitamine/q/vitamines/sont sur la deuxième étagère
le spray/m/spray/existe en petit format
la pastille/f/pastille/a un goût de miel
les gouttes/q/gouttes/manquent dans la commande
la dose/f/dose/le médecin indique-t-il
le flacon/p/flacons/sont encore pleins
le sachet/m/sachet/faut-il rapporter à la pharmacie
le comprimé/p/comprimés/sont dans cette boîte ronde
le sirop/p/sirops/ont un bouchon blanc
la pommade/q/pommades/cherchez-vous pour votre père
la gélule/f/gélule/reste dans la boîte du lundi
le pilulier/p/piluliers/sont en vente à la caisse
la boîte de médicaments/q/boîtes de médicaments/faut-il mettre de côté
le médicament/m/médicament/manque sur le ticket
l’antibiotique/p/antibiotiques/figurent dans ce dossier
la vitamine/f/vitamine/est dans cette boisson
le spray/p/sprays/sont à gauche du comptoir
la pastille/q/pastilles/préférez-vous pour le goût
les gouttes/q/gouttes/sont dans le flacon transparent
la dose/q/doses/sont déjà notées dans le carnet
le flacon/m/flacon/porte une date en rouge
le sachet/p/sachets/allez-vous chercher demain
le comprimé/m/comprimé/a une ligne au milieu
le sirop/m/sirop/avez-vous commandé hier
la pommade/f/pommade/est en rupture de stock
la gélule/q/gélules/ont deux couleurs
le pilulier/m/pilulier/voulez-vous offrir à votre mère
la boîte de médicaments/f/boîte de médicaments/est presque vide
le médicament/p/médicaments/devez-vous encore payer
l’antibiotique/m/antibiotique/est disponible cet après-midi
la vitamine/q/vitamines/coûtent moins de dix francs
le spray/m/spray/avez-vous dans votre sac
la pastille/f/pastille/est emballée dans du papier vert
les gouttes/q/gouttes/la cliente demande-t-elle au téléphone
la dose/f/dose/faut-il confirmer au cabinet
le flacon/p/flacons/rapportez-vous au comptoir
le sachet/p/sachets/sont dans la trousse de voyage
le comprimé/p/comprimés/ont une forme carrée
le sirop/p/sirops/la pharmacie de garde propose-t-elle
la pommade/q/pommades/sont dans les tubes à droite
le médicament/m/médicament/cherchez-vous sur la liste
le flacon/m/flacon/a une étiquette en allemand`)

const accords=['Quel','Quelle','Quels','Quelles']
const ordonnances=makeBank('medicaments',
  'Quel avec le, quelle avec la. Au pluriel, quels pour les noms masculins et quelles pour les noms féminins.',
  'Écrivez la question complète au comptoir.',
  produits.map((row,i)=>{
    const [carte,genre,nom,fin]=row.split('/')
    const nombre='mfpq'.indexOf(genre)
    const autre=accords.filter((_,j)=>j!==nombre)
    const source=nom+' • '+fin
    return task('['+accords[nombre]+'] '+nom+' '+fin+' ?',[autre[i%3],autre[(i+1)%3]],source,
      'Posez la question avec la bonne forme de quel.',
      'Au comptoir · '+source+'. Comment poser la question ?',carte,
      '« '+nom+' » est '+(nombre%2?'féminin':'masculin')+(nombre<2?' singulier.':' pluriel.'))
  }),2)

// Deux nombres distincts évitent qu’une même quantité désigne à la fois
// ce qui reste dans la trousse et ce qu’il faut encore y ajouter.
const stock=lines(`
le pansement/4/1/3/pansements pour le voyage
la trousse de secours/1/1/1/trousse de secours dans la voiture
le savon/5/3/3/savons dans la réserve
la crème solaire/3/2/1/tube de crème solaire pour le camp
le masque/6/2/4/masques dans la boîte bleue
la crème hydratante/2/2/2/pots de crème hydratante pour la nuit
les mouchoirs/5/1/1/paquet de mouchoirs dans mon sac
le papier toilette/4/3/1/rouleau de papier toilette dans le placard
la brosse/2/0/2/brosses pour les enfants
la bouillotte/1/1/1/bouillotte au pied du lit
le thermomètre/3/2/2/thermomètres pour les classes
la trousse de toilette/5/4/4/trousses bleues à distribuer aux invités
les ciseaux de coiffure/1/0/1/paire de ciseaux de coiffure
la douchette/3/1/1/douchette en état de marche
le pansement/6/4/4/pansements ronds pour les doigts
le savon/3/0/3/savons pour les lavabos
le masque/5/4/1/masque de rechange à l’accueil
la trousse de secours/4/3/3/trousses de secours au dépôt
la crème solaire/4/3/3/flacons orange près des serviettes
la crème hydratante/1/0/1/pot de crème hydratante pour le visage
les mouchoirs/6/2/4/boîtes de mouchoirs en classe
la trousse de toilette/3/1/2/trousses pour les chambres du chalet
le thermomètre/2/0/2/thermomètres à la pharmacie
la brosse/4/3/3/brosses à cheveux sur la tablette
le papier toilette/6/2/2/rouleaux de papier toilette aux vestiaires
la bouillotte/3/2/1/bouillotte pour la chambre du fond
les ciseaux de coiffure/2/2/2/paires de ciseaux au salon
le pansement/3/0/3/pansements pour la randonnée
la douchette/4/4/4/douchettes dans les salles de bains
le masque/5/2/3/masques pour les visiteurs
le savon/4/1/1/savon liquide près du miroir
la trousse de secours/3/2/1/trousse de secours pour la sortie scolaire
la crème solaire/5/3/2/tubes de crème solaire pour les moniteurs
la brosse/2/2/2/brosses à dents neuves
la crème hydratante/3/1/1/tube de crème pour les mains
le thermomètre/4/3/1/thermomètre dans le sac de sport
la trousse de toilette/6/4/2/trousses de toilette au foyer
les mouchoirs/4/4/4/paquets de mouchoirs en papier
la bouillotte/3/1/1/bouillotte rouge dans le carton
le papier toilette/5/3/2/rouleaux de papier pour les toilettes
la brosse/3/2/1/brosse de voyage dans mon sac
le masque/6/5/5/masques sur le chariot
le pansement/5/2/2/pansements pour le talon
le savon/4/3/1/savon pour la douche
le thermomètre/5/1/1/thermomètre dans le tiroir
la trousse de secours/3/0/3/kits de secours au stade
la trousse de toilette/2/2/2/trousses de toilette dans le colis
la crème solaire/3/0/3/flacons de protection pour le soleil
les mouchoirs/4/1/3/paquets pour la salle d’attente
les ciseaux de coiffure/1/1/1/paire de ciseaux dans la poche`)

const trousse=makeBank('soins',
  'Il y a pour le contenu de la trousse. Il manque pour ce qu’il reste à ajouter.',
  'Comparez la liste et le contenu. Écrivez la phrase qui correspond à la quantité indiquée.',
  stock.map(row=>{
    const [mot,liste,vu,qte,produit]=row.split('/')
    const present=vu===qte
    const feminin=/^(trousse|brosse|bouillotte|douchette|paire) /.test(produit)
    const nombre=['',feminin?'une':'un','deux','trois','quatre','cinq'][Number(qte)]
    const quantite=nombre+' '+produit
    const remarque='Liste · '+liste+' • Disponible · '+vu
    const indication=mot+' • '+remarque
    return task((present?'[Il y a] ':'[Il manque] ')+quantite+'.',
      [present?'Il manque':'Il y a',present?'Il y ont':'Il manquent'],
      indication+' → '+quantite,'Indiquez ce qui est disponible ou ce qui manque.',
      indication+'. Comment parler de « '+quantite+' » ?',indication,
      present?'On trouve '+vu+' sur place. Annoncez la quantité disponible.':
        'Pour arriver à '+liste+', il faut ajouter '+qte+'.')
  }),2)

export const pharmacie=[paiement,ordonnances,trousse]
