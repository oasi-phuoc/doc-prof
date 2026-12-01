import type { LogistiqueUnit } from '../approved-banks'
import { formatsBanqueHistorique } from './ancienne-banque-formats'

const { classement, multiple, qcm, question } = formatsBanqueHistorique('v086')
const cfc = ['CFC'] as const

type Formulation = [number, string, string, string, string]
const commerce: Formulation[] = [
  [751,'208','Définissez le retrait d’une commande chez le fournisseur.', 'Que fait le client qui choisit « enlèvement chez le fournisseur » ?', 'Il vient retirer sa commande sur le site du fournisseur et organise son transport.'],
  [752,'205','Que signifie inciter un client à acheter dans une action commerciale ?', 'Un magasin veut encourager un achat. Qu’est-ce que cela veut dire ?', 'Présenter une offre ou un avantage pour rendre l’achat plus attractif, par exemple faire découvrir le produit. Le client garde la décision.'],
  [753,'204','Que désigne une clientèle restreinte dans le contexte d’un marché ?', 'Une entreprise parle d’un « nombre restreint de clients ». A-t-elle beaucoup ou peu de clients ?', 'Un nombre limité de clients dans le périmètre étudié.'],
  [756,'105','Citez trois références d’épicerie sèche d’origine tropicale que l’on rencontre couramment dans les assortiments d’importation.',
    'Donnez trois exemples d’aliments importés que l’on peut ranger au sec. Pensez aux boissons et au chocolat.',
    'Par exemple café, thé et cacao.'],
  [758,'104','Définissez l’allotissement par destination et indiquez où intervient le marquage.',
    'Le fournisseur sépare les articles de chaque magasin. Que doit-il faire pour garder les bons lots jusqu’à la livraison ?',
    'Assembler les quantités par destination et identifier chaque lot ou unité de manutention pour qu’il suive le bon circuit.'],
  [759,'204','Que recouvre l’assortiment commercial d’un point de vente ?', 'Comment nomme-t-on l’ensemble des produits qu’un commerce propose à ses clients ?', 'L’assortiment. Il s’agit de l’ensemble des références proposées.'],
  [762,'204','Nommez deux grands groupes de la distribution alimentaire suisse.', 'Donnez deux exemples de grandes chaînes de magasins d’alimentation en Suisse.', 'Par exemple Migros et Coop.'],
  [763,'105','Que désigne une gamme appelée « Do-it » dans un commerce spécialisé ?', 'Un magasin a un rayon qui s’appelle « Do-it ». Que pouvez-vous y trouver ?', 'Des articles de bricolage, par exemple des outils ou du matériel de petite réparation.'],
  [765,'104','Définissez le cross-docking et indiquez ce qui arrive aux unités dès leur réception.',
    'Une plateforme reçoit des unités qui repartent presque tout de suite. Comment appelle-t-on ce flux ? Que fait l’équipe entre l’arrivée et le départ ?',
    'Le cross-docking ou transbordement direct. Les unités sont orientées vers l’expédition, au besoin après tri ou regroupement, sans être intégrées au stock de la plateforme.'],
  [767,'105','Que désigne le mot « non-food » dans un assortiment ?', 'Le rayon est marqué « non-food ». Quel genre de produits peut-il proposer ?', 'Des articles non alimentaires, par exemple du matériel de bureau.'],
  [772,'208','Citez trois tâches du pôle comptable dans le suivi d’une vente en ligne facturée.',
    'Après la vente, que fait l’équipe des comptes pour savoir si le client a payé ? Donnez trois tâches.',
    'Établir ou contrôler la facture, suivre les créances clients et envoyer une relance si nécessaire selon la procédure.'],
  [773,'104','Citez quatre opérations de la logistique pour une commande en ligne de produits physiques.',
    'Le client a commandé un article en ligne. Quelles quatre opérations le dépôt peut-il réaliser ?',
    'Par exemple enregistrer ou entreposer les entrées, prélever, emballer et expédier, ou réceptionner un retour.'],
  [774,'209','Quels services un pôle de relation client peut-il assurer autour d’une commande en ligne ? Citez trois exemples.',
    'Le client a acheté un article en ligne. Pour quelles trois raisons le service client peut-il l’aider ?',
    'Renseigner sur le suivi, traiter une réclamation et expliquer ou organiser la procédure de retour.'],
  [776,'208','Quel document peut compléter l’évaluation du risque pour une vente à crédit en Suisse ? Indiquez une limite du document.',
    'Le vendeur veut savoir si la personne pourra payer plus tard. Quel document peut-il lui demander ? Que faut-il garder à l’esprit ?',
    'Un extrait du registre des poursuites, si la demande est justifiée. Il décrit les inscriptions communicables dans le ressort concerné. Il ne suffit pas à déterminer les moyens actuels du client.'],
  [778,'208','Quel est le but d’une vérification de la solvabilité avant d’accorder un paiement à terme ?',
    'Le client veut payer plus tard. Qu’est-ce que l’entreprise cherche à vérifier avant d’accepter ?',
    'Évaluer si le client a la capacité probable de régler la facture au délai convenu. Un extrait vide à lui seul ne garantit pas le paiement.'],
]

