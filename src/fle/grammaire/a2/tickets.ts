import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// Le nom de l’objet est suivi des deux formes attestées du même adjectif.
// Les distracteurs varient le genre ou le nombre sans fabriquer de faux mots.
const courses=lines(`
Au rayon maison, je cherche/une lampe/puissant/puissante
La vendeuse présente/f des ampoules/blanc/blanche
Tu gardes/un ticket de caisse/froissé/froissée
Il rapporte/m des sacs de courses/déchiré/déchirée
Nous testons/une caisse enregistreuse/neuf/neuve
Le responsable bloque/f des caisses automatiques/bloqué/bloquée
Le plan indique/un rayon/fermé/fermée
Nous visitons/f des boutiques/local/locale
Les parents prennent/un chariot/plein/pleine
Elle suit/f des flèches/vert/verte
Au marché, on compare/f des pommes/mûr/mûre
La cliente demande/un emballage/protecteur/protectrice
Le magasin propose/une garantie/annuel/annuelle
Je rends/m des verres/fendu/fendue
Ils préfèrent/une marque/réputé/réputée
Le commerçant plie/f des chemises/neuf/neuve
À la caisse, tu signales/un prix/incorrect/incorrecte
Ma collègue essaie/f des bottes/haut/haute
Je voudrais/un tablier/long/longue
Ma fille choisit/une robe/bleu/bleue
Vous vérifiez/f des dates/imprimé/imprimée
On ouvre/une boîte/carré/carrée
Les clients regardent/m des rideaux/léger/légère
La gérante retourne/un pull/taché/tachée
Tu compares/m des appareils/ancien/ancienne
Le rayon sport expose/une veste/léger/légère
Le vendeur déplie/m des draps/blanc/blanche
Nous pesons/une courge/lourd/lourde
Vous réservez/un vélo/plié/pliée
Il lit/f des étiquettes/abîmé/abîmée
On offre/m des échantillons/gratuit/gratuite
Je cherche/une balance/précis/précise
Tu découvres/un canapé/bas/basse
Elle commande/f des chaussures/doré/dorée
Le livreur déballe/m des cartons/plein/pleine
La vitrine montre/un vase/blanc/blanche
Vous vérifiez/une réduction/spécial/spéciale
Je remplace/f des piles/usé/usée
Nous désirons/un meuble/étroit/étroite
Le boucher prépare/f des portions/égal/égale
Le client choisit/une valise/renforcé/renforcée
Elle achète/f des pâtes/coloré/colorée
Je range/un panier/rond/ronde
La publicité annonce/m des tarifs/réduit/réduite
Tu préfères/une écharpe/violet/violette
Ils demandent/m des produits/régional/régionale
Nous repérons/une offre/limité/limitée
La boutique reprend/un pantalon/court/courte
Vous pliez/f des serviettes/sec/sèche
Devant la sortie, on trouve/un casier/ouvert/ouverte
`)
const paiements=lines(`
Mon père a trouvé/un portefeuille/noir/noire
Le terminal refuse/une carte bancaire/expiré/expirée
La banque contrôle/m des billets de banque/déchiré/déchirée
Je garde/f des pièces de monnaie/étranger/étrangère
Au guichet, on réclame/la somme/exact/exacte
Tu plies/un reçu/imprimé/imprimée
La caisse accepte/m des chèques/signé/signée
Nous choisissons/un paiement/mensuel/mensuelle
Il installe/un terminal de paiement/neuf/neuve
Vous consultez/f des factures/impayé/impayée
Ma mère utilise/une carte/prépayé/prépayée
Le commerçant rend/la monnaie/exact/exacte
Le client attend/un virement/urgent/urgente
Elle repère/m des frais/caché/cachée
Ils retirent/m des billets/étranger/étrangère
Je note/une dépense/imprévu/imprévue
Vous demandez/m des reçus/détaillé/détaillée
On annule/un achat/récent/récente
Nous saisissons/un code/secret/secrète
Le vendeur vérifie/m des montants/élevé/élevée
Je choisis/une réduction/immédiat/immédiate
Tu paies/f des taxes/local/locale
Ma voisine compare/f des assurances/annuel/annuelle
La cliente refuse/un supplément/injustifié/injustifiée
On nous propose/f des facilités de paiement/exceptionnel/exceptionnelle
Le caissier corrige/une erreur/fréquent/fréquente
Mon frère ouvre/un compte/joint/jointe
Les clients rapportent/f des cartes/périmé/périmée
J’attends/une confirmation/écrit/écrite
Le site affiche/un montant/total/totale
Vous vérifiez/m des remboursements/partiel/partielle
L’hôtel bloque/une caution/élevé/élevée
La vendeuse présente/f des formules/personnalisé/personnalisée
Tu reçois/un avis/imprimé/imprimée
Les banques proposent/m des crédits/personnel/personnelle
On m’envoie/une facture/séparé/séparée
La boutique accorde/f des remises/important/importante
Nous préparons/un versement/initial/initiale
Ma sœur préfère/une application/gratuit/gratuite
Le magasin enregistre/m des paiements/différé/différée
Elle réserve/un article/soldé/soldée
Les clients contestent/une hausse/imprévu/imprévue
La machine détecte/m des billets/usé/usée
Je règle/une mensualité/oublié/oubliée
Le conseiller explique/f des conditions/particulier/particulière
Le restaurant accepte/un bon/nominatif/nominative
La libraire enlève/m des frais/administratif/administrative
Mes parents demandent/une limite/quotidien/quotidienne
Nous avons constaté/un débit/inconnu/inconnue
Tu gardes/f des preuves de paiement/imprimé/imprimée
`)
const colis=lines(`
La poste dépose/un colis/mouillé/mouillée
Les voisins voient/m des camions/chargé/chargée
Le client signale/une signature/inconnu/inconnue
Le facteur retrouve/f des boîtes aux lettres/ouvert/ouverte
Je reçois/un rouleau de ruban adhésif/neuf/neuve
Le magasin prévoit/une livraison/partiel/partielle
Le système détecte/m des codes postaux/incomplet/incomplète
Tu achètes/m des timbres/ancien/ancienne
Nous attendons/une camionnette/blanc/blanche
La factrice apporte/f des lettres/recommandé/recommandée
Elle ouvre/une enveloppe/déchiré/déchirée
Le livreur lit/un numéro/effacé/effacée
Vous photographiez/m des paquets/écrasé/écrasée
Le chauffeur vérifie/f des étiquettes/coloré/colorée
La poste annonce/un délai/prolongé/prolongée
On refuse/f des bouteilles/cassé/cassée
Ils rendent/un carton/aplati/aplatie
Nous joignons/f des images/net/nette
J’indique/une adresse/précis/précise
Mes voisins emportent/f des caisses/lourd/lourde
Le vendeur propose/un retrait/gratuit/gratuite
La cliente signe/une feuille/vert/verte
Vous demandez/m des cartons/renforcé/renforcée
Il suit/m des envois/international/internationale
La poste prépare/une tournée/spécial/spéciale
Le client remarque/f des traces/suspect/suspecte
Tu plies/un emballage/usagé/usagée
Nous recevons/un avis/détaillé/détaillée
La douane vérifie/f des déclarations/faux/fausse
Je montre/une preuve de livraison/écrit/écrite
Les voisins gardent/m des cadeaux/emballé/emballée
Le destinataire trouve/un appareil/endommagé/endommagée
Vous scannez/une étiquette/froissé/froissée
Je cherche/f des pièces/manquant/manquante
Le bureau annonce/un horaire/réduit/réduite
Les clients choisissent/m des créneaux/matinal/matinale
Le chauffeur abandonne/une route/barré/barrée
Elle range/m des sacs/plein/pleine
À la réception, on voit/une poignée/arraché/arrachée
Tu donnes/un mot de passe/secret/secrète
Le centre trie/m des retours/urgent/urgente
Le service confirme/une date/définitif/définitive
Nous avons reçu/m des produits/surgelé/surgelée
Le voisin découvre/une trappe/bloqué/bloquée
La responsable vérifie/un bordereau/signé/signée
Le livreur décharge/f des palettes/haut/haute
On réclame/une photo/récent/récente
Le client enlève/un film/transparent/transparente
Tu renvoies/f des marchandises/abîmé/abîmée
La vendeuse prépare/une expédition/immédiat/immédiate
`)

