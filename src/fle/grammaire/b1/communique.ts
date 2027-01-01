import { cap, lines, vowel } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// Première partie : une source datée soutient le fait. Seconde partie :
// l’indice disponible ne permet pas d’affirmer ce que dit la rumeur.
const reports=lines(`
La commune publie le plan des travaux/la salle de lecture/est/soit/être/la seule pièce fermée
Le calendrier officiel annonce la reprise/le prêt/reprend/reprenne/reprendre/demain
La journaliste présente sa carte de presse/elle/appartient/appartienne/appartenir/à la rédaction
Le musée confirme le tarif sur son site/les enfants/ont/aient/avoir/une entrée gratuite
Une annonce enregistrée donne la nouvelle heure/le journal du soir/est/soit/être/avancé à dix-neuf heures
Le reportage montre les usagers au guichet/les lecteurs/peuvent/puissent/pouvoir/emprunter des livres
Le bulletin météo signale du brouillard/la visibilité/est/soit/être/réduite
Le règlement du concours est publié/le jury/doit/doive/devoir/choisir trois articles
Le site du club met le classement à jour/notre équipe/prend/prenne/prendre/la tête du tournoi
Le technicien vérifie la liaison/le son/vient/vienne/venir/du studio mobile
Le programme télévisé précise la durée/le débat/fait/fasse/faire/une heure
Le registre communal donne le nombre de signatures/la pétition/atteint/atteigne/atteindre/son objectif
Le compte rendu nomme les deux élus/ils/font/fassent/faire/partie de la commission
La radio montre le courrier signé/la directrice/veut/veuille/vouloir/répondre à la critique
Le photographe montre la date du fichier/la photo/a/ait/avoir/été prise samedi
Le maire confirme son trajet/il/vient/vienne/venir/en train
La rédaction publie une copie de la lettre/le document/contient/contienne/contenir/deux demandes
Les horaires affichés précisent les arrêts/le bus/part/parte/partir/de la gare
Le journal publie le résultat du vote/les habitants/sont/soient/être/favorables au projet
Le service de presse montre la carte/la déviation/conduit/conduise/conduire/au centre
La vidéo complète montre la fin du match/le gardien/reçoit/reçoive/recevoir/un carton
Le démenti de la mairie est signé/la commune/dit/dise/dire/le contraire
Le service des sports affiche les résultats/les finalistes/vont/aillent/aller/à Berne
Le magazine joint la liste de ses auteurs/une journaliste locale/écrit/écrive/écrire/la chronique
La radio diffuse la réponse du témoin/il/connaît/connaisse/connaître/le quartier
Le message ne porte aucune date/la bibliothèque/est/soit/être/fermée tout le mois
La photo ne montre aucun repère/la scène/a/ait/avoir/lieu à Lausanne
Le message ne cite personne/la nouvelle/vient/vienne/venir/de la commune
La rédaction a reçu deux heures différentes/le train/part/parte/partir/à midi
Le site de la ville ne mentionne aucun changement/le parking/devient/devienne/devenir/payant
La vidéo commence trop tard/les images/sont/soient/être/complètes
Un compte anonyme parle du budget/le festival/a/ait/avoir/doublé son budget
Le plan partagé remonte à plusieurs années/le bus/suit/suive/suivre/ce trajet
Le journaliste ne donne aucun chiffre/le reportage/contient/contienne/contenir/une preuve
Le témoin est loin de la fenêtre/il/voit/voie/voir/bien la scène
Le communiqué annonce seulement une étude/la ville/a/ait/avoir/un projet définitif
Aucun candidat ne confirme la nouvelle/les deux listes/font/fassent/faire/alliance
Le journal ne donne pas la source/l’auteur/sait/sache/savoir/qui finance la fête
Le site recopie un ancien article/le calendrier/est/soit/être/à jour
La rumeur vient d’un forum/le directeur/prend/prenne/prendre/sa retraite
Le club dément tout transfert/le joueur/veut/veuille/vouloir/partir
La légende ne précise pas le lieu/le cliché/vient/vienne/venir/du même village
Le micro du studio est coupé/les auditeurs/peuvent/puissent/pouvoir/entendre la question
La radio annonce un simple essai/le nouveau bus/va/aille/aller/jusqu’au lac
Le magazine ne reproduit qu’un extrait/le titre/dit/dise/dire/toute la vérité
La personne interrogée ne travaille pas à la mairie/elle/peut/puisse/pouvoir/confirmer la fermeture
Le lien du message ne mène à aucun site/la page/est/soit/être/encore disponible
La commune attend le vote/le chantier/peut/puisse/pouvoir/commencer demain
Aucune signature ne figure sur la copie/ce texte/appartient/appartienne/appartenir/au maire
La date du sondage est absente/les résultats/ont/aient/avoir/encore une valeur
`).map((row,i):ExerciseCase=>{
  const [evidence,subject,indicative,subjunctive,verb,end]=row.split('/')
  const sure=i<25
  const head=sure?'Il est certain':'Je doute'
  const start=head+(vowel(subject)?' qu’':' que ')+subject
  const source=cap(subject)+' '+indicative+' '+end+'.'
  const form=sure?indicative:subjunctive
  return [evidence+'. Quelle forme convient ?',start+' ['+form+'] '+end+'.',
    sure?subjunctive:indicative,verb,source,
    evidence+'. Commencez par « '+head+' » et adaptez le mode du verbe.',verb,
    'Après « '+head+' », le verbe se conjugue '+(sure?'à l’indicatif.':'au subjonctif.')]
})
const reactions=makeBank('b1-l13-1','« Il est certain que » appelle l’indicatif. « Je doute que » appelle le subjonctif.',
    'Réagissez à l’information.',reports,2)

