import { lines, series, task, vowel } from '../a1/support'

// Le complément précise l'usage ou la raison du choix, indépendamment
// de la couleur et de la taille travaillées dans l’exercice.
const offers = lines(`
un four/pour le studio|une lampe/pour lire au lit|un frigo/avec un bac à légumes|une table/avec une rallonge|une montre/à offrir
une armoire/avec un miroir|un sac/pour le sport|un tapis/pour isoler le sol|une radio/à emporter en voyage|un vélo/avec une selle réglable
une veste/pour le ski|une valise/à roulettes|un canapé/pour dormir au salon|une étagère/pour les plantes|un lit/avec des tiroirs
un congélateur/pour le garage|une chaise/pour le bureau|un casque/pour la moto|une bouilloire/pour chauffer l’eau|un bureau/pour la chambre
une boîte/pour les outils|un barbecue/pour la terrasse|un écran/avec une prise vidéo|une mallette/pour les outils de couture|une tente/pour le camping
un ballon/pour jouer dehors|une brosse/pour les cheveux|un chariot/à quatre roues|une balance/pour peser la farine|un piano/pour les répétitions
un rideau/pour cacher le couloir|une poussette/facile à plier|un panier/pour le chat|une robe/à porter au mariage|un classeur/avec des anneaux
une voiture/avec peu de kilomètres|un téléphone/avec deux cartes|une cafetière/pour la pause|un vase/pour les roses|une gourde/pour la montagne
un tabouret/pour le comptoir|une chemise/pour le travail|une bâche/pour couvrir le bois|un cadenas/pour le casier|une nappe/pour le repas
un jouet/pour le bébé|une trousse/pour les crayons|un meuble/pour les chaussures|une console/pour les enfants|un manteau/pour l’hiver
`)
const qualities = lines(`
Je cherche/une veste/imperméable|Tu réserves/des bottes/noires|Le client essaie/un pantalon/court|Nous commandons/des rideaux/propres|Vous pesez/une valise/vide
On emballe/des assiettes/fragiles|Elle prend/un pull/chaud|Il préfère/des chaussettes/hautes|Nous testons/une enceinte/portable|La vendeuse montre/des ordinateurs/neufs
Je compare/des montres/rondes|Les clients touchent/un tissu/léger|Tu rapportes/une tasse/fendue|Elle ajuste/des lunettes/solides|Vous choisissez/un paquet/léger
On échange/des chemises/rayées|Il ouvre/une boîte/verte|Nous achetons/des fruits/mûrs|Ma mère paie/une jupe/longue|Le vendeur range/des gants/blancs
Tu réclames/des étiquettes/lisibles|Je voudrais/un sac/étanche|On garde/des draps/blancs|Nous examinons/une chaise/pliable|Elle nettoie/des vitrines/sales
Vous louez/un vélo/électrique|Le magasin offre/des échantillons/gratuits|On livre/une table/basse|Elle vend/des fleurs/séchées|Il répare/un appareil/usagé
Nous remplaçons/des piles/plates|Je retire/un article/réservé|Vous apportez/une photo/récente|Les voisins emportent/des caisses/lourdes|On découpe/un papier/brillant
Elle trouve/des chaussures/confortables|Nous demandons/une remise/spéciale|Tu rends/un livre/abîmé|Le rayon propose/des produits/locaux|Je prends/une salade/prête
On expose/des bijoux/anciens|Vous pliez/une couverture/épaisse|La cliente choisit/des boucles/dorées|Ils retournent/un colis/ouvert|Nous déballons/des cadres/carrés
Je cherche/des serviettes/bleues|Elle désire/un modèle/discret|Le commerçant pèse/des pommes/mûres|Nous préférons/une place/assise|Tu compares/des prix/réduits
`)
const payment = lines(`
Je règle/une facture/urgente|Tu gardes/des pièces/suisses|On refuse/un billet/déchiré|Elle vérifie/des frais/cachés|Nous utilisons/une carte/prépayée
Vous demandez/un reçu/imprimé|Le client préfère/des paiements/mensuels|Je confirme/une commande/payée|Ils changent/des devises/étrangères|La banque propose/un crédit/limité
On accepte/des cartes/bancaires|Nous signalons/une erreur/importante|Il choisit/un paiement/mobile|Tu notes/des dépenses/prévues|Je réclame/une copie/gratuite
Vous annoncez/des tarifs/spéciaux|Elles évitent/des achats/inutiles|La vendeuse rend/une somme/exacte|Nous calculons/un montant/total|Il compare/des offres/valables
Je saisis/un code/secret|On contrôle/des factures/anciennes|Tu reçois/une alerte/automatique|La caisse imprime/des tickets/détaillés|Elle active/une fonction/pratique
Nous payons/des mensualités/fixes|Le magasin rembourse/un achat/annulé|Je prépare/une enveloppe/fermée|Vous découvrez/des taxes/locales|Il attend/un virement/rapide
La cliente présente/des bons/valables|Tu demandes/une facture/séparée|On ouvre/un compte/commun|Nous recevons/des preuves/écrites|Elle compte/des billets/neufs
Je bloque/une carte/perdue|Le conseiller explique/des conditions/précises|On dépose/un billet/abîmé|Vous supprimez/des données/privées|Tu fais/un versement/unique
Le vendeur annonce/une réduction/exceptionnelle|Nous partageons/des frais/supplémentaires|Je préfère/une solution/simple|Elles vérifient/des montants/élevés|Il installe/une application/gratuite
Tu refuses/des options/payantes|On cherche/un distributeur/proche|Je conserve/des reçus/numériques|La banque envoie/une lettre/explicative|Nous fixons/des limites/quotidiennes
`)
const parcels = lines(`
On reçoit/un carton/mouillé|La poste livre/des paquets/légers|Je retrouve/une enveloppe/ouverte|Vous photographiez/des boîtes/abîmées|Le voisin apporte/un colis/lourd
Nous signons/une feuille/verte|Tu lis/des consignes/importantes|La factrice scanne/un code/carré|Elle colle/des étiquettes/blanches|On garde/une preuve/écrite
Il cherche/des lettres/perdues|Je vérifie/un numéro/incomplet|Nous refusons/une livraison/tardive|Vous déposez/des cartons/vides|La cliente ouvre/un paquet/urgent
On rend/des bouteilles/cassées|Tu retires/une commande/spéciale|Le livreur porte/des sacs/pleins|Je remarque/une adresse/fausse|Nous recyclons/des emballages/usagés
Elle emballe/un vase/fragile|Vous joignez/des images/nettes|Le client demande/une boîte/solide|Tu trouves/des traces/suspectes|Il présente/un avis/électronique
Nous pesons/une caisse/fermée|La voisine range/des cadeaux/emballés|Je reçois/un message/automatique|On rapporte/des marchandises/défectueuses|Vous ouvrez/une trappe/bloquée
Tu prépares/des retours/gratuits|Elle suit/un envoi/rapide|Le facteur laisse/une carte/jaune|Nous protégeons/des verres/fins|On attend/un livre/rare
Ils chargent/des palettes/hautes|Je remplis/une déclaration/complète|Le magasin échange/un produit/cassé|Vous ramassez/des feuilles/froissées|Il transmet/une photo/récente
On note/des pièces/manquantes|Tu demandes/un délai/supplémentaire|La réceptionniste appelle/une cliente/absente|Nous découpons/des bandes/adhésives|Elle retire/un film/transparent
Je répare/une poignée/arrachée|Ils reçoivent/des appareils/neufs|Le chauffeur choisit/un casier/libre|On confirme/une date/précise|Vous vérifiez/des articles/commandés
`)
const service = lines(`
un écran/fissuré|une poignée/cassée|un clavier/bloqué|un appareil/en panne|une courroie/usée
un câble/coupé|une batterie/gonflée|un adaptateur/perdu|un chargeur/brûlé|une fermeture/coincée
un aspirateur/bruyant|une télécommande/défectueuse|un moteur/grillé|un interrupteur/dangereux|une housse/déchirée
un four/qui dépasse du meuble|une porte/tordue|un emballage/abîmé|un filtre/sale|une roue/voilée
un oreiller/qui fait mal au cou|une lampe/rayée|un pied/instable|un outil/rouillé|une étagère/fendue
un réservoir/percé|une vitre/brisée|un écouteur/muet|un bouton/manquant|une vis/qui ne tient pas
un évier/fêlé|une chaise/fragile|un cadenas/qui ne ferme plus|un ordinateur/qui ne démarre plus|une carte/illisible
un tiroir/déformé|une prise/arrachée|un anneau/ouvert|un pneu/crevé|une montre/qui retarde
un article/livré par erreur|une facture/incomplète|un bouchon/qui laisse passer l’eau|un éclairage/faible|une ceinture/trop serrée
un robinet/qui fuit|une table/bancale|un escabeau/avec une marche cassée|un vélo/sans freins|une pompe/bouchée
`)
function offer(row: string, i: number) {
  const [object, why] = row.split('/')
  const f = object.startsWith('une ')
  const name = object.split(' ')[1]
  const size = i % 3 === 0 ? 'grand' : 'petit',
    colour = ['bleu', 'vert', 'gris', 'noir'][i % 4]
  const phrase = (e: string) => size + e + ' ' + name + ' ' + colour + e
  const lead = [
    'Je préfère',
    'Elle choisit',
    'Nous cherchons',
    'Vous choisissez',
    'Tu regardes',
    'On commande',
  ][i % 6]
  const source = lead + ' ' + object + ' ' + why + '.'
  return task(
    lead + ' ' + (f ? 'une' : 'un') + ' [' + phrase(f ? 'e' : '') + '] ' + why + '.',
    [phrase(f ? '' : 'e'), size + 's ' + name + ' ' + colour + 's'],
    source,
    'Ajoutez « ' + size + ' » et « ' + colour + ' ».',
    source + ' Taille • ' + size + '. Couleur • ' + colour + '. Quel est ton choix ?',
    name + ' • ' + size + ' • ' + colour,
    '« ' +
      name +
      ' » est ' +
      (f ? 'féminin' : 'masculin') +
      '. Placez la taille avant le nom et la couleur après.',
  )
}
function agreement(unit: string, items: string[]) {
  return series(
    unit,
    'Regardez le nom. Accordez le mot qui le décrit. Un sac noir. Des vestes noires.',
    'Décrivez votre choix. Accordez le dernier mot.',
    items,
    (row) => {
      const [who, name, word] = row.split('/')
      const plural = name.startsWith('des ')
      const other = plural ? word.replace(/aux$/, 'al').replace(/s$/, '') : word + 's'
      const base = plural ? other : word
      const wrong = base.endsWith('e') ? base + 'es' : base + 'e'
      const source = who + ' ' + name + '.'
      return task(
        who + ' ' + name + ' [' + word + '].',
        [other, wrong],
        source,
        'Ajoutez « ' + other + ' ». Vérifiez l’accord avec le nom.',
        source + ' Mot à adapter • ' + other + '. Comment préciser ?',
        other,
        '« ' + name + ' » est au ' + (plural ? 'pluriel' : 'singulier') + '. Écrivez « ' + word + ' ».',
      )
    },
  )
}
function replace(row: string) {
  const [object, problem] = row.split('/')
  const [article, name] = object.split(' ')
  const word = article === 'une' ? 'nouvelle' : vowel(name) ? 'nouvel' : 'nouveau'
  const source = 'Je rapporte ' + object + ' ' + problem + '.'
  return task(
    source + ' Je demande ' + article + ' [' + word + '] ' + name + '.',
    ['nouveau', 'nouvel', 'nouvelle'].filter((w) => w !== word),
    source,
    'Demandez le même objet avec « nouveau ».',
    source + ' Que demandes-tu en échange ?',
    undefined,
    word === 'nouvelle'
      ? 'Le nom est féminin. Utilisez nouvelle.'
      : word === 'nouvel'
        ? 'Le nom masculin commence par une voyelle. Utilisez nouvel.'
        : 'Le nom masculin commence par une consonne. Utilisez nouveau.',
  )
}
export const shopping = [
  series(
    'a2-l01',
    'La taille vient avant le nom. La couleur vient après. Une petite table verte.',
    'Décrivez l’objet avec sa taille et sa couleur.',
    offers,
    offer,
  ),
  agreement('achatA2', qualities),
  agreement('paiementA2', payment),
  agreement('livraisonA2', parcels),
  series(
    'savA2',
    'Un nouveau sac. Un nouvel écran. Une nouvelle lampe.',
    'Utilisez nouveau, nouvel ou nouvelle.',
    service,
    replace,
  ),
]