const pluriel=(mot:string)=>/[sx]$/.test(mot)?mot:mot.endsWith('al')?mot.slice(0,-2)+'aux':mot+'s'
function accord(unit:string,consigne:string,liste:string[]) {
  return makeBank(unit,
    'Repérez le nom puis accordez l’adjectif avec lui. Une veste neuve, des vestes neuves.',
    consigne,liste.map((row,i)=>{
      const [debut,groupe,m,f]=row.split('/')
      const feminin=/^(f |une |la )/.test(groupe)
      const plusieurs=/^[fm] des /.test(groupe)
      const objet=groupe.replace(/^[fm] /,'')
      const formes=[m,f,pluriel(m),pluriel(f)]
      const index=(feminin?1:0)+(plusieurs?2:0)
      const mot=formes[index]
      // Une même forme peut être singulière et plurielle, comme « bas ».
      const options=[...new Set([formes[index^1],formes[index^2],formes[index^3]])].filter(v=>v!==mot)
      if(options.length<2) throw Error('Formes insuffisantes pour '+objet)
      const source=debut+' '+objet+'.'
      const genre=feminin?'féminin':'masculin'
      const nombre=plusieurs?'pluriel':'singulier'
      if (i%2===1) options.reverse()
      const indice=options[1]
      return task(debut+' '+objet+' ['+mot+'].',options,source,
        'Ajoutez « '+indice+' » en accordant l’adjectif.',
        source+' Adjectif à adapter · '+indice+'. Quelle phrase écrivez-vous ?',indice,
        '« '+objet+' » est '+genre+' '+nombre+'. L’adjectif devient « '+mot+' ».')
    }),2)
}

export const tickets=[
  accord('achatA2','Indiquez la qualité de l’article dans une phrase complète.',courses),
  accord('paiementA2','Précisez le paiement en accordant l’adjectif dans votre phrase.',paiements),
  accord('livraisonA2','Décrivez la livraison en ajoutant l’adjectif à la phrase.',colis),
]
