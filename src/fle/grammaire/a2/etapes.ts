import { cap, lines, series, task } from '../a1/support'

// Trois étapes liées et déjà dans l'ordre du geste professionnel.
const making = lines(`
je dessine le sac/je coupe le tissu/je couds les anses|tu laves le pot/tu le peins/tu plantes du basilic|on choisit une photo/on imprime la carte/on la signe|elle prépare la pâte/elle forme le pain/elle le cuit|il trace le plan/il scie les planches/il monte le banc
nous plions le papier/nous découpons un cœur/nous ouvrons la carte|vous préparez la terre/vous formez un bol/vous le décorez|je choisis les perles/je passe le fil/je ferme le collier|elles ramassent des feuilles/elles les sèchent/elles les collent|on écrit les paroles/on trouve la mélodie/on enregistre la chanson
je prends les mesures/je prépare un patron/je taille la robe de fête|il lave les fruits/il les presse/il sert le jus|tu ramasses les pommes/tu prépares la compote/tu remplis les pots|elle ponce la chaise/elle met la couleur/elle laisse sécher|on invente une histoire/on dessine les scènes/on relie les pages
nous choisissons un lieu/nous tournons le film/nous ajoutons les titres|je chauffe la cire/je remplis le moule/je retire la bougie|vous tracez un cercle/vous ajoutez les chiffres/vous fixez les aiguilles|tu choisis la laine/tu tricotes le bonnet/tu ajoutes un pompon|ils préparent le mur/ils dessinent la fresque/ils signent en bas
je choisis un sujet/je fais les photos/je prépare un album|on nettoie la pierre/on grave un nom/on passe du vernis|elle coupe les tiges/elle compose le bouquet/elle noue le ruban|il monte le cadre/il tend la toile/il peint le ciel|tu dessines une lettre/tu la découpes/tu la colles sur la porte
nous réunissons les images/nous choisissons les couleurs/nous imprimons le dépliant|je casse le chocolat/je le fais fondre/je couvre le gâteau|on récupère une caisse/on fixe des roues/on teste le chariot|vous mesurez la fenêtre/vous taillez le rideau/vous posez les crochets|elle trace les yeux/elle perce le carton/elle attache le masque
je range les photos/je note les dates/je présente la famille|il arrondit le bois/il perce les trous/il monte la flûte|tu choisis une recette/tu pèses le sucre/tu prépares la crème|on bâtit une tour/on place le toit/on ajoute le drapeau|elles trient les boutons/elles préparent les fils/elles brodent un motif
nous écrivons une question/nous enregistrons les réponses/nous montons le reportage|je choisis une boîte/je pose les séparations/je range les outils|elle découpe la mousse/elle recouvre le coussin/elle ferme la housse|on taille le savon/on grave une fleur/on emballe le cadeau|tu traces les rues/tu places les maisons/tu présentes la maquette
je rassemble les graines/je dessine un oiseau/je remplis les ailes|il prépare le métal/il forme un cercle/il polit la bague|vous lisez le conte/vous créez les costumes/vous jouez la scène|nous prenons une empreinte/nous versons le plâtre/nous retirons le moule|elle choisit les fruits/elle les coupe/elle dresse la salade
tu fabriques la boîte/tu caches un objet/tu expliques le jeu|on photographie le travail/on écrit les étapes/on partage le tutoriel|je peins les carreaux/je prépare la colle/je pose la mosaïque|ils coupent le cuir/ils ajoutent une boucle/ils ajustent la ceinture|nous préparons les cartons/nous installons le stand/nous présentons nos objets
`)
const salary = lines(`
je lis le contrat/je repère le salaire/je pose une question|elle compte ses heures/elle vérifie le total/elle signe la fiche|on ouvre le courrier/on lit le montant/on range la feuille|il note les dates/il calcule les jours/il réclame son dû|tu demandes un entretien/tu expliques le problème/tu écoutes la réponse
nous lisons le tarif/nous multiplions par les heures/nous vérifions la paie|vous ouvrez le compte/vous copiez le numéro/vous le donnez au chef|je cherche la prime/je compare deux mois/je demande une explication|ils terminent le service/ils notent la sortie/ils remettent le relevé|la patronne reçoit la demande/elle consulte le dossier/elle répond
tu présentes ton expérience/tu annonces ton salaire souhaité/tu laisses le chef répondre|je trouve une erreur/je garde une copie/je préviens le bureau|on lit le brut/on enlève les déductions/on trouve le net|il ouvre son compte/il cherche le versement/il confirme la date|elle imprime le relevé/elle marque la différence/elle appelle la banque
je garde les reçus/je fais la somme/je demande le remboursement|nous préparons les questions/nous rencontrons le comptable/nous notons ses conseils|tu signales une absence/tu envoies le certificat/tu contrôles la paie|vous lisez les offres/vous comparez les taux/vous faites un choix|on consulte le planning/on relève les nuits/on vérifie le supplément
je prépare mes arguments/je parle de mes progrès/je demande une hausse|il décide de déménager/il donne sa nouvelle adresse/il reçoit le courrier|elle ouvre le fichier/elle trouve le mot assurance/elle demande son sens|tu repères les dimanches/tu comptes les services/tu compares avec le bulletin|ils vérifient le budget/ils fixent un montant/ils annoncent la prime
on demande un acompte/on reçoit un accord/on consulte le solde|nous prenons le calendrier/nous cochons les vacances/nous comptons les jours payés|je cherche le nom du service/je compose le numéro/je laisse un message|vous relisez la clause/vous précisez la date/vous signez le nouveau contrat|elle écrit le montant/elle joint la preuve/elle poste la lettre
il perd sa fiche/il contacte le secrétariat/il reçoit un double|je compare les métiers/je relève les salaires/je choisis une formation|tu commences un stage/tu notes le tarif/tu vérifies le premier paiement|on liste les dépenses/on retire le loyer/on calcule le reste|la cheffe constate le retard/elle appelle la banque/elle rassure les employés
nous lisons la convention/nous cherchons la catégorie/nous vérifions le minimum|je regarde le taux/je calcule mon temps de travail/je demande confirmation|elle prépare son dossier/elle montre ses diplômes/elle négocie son salaire|il relève les kilomètres/il remplit la demande/il reçoit ses frais|vous notez la correction/vous contrôlez la nouvelle fiche/vous remerciez le service
je cherche le treizième salaire/je vérifie la période/je demande la date|tu lis la ligne des impôts/tu soulignes le chiffre/tu demandes conseil|on prend le bulletin/on cherche le numéro du personnel/on remplit la case|ils reçoivent une offre/ils discutent des conditions/ils donnent leur réponse|elle ouvre son agenda/elle retrouve les heures en plus/elle les annonce
je lis la réponse/je relève le point flou/je demande un exemple|nous parlons du trajet/nous calculons les frais/nous proposons un forfait|vous changez de banque/vous annoncez le compte/vous vérifiez le prochain virement|il remarque un oubli/il écrit au responsable/il reçoit la différence|on vérifie la dernière paie/on rend le badge/on demande un certificat
`)
function timeline(unit: string, items: string[]) {
  const links = ['D’abord', 'Ensuite', 'Enfin']
  return series(
    unit,
    'D’abord • le début. Ensuite • la suite. Enfin • la fin. D’abord, je lis. Ensuite, je signe. Enfin, je poste la lettre.',
    'Racontez les trois étapes dans l’ordre.',
    items,
    (row, i) => {
      const steps = row.split('/')
      const n = i % 3
      const marked = steps
        .map((s, j) => (j === n ? '[' + links[j] + ']' : links[j]) + ', ' + s + '.')
        .join(' ')
      const source = steps.map((s) => cap(s) + '.').join(' ')
      return task(
        marked,
        links.filter((_, j) => j !== n),
        source,
        'Ajoutez d’abord, ensuite et enfin.',
        source + ' Quels mots montrent l’ordre ?',
        undefined,
        'C’est ' +
          ['le début', 'la deuxième étape', 'la fin'][n] +
          '. Utilisez « ' +
          links[n].toLowerCase() +
          ' ».',
      )
    },
  )
}
export const timelines = [timeline('creationA2', making), timeline('a2-l23', salary)]