// Les sujets de la relative et les compléments directs sont dissociés.
// Le premier mot reste dans le bloc de réponse en cas d’élision.
const interviews=lines(`
m’étonne dans cette rumeur/la durée de la fermeture
inquiète les lectrices/la suppression du prêt
rassure le public/la réponse de la mairie
retient mon attention/le nom de la source
rend le message suspect/le manque de détails
contredit le titre/le dernier paragraphe
surprend la journaliste/le silence du porte-parole
manque au reportage/le point de vue des voisins
donne du poids au témoignage/la présence de trois témoins
confirme la date/le calendrier du village
provoque le débat/le choix de la photo
attire les auditeurs/la chronique du matin
gêne la lecture/la taille des caractères
divise la rédaction/la place de la publicité
facilite la comparaison/le graphique du journal
a révélé la faute/la lettre du lecteur
prouve la présence du maire/le film de la cérémonie
pose problème à la radio/la panne du micro
reste à vérifier/le montant de la dépense
rend la vidéo difficile à comprendre/le bruit de fond
change dans le bulletin/la rubrique des sports
permet de reconnaître le quartier/le toit de la gare
explique le retard du direct/la coupure de courant
circule sur le réseau/un faux avis de travaux
a déclenché la réaction du club/la publication du classement
la commune précise/la date de fermeture
la radio dément/le report du concert
le journal annonce/la reprise du trafic
la journaliste vérifie/le nom du gagnant
le photographe demande/le retrait du portrait
le magazine propose/un dossier sur les transports
les habitants contestent/la hausse du prix des billets
le témoin décrit/une voiture sans plaque
la mairie promet/une réunion publique
le site officiel publie/la liste des candidats
le lecteur signale/une erreur dans la légende
la présentatrice rappelle/le numéro du studio
les experts examinent/la qualité du son
le reportage montre/le travail des pompiers
la rédaction corrige/une coquille dans le sommaire
le public attend/la réponse du jury
elle cite/le communiqué de la commune
il dessine/le plan du chantier
on apprend/le motif de la panne
une auditrice réclame/une explication du maire
un bénévole photographie/la rivière en crue
une correspondante traduit/le discours de la présidente
elle lit/la lettre de la directrice
un journaliste demande/le document original
on découvre/le nom du réalisateur
`).map((row,i):ExerciseCase=>{
  const [clause,noun]=row.split('/')
  const subject=i<25
  const start=clause.split(' ')[0]
  const direct=(vowel(clause)?'Ce qu’':'Ce que ')+start
  const relative='Ce qui '+start
  const answer=subject?relative:direct
  const source=subject ? cap(noun)+' '+clause+'.' : cap(clause)+' '+noun+'.'
  const intro=vowel(clause)?'« Ce qu’ » marque l’élision de « ce que » devant une voyelle.':'« Ce que » reprend le complément direct du verbe.'
  return [source+' Comment mettre en valeur « '+noun+' » ?',
    '['+answer+']'+clause.slice(start.length)+', c’est '+noun+'.',
    subject?direct:relative,'Ce dont '+start,source,
    'Mettez en valeur « '+noun+' » avec « ce qui » ou « ce que ». Faites les élisions nécessaires.',undefined,
    (subject?'« Ce qui » est le sujet du verbe.':intro)+' La construction ne demande pas « de ».']
})
const interview=makeBank('b1-l13-2','« Ce qui » est sujet. « Ce que » est complément direct et devient « ce qu’ » devant une voyelle.',
    'Présentez cette information dans une chronique.',interviews,2)
export const communique=[reactions,interview].map(bank=>({
  ...bank,
  cases:bank.cases.map(c=>({...c,production:c.source+' '+c.change})),
}))
