import { makeBank } from '../model'
import { lines,task } from '../a1/support'

// Le signe au centre indique la ponctuation voulue dans le compte rendu.
// Chaque paire oppose une possibilité et sa limite, ou deux situations.
const depot=lines(`
Je porte mon badge/,/la porte reste fermée
Le quai de gauche est libre/./celui de droite est occupé
On peut entrer dans le dépôt/,/il faut attendre le chef pour décharger
La palette semble solide/,/une planche est cassée
Mon gilet est à ma taille/./mes chaussures de sécurité sont trop grandes
Le chariot rouge fonctionne/./le bleu a une roue bloquée
Le chauffeur arrive tôt/,/le hangar est encore fermé
Nous trouvons les cartons/,/nous cherchons encore le diable
Le casque de chantier est neuf/./la salopette est très usée
L’étagère du bas est pleine/./celle du haut est vide
Le fourgon est prêt/,/le client demande de livrer demain
Les petites caisses passent par la porte/./les grandes restent dehors
Tu connais le trajet/,/tu as besoin du plan des quais
Le badge ouvre le bureau/,/il ne donne pas accès à la réserve
Une équipe commence à six heures/./l’autre finit à cette heure
La première palette est en bois/./la seconde est en métal
Les étiquettes sont lisibles/,/deux références sont fausses
Je sais utiliser le diable/,/je dois apprendre à conduire le chariot
Les collègues attendent au quai/./le chauffeur attend à l’entrée
La cheffe autorise la visite/,/elle interdit les photos
Le matériel neuf est au dépôt/./les outils usés sont à l’atelier
La commande est complète/,/le bordereau manque
Les gants protègent les mains/./le casque protège la tête
La rampe est large/,/elle est trop courte pour ce fourgon
Le hangar est bien éclairé/./le couloir reste sombre
Tu peux déplacer les boîtes vides/,/les caisses pleines sont trop lourdes
Nous avons une clé/,/elle ouvre seulement le vestiaire
Le quai est couvert/./la cour est en plein soleil
Les colis légers vont sur l’étagère/./les colis lourds restent au sol
Le gilet est propre/,/la bande réfléchissante est abîmée
J’entends l’alarme/,/je ne vois pas la sortie
Le plan indique un extincteur/./le mur est vide à cet endroit
Le camion peut avancer/,/la remorque doit rester sur place
Le dépôt reçoit les marchandises le matin/./les départs ont lieu le soir
Le conducteur a un permis/,/il doit encore suivre la formation du site
Notre chariot est étroit/./la charge est très large
La porte principale est bloquée/./la petite entrée est ouverte
On voit le numéro de la palette/,/on distingue mal le nom du client
Le chef montre le chemin/,/les apprentis se trompent de rangée
Les chaussures sont solides/./les lacets sont fragiles
Le vestiaire est ouvert/,/mon casier est fermé à clé
Les pièces sont identiques/./leurs emballages sont différents
Vous pouvez ranger le matériel/,/vous devez laisser le passage libre
Le fourgon est vide/,/il dépasse la hauteur de la porte
La veste protège du froid/./le gilet permet de rester visible
Les collègues connaissent la consigne/,/ils demandent une démonstration
Le chargeur est branché/./la batterie reste vide
Le panneau indique le quai trois/,/la livraison est prévue au quai deux
La salopette protège mes vêtements/,/elle gêne mes mouvements
Les outils sont dans le hangar/./les documents sont au secrétariat
`)