const prestationClient = ['Confirmer la commande', 'Répondre à une demande du client', 'Traiter une réclamation']
const prestationComptable = ['Établir la facture', 'Suivre les créances', 'Gérer les rappels de paiement']
const prestationDepot = ['Approvisionner le dépôt', 'Entreposer le stock', 'Recevoir et enregistrer les retours']

function affectation(reference: number, module: string, equipe: string, correct: string[], autres: string[]) {
  return multiple(reference, module, `Dans cette entreprise de vente en ligne, quelles opérations relèvent de l’équipe ${equipe} ?`,
    `Cochez ce que fait l’équipe ${equipe} dans cette entreprise.`, correct, [...correct, ...autres])
}

function schema(reference: number, alt: string, normal: string, falc: string, answer: string) {
  return question(reference, '604', normal, falc, answer, {
    photoTask: { presentation: 'decrire-photo', lines: 2, image: {
      src: `/assets/logistique/600/604/commun/log-604-reseau-${reference}-photo-v086.webp`,
      alt, caption: '', width: 180, placement: 'avant', visibility: 'both',
    } },
  }, cfc)
}

export const ancienneBanqueCommerceV086: LogistiqueUnit[] = [
  ...commerce.map(([ref,module,normal,falc,answer])=>question(ref,module,normal,falc,answer)),
  qcm(754,'604','Un dépôt supplémentaire est envisagé pour réduire les trajets. Quelle règle de comparaison appliquez-vous à service égal ?',
    'Cochez la situation où les économies de transport suffisent à payer les frais de ce dépôt.',
    'Les économies couvrent les coûts supplémentaires.', [
      'Les économies couvrent les coûts supplémentaires.',
      'Toute réduction du kilométrage justifie le dépôt.',
      'Les économies doivent toujours être nulles.',
    ],cfc),
  question(755,'604','Quel intermédiaire physique caractérise une distribution à plusieurs niveaux ? Distinguez-le d’un revendeur.',
    'Le produit passe par plusieurs lieux avant d’arriver au client. Quel type de lieu peut se trouver entre le fournisseur et le client ? Le produit change-t-il forcément de vendeur ?',
    'Un dépôt ou une plateforme. La présence d’un site intermédiaire dans le flux ne rend pas nécessaire l’intervention d’un revendeur.',{},cfc),
  schema(757,'Quatre cases en chaîne. Les première et dernière indiquent Fournisseur et Point de vente. Deux cases centrales et trois flèches restent à compléter.',
    'Complétez les deux sites intermédiaires. Attribuez les quantités grandes, moyennes et petites aux trois trajets du modèle de consolidation.',
    'Le fournisseur envoie de grandes quantités. Plus on approche du point de vente, plus les lots sont petits. Nommez les deux dépôts. Indiquez la quantité relative à chaque flèche.',
    'Fournisseur → entrepôt central → entrepôt régional → point de vente. De gauche à droite : grandes, moyennes puis petites quantités dans le modèle.'),
  question(760,'604','Quel type de site peut regrouper des marchandises peu de temps dans un réseau décentralisé ?',
    'Le producteur dépose ses produits en région. Ils y restent peu de temps avant de repartir vers les magasins. Comment appelle-t-on ce site ?',
    'Une plateforme régionale. Le modèle peut prévoir un stockage de courte durée ou un transbordement direct selon le flux.',{},cfc),
  schema(761,'Un circuit montre une usine et quatre repères. Trois repères se suivent vers le magasin. Le quatrième alimente le deuxième par le côté.',
    'Identifiez les rôles des quatre repères. Le flux principal va de l’usine au point de vente via un dépôt central puis régional.',
    'Suivez les flèches. Après l’usine, le produit passe par le grand dépôt, le dépôt de la région et le magasin. Un fournisseur local peut aussi livrer le dépôt régional. Associez chaque nom à son repère.',
    'A : entrepôt central. B : entrepôt régional. C : point de vente. D : fournisseur régional.'),
  qcm(764,'105','Quelle catégorie de marchandises est appelée « Do-it » dans un assortiment ?','Cochez ce qui se vend dans un rayon « Do-it ».','Articles de bricolage.',
    ['Articles de bricolage.','Produits laitiers.','Journaux.']),
  qcm(766,'104','Quelle suite d’opérations illustre un cross-docking ?','Cochez le trajet qui montre le passage direct entre deux quais.',
    'Réception, tri par destination, puis expédition sans mise en stock.', [
      'Réception, tri par destination, puis expédition sans mise en stock.',
      'Réception, entreposage de plusieurs semaines, puis vente.',
      'Réception puis inventaire annuel.',
    ]),
  qcm(768,'105','Quel groupe réunit trois produits d’épicerie sèche couramment importés de zones tropicales ?',
    'Cochez les trois aliments importés de régions tropicales que l’on range au sec.','Café, thé et cacao.',
    ['Lait frais, beurre et crème.','Café, thé et cacao.','Pain, lait et yaourt.']),
  affectation(769,'104','logistique',prestationDepot,prestationComptable),
  affectation(770,'209','du service client',prestationClient,prestationDepot),
  affectation(771,'208','comptable',prestationComptable,prestationClient),
  qcm(775,'208','Quel service délivre en Suisse l’extrait du registre des poursuites ?','Cochez le service qui remet un extrait du registre des poursuites.',
    'L’office des poursuites compétent.', ['Le contrôle des habitants.','L’office des poursuites compétent.','L’office de l’état civil.']),
  qcm(777,'208','Quel objectif poursuit la vérification de la solvabilité ?','Qu’est-ce que le vendeur cherche à savoir en vérifiant la solvabilité ?',
    'Si le client peut vraisemblablement régler la facture.', [
      'Si le client a mis un produit dans son panier.',
      'Si le client peut vraisemblablement régler la facture.',
      'Si le transporteur a livré le colis.',
    ]),
  question(779,'604','Dans un réseau décentralisé, décrivez l’alimentation des plateformes régionales et la livraison des magasins.',
    'Les marchandises arrivent dans les plateformes des régions. Donnez deux étapes qui permettent aux magasins de recevoir leurs lots.',
    'Les fournisseurs acheminent les marchandises vers les sites régionaux. Les plateformes regroupent selon les besoins et alimentent les points de vente de leur zone.',{},cfc),
  classement(780,'105','Terme du catalogue','Associez les termes utilisés dans la distribution à leur signification.',
    'Lisez les trois termes. Écrivez ce que chacun veut dire.', [
      ['Do-it','Articles de bricolage.'], ['Non-food','Articles non alimentaires.'], ['Canal de vente','Acteurs participant à la vente jusqu’au client.'],
    ]),
]
