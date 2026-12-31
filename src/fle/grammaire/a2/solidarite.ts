import {makeBank} from '../model'
import {lines,task} from '../a1/support'

// À la permanence, le contexte indique la personne qui a fait la démarche.
// Il reste lisible dans les formes sans choix pour lever les ambiguïtés avec
// je, tu, nous, vous et le vous de politesse.
const habits=lines(`
Je suis la responsable du vestiaire./jf/le lavage des pulls en laine
Tu aides à la collecte, Sami./tm/les tailles des pantalons
La veste a une fermeture cassée./La couturière/f/la réparation des vestes
Le local ouvre le samedi matin./Les joueurs du club/mp/les horaires de dépôt
Les grands sacs sont prêts./Le père/m/la quantité de vêtements admise
Nous sommes trois étudiantes à la permanence./nf/le tri des manteaux
La boîte pour les accessoires est pleine./Les deux vendeuses/fp/le rangement des écharpes
Vous tenez le stand, messieurs./vp/le prix des gants
Tu as reçu un manteau sans étiquette, Elsa./tf/la matière du manteau
Je suis apprenti au dépôt./jm/le classement par couleur
Un pantalon a perdu un bouton./Mon frère/m/le matériel de couture
Le centre prépare une collecte d’été./La directrice/f/les besoins en shorts
Nous sommes trois pères de famille./np/le lieu de la distribution
Les chaussures sont encore humides./Les deux agents du tri/mp/le séchage des bottes
Les casquettes ont toutes la même forme./Les conseillères/fp/les couleurs demandées
Vous rejoignez la permanence, madame./vf/le registre des dons
Tu viens en camionnette, Hugo./tm/l’accès à la porte de livraison
Je suis le nouveau gardien du centre./jm/la clé de la réserve
Il manque des cintres pour les jupes./Une voisine/f/le prêt de portants
Vous avez apporté des bonnets, mesdames./vfp/les tailles pour enfants
Les habits propres sont encore dans les cartons./Le concierge/m/l’ouverture du vestiaire
Nous sommes deux sœurs dans la même équipe./nf/la répartition des vêtements de bébé
Tu reconnais cette marque, Mila./tf/la signification du symbole sur l’étiquette
Le blouson a une tache de peinture./Les employés/mp/les produits de nettoyage
Vous donnez un lot, monsieur./vm/la remise d’un reçu
Je suis la bénévole de garde le dimanche./jf/le numéro de la permanence
Les pulls ont des trous aux manches./Les apprenties/fp/l’atelier de raccommodage
Tu portes un tee-shirt du club, Félix./tm/les dons de tenues de sport
Le temps est très froid dans le quartier./La présidente/f/les stocks de bonnets chauds
Nous sommes une équipe de quatre garçons./np/le transport des sacs au centre
Vous préparez un envoi, mesdames./vfp/la destination des affaires
Un foulard en soie est fragile./Le responsable/m/le nettoyage à la main
Je travaille comme comptable ici./jf/les recettes obtenues avec les jupes
La collecte se termine bientôt./Les écoliers du quartier/mp/la date de la prochaine collecte
Tu viens aider après les cours, Zoé./tf/la durée de la permanence du soir
Les gants sont tous mélangés./Les voisines/fp/les paires manquantes
Vous avez des bottes neuves, monsieur./vm/le dépôt des chaussures de travail
Le rayon des pantalons est vide./Le vendeur/m/les prochaines livraisons
Les donateurs demandent une confirmation./La secrétaire/f/les réponses à envoyer
Nous sommes deux amis du club./np/le prêt de caisses solides
Je suis le chauffeur de la tournée./jm/l’itinéraire de ramassage
Vous venez de deux villages, messieurs./vp/le point de rencontre
Le bac des petits accessoires est cassé./Les livreurs/mp/le remplacement du bac
Tu as trouvé un téléphone dans la poche, Nadia./tf/la procédure des objets trouvés
Nous sommes quatre mères de famille./nf/la distribution des habits scolaires
Le vestiaire change de quartier./Les habitantes/fp/la nouvelle adresse de la collecte
Vous souhaitez faire un don, madame./vf/les vêtements acceptés en hiver
Tu organises une tournée, Marc./tm/la fermeture de la rue du dépôt
La boutique veut afficher ses horaires./Le gérant/m/les jours fériés du mois
Le tri est presque terminé./La cheffe de groupe/f/le recyclage des vêtements usés
`)
const objets=lines(`
Le vélo a un pneu crevé./Le mécanicien/m/le don des vélos à réparer
Vous proposez une poussette, madame./vf/les règles de sécurité
Le jouet ne fonctionne plus./Les animateurs/mp/le remplacement des piles
Tu donnes une peluche, Lila./tf/la température de lavage
Nous sommes deux voisins de la résidence./np/le transport de la vaisselle
La trottinette a un frein abîmé./La bénévole/f/le coût de la réparation
Vous donnez deux sacs à dos, messieurs./vp/la taille des sacs recherchés
Je suis la nouvelle responsable des dons./jf/les demandes des familles
Deux couvertures de bébé sont prêtes./Les donatrices/fp/l’emballage des couvertures
Tu proposes une montre, Karim./tm/les bijoux et les montres acceptés
Le carton de livres est très lourd./Le livreur/m/le poids maximum par carton
Les enfants ont préparé un colis./La mère de Léa/f/les jouets adaptés aux petits
Vous organisez un atelier, mesdames./vfp/le matériel de bricolage disponible
Nous sommes trois cousines du village./nf/le don de poupées anciennes
Je suis le cuisinier du foyer./jm/les casseroles en bon état
Un jardin partagé vient d’ouvrir./Les jardiniers/mp/la collecte de pelles
Tu apportes une grande couverture, Inès./tf/la taille des lits de bébé
Le bébé a grandi./Une famille/f/les besoins de la crèche
Le club propose deux vélos./Le président/m/les casques de protection
Vous voulez donner des livres, monsieur./vm/les langues demandées
La vaisselle est dans plusieurs cartons./Les employées/fp/les étiquettes à coller
Je suis le père des jumeaux./jm/le prêt de jeux de société
Nous sommes les deux frères du voisin./np/les jours de livraison
Le vélo est trop grand pour le coffre./La conductrice/f/le prêt d’une remorque
Tu as retrouvé une vieille console, Léon./tm/les appareils électroniques admis
Vous proposez un don de matériel, madame./vf/la valeur des objets
Un atelier accueille des débutants./Les organisateurs/mp/le nombre de places libres
Je suis la voisine du gardien./jf/la collecte à domicile
Tu as plusieurs histoires à offrir, Jeanne./tf/l’âge des jeunes lecteurs
Il reste des fournitures scolaires./Le directeur/m/le partage des sacs à dos
Nous sommes trois bénévoles, toutes étudiantes./nf/les formulaires à remplir
Les peluches prennent toute la place./Les monitrices/fp/le tri des jouets par matière
Vous avez un petit chariot, messieurs./vp/le chemin sans escalier
La poussette est un modèle ancien./Une éducatrice/f/la présence de la notice
Le magasin offre du matériel de cuisine./Le gérant/m/l’adresse du restaurant solidaire
Tu donnes un grand jeu de construction, Amir./tm/les pièces à vérifier
Je suis la trésorière de l’association./jf/le reçu pour un don en argent
Un foyer attend de nouveaux arrivants./Les responsables du foyer/mp/le nombre de familles à aider
Vous pouvez venir le soir, mesdames./vfp/les horaires du local
Le marché solidaire change de date./La secrétaire/f/le nouveau délai de dépôt
Nous sommes deux apprentis du magasin./np/l’espace réservé aux outils
Les livres sont dans une cave humide./Les libraires du quartier/mp/l’état des pages
Tu veux aider des voisins, Rose./tf/les objets utiles pour leur cuisine
Il manque une roue à la poussette./Un bénévole/m/les pièces de rechange
Vous avez une collection de timbres, monsieur./vm/les ventes au profit du club
Une nouvelle équipe arrive lundi./Les formatrices/fp/les consignes à transmettre
Je suis le responsable du stock./jm/le nombre de cartons encore disponibles
Le local est presque plein./La gardienne/f/la prochaine ouverture du dépôt
Nous sommes les deux voisines du palier./nf/la distribution du samedi
Tu as un vélo d’enfant, Nicolas./tm/le don des petites roues
`)