const horaires=lines(`
Je suis libre mardi matin/./je travaille mardi après-midi
Ma collègue accepte l’échange/,/le chef doit encore le signer
Le calendrier indique un congé/,/mon horaire prévoit du travail
Tu peux venir à midi/./moi je dois attendre le bus de treize heures
La secrétaire travaille le mercredi/,/elle part avant la réunion
Notre équipe finit à seize heures/./la vôtre reste jusqu’au soir
Le réveil sonne à cinq heures/,/je rate quand même le premier train
Le changement est écrit dans mon agenda/./il manque sur le planning de la semaine
Je préfère travailler de nuit/,/je peux te remplacer demain matin
Le week-end est libre/./le lundi est déjà complet
La réunion peut commencer plus tôt/,/elle doit finir avant midi
Le mardi convient à Paul/./le jeudi convient à Léa
J’accepte ton service de samedi/,/je garde mon dimanche
Le matin est calme/./l’après-midi est très chargé
On avance la pause/,/on garde la même heure de départ
L’horloge du bureau avance/./celle du couloir retarde
Vous pouvez choisir le jour/,/la cheffe fixe les heures
La première semaine est complète/./la seconde offre deux créneaux
Nous avons trouvé un remplaçant/,/il commence seulement lundi
Mon collègue demande une journée entière/,/je peux offrir une demi-journée
La secrétaire reçoit le matin/./elle réserve le soir aux appels
Le cours se termine à dix heures/,/je ne peux arriver avant onze heures
Ton prénom figure sur la liste/./le mien a disparu
Tu échanges le service du soir/,/tu restes responsable de la fermeture
Le rendez-vous est confirmé/,/la salle reste à trouver
Ce mois-ci je travaille le samedi/./le mois prochain je serai libre
Il veut bien faire la nuit/,/il refuse les deux nuits de suite
Le nouvel horaire plaît aux vendeurs/./les livreurs préfèrent le précédent
La responsable est disponible à neuf heures/,/notre équipe est en formation
Les collègues acceptent de finir tard/./personne ne veut commencer à six heures
L’agenda est à jour/,/le calendrier mural indique encore l’ancienne date
Nous pouvons échanger nos pauses/,/il faut maintenir un accueil ouvert
Elle prend mon lundi/./je reprends son vendredi
Le premier train arrive à sept heures/,/le travail commence à six heures trente
Le chef propose de changer le jour/./je préfère changer l’heure
Tu as congé demain/,/ta présence reste nécessaire à la réunion
La salle est libre avant midi/./elle est réservée ensuite
Je peux assurer le matin/,/je dois partir chercher mon enfant à midi
Les horaires changent cette semaine/./les jours de congé restent fixes
Le service de nuit me convient/,/il me faut un jour de repos après
L’échange concerne deux personnes/./la réunion concerne toute l’équipe
Le bus du matin roule le samedi/,/il ne circule pas le dimanche
Ma collègue a validé la date/,/son nom manque sur la feuille
Vous commencez plus tard/./nous finissons plus tôt
Le vendredi est possible/,/le train du soir coûte cher
La semaine prochaine est chargée/./celle de juillet est plus calme
Il a reçu le nouveau planning/,/il regarde encore l’ancien
Le secrétariat ferme à midi/./l’accueil téléphonique reste ouvert
Nous souhaitons une réponse ce soir/,/le chef revient demain
Le matin je travaille au dépôt/./le soir je suis au magasin
`)

function opposition(unit:string,rows:string[]) {
  return makeBank(unit,'Mais relie deux idées dans une seule phrase. En revanche suivi d’une virgule introduit la seconde phrase.',
    'Montrez le contraste entre les deux informations.',rows.map(row=>{
      const [premier,signe,second]=row.split('/')
      const deux=signe==='.'
      const source=premier+' • '+second
      const indice=deux?'Deux phrases':'Une phrase'
      return task(premier+(deux?'. [En revanche], ':', [mais] ')+second+'.',deux?['Donc','En effet']:['donc','car'],
        source,'Exprimez la différence. '+indice+'.',indice+' • '+source+'. Comment montrer le contraste ?',
        indice,deux?'Le premier constat se termine par un point. En revanche introduit le contraste.':
        'Une virgule sépare les deux idées. Mais marque leur opposition.')
    }),2)
}

export const oppositions=[opposition('depotA2',depot),opposition('a2-l24',horaires)]