const personnes:Record<string,string[]>={
  jf:['Je','me renseigne','me suis renseignée','me suis renseigné','fém. sing.'],
  jm:['Je','me renseigne','me suis renseigné','me suis renseignée','masc. sing.'],
  tf:['Tu','te renseignes','t’es renseignée','t’es renseigné','fém. sing.'],
  tm:['Tu','te renseignes','t’es renseigné','t’es renseignée','masc. sing.'],
  f:['','se renseigne','s’est renseignée','s’est renseigné','fém. sing.'],
  m:['','se renseigne','s’est renseigné','s’est renseignée','masc. sing.'],
  nf:['Nous','nous renseignons','nous sommes renseignées','nous sommes renseignés','fém. plur.'],
  np:['Nous','nous renseignons','nous sommes renseignés','nous sommes renseignées','masc. plur.'],
  vfp:['Vous','vous renseignez','vous êtes renseignées','vous êtes renseignés','fém. plur.'],
  vp:['Vous','vous renseignez','vous êtes renseignés','vous êtes renseignées','masc. plur.'],
  vf:['Vous','vous renseignez','vous êtes renseignée','vous êtes renseignées','fém. sing.'],
  vm:['Vous','vous renseignez','vous êtes renseigné','vous êtes renseignés','masc. sing.'],
  fp:['','se renseignent','se sont renseignées','se sont renseignée','fém. plur.'],
  mp:['','se renseignent','se sont renseignés','se sont renseigné','masc. plur.'],
}
function permanence(unit:string,rows:string[]){
  const don=unit==='a2-l10'
  return makeBank(unit,'Au passé composé de se renseigner, le pronom précède être. Le participe passé s’accorde avec la personne ou le groupe désigné.',
    don?'Posez la question avec se renseigner au passé composé.':'Indiquez la démarche avec se renseigner au passé composé.',
    rows.map(row=>{
      const [contexte,...champs]=row.split('/')
      const [code,sujet]=champs.length===2?[champs[0],'']:[champs[1],champs[0]]
      const [pronom,present,action,errone,accord]=personnes[code]
      const qui=pronom || sujet
      const theme=champs.at(-1)!
      const amorce=don?'Est-ce '+(/^[aeiou]/i.test(qui)?'qu’':'que ')+qui[0].toLowerCase()+qui.slice(1):qui
      const fin=' sur '+theme+(don?' ?':'.')
      const change=don?'Gardez la question et mettez se renseigner au passé composé.':'Mettez se renseigner au passé composé.'
      const sujetEtVerbe=amorce+' '+present+fin
      return task(contexte+' '+amorce+' ['+action+']'+fin,[errone,present],contexte+' '+sujetEtVerbe,change,
        contexte+' '+qui+' • '+theme+'. '+(don?'Quelle question posez-vous ?':'Quelle démarche a été faite ?'),
        undefined,'« '+qui+' » ('+accord+') → « '+action+' ».')
    }),2)
}
export const solidarite=[permanence('collecteA2',habits),permanence('a2-l10',objets)]
