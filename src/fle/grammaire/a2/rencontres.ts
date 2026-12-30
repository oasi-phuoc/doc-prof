import { lines, series, task, vowel } from '../a1/support'
const picnic = lines(`
apporter du pain|venir avec les enfants|trouver un coin à l’ombre|prendre une couverture|choisir le fromage
couper le melon|porter la glacière|éplucher les pommes|réserver une table au parc|acheter les boissons
amener le chien|préparer une salade|éviter les noix|passer à la boulangerie|prêter un ballon
faire du thé froid|chercher des assiettes|prendre un couteau à pain|prévenir les voisins|confirmer la présence du groupe
inviter un voisin|envoyer le plan|arriver à vélo|rester pour le goûter|garder une place
rejoindre le groupe au lac|partager le dessert|apporter des jeux|montrer le chemin|rappeler l’heure du départ
vérifier la météo|laver les fruits|penser aux serviettes|remplir les gourdes|prévoir un repas sans viande
attendre à la gare|remplacer le sucre par du miel|accueillir les nouveaux|organiser un tournoi|emballer les restes
laisser la voiture au village|emmener un parasol|écrire la liste des courses|garder le lait au frais|ramasser les déchets
surveiller le feu|prendre une photo du groupe|proposer une autre date|préparer une surprise|rentrer par le sentier
`)
const committee = lines(`
préciser la date|confirmer mon inscription|accepter un retard|envoyer le règlement|fournir des chaises
ouvrir la salle plus tôt|prévenir les membres|noter mon absence|préparer des badges|vérifier le budget
expliquer le vote|réserver le minibus|présenter le projet|publier les résultats|annoncer la collecte
autoriser les photos|organiser une visite|donner la parole aux jeunes|prévoir une traduction|rappeler les tarifs
indiquer le lieu de rendez-vous|corriger mon nom|offrir une place gratuite|prêter du matériel|fermer le parking
installer une rampe|ajouter un point à la liste|lire mon message|distribuer les invitations|modifier le programme
garder un reçu|transmettre mes excuses|afficher les horaires|rembourser le billet|préciser le rôle des parents
libérer une table|trouver un arbitre|changer le menu|solliciter la commune|répondre avant midi
prévoir un abri|chercher des bénévoles|reporter la réunion|faire suivre la facture|accompagner les enfants
préparer le discours|soutenir notre équipe|partager les frais|indiquer la sortie|remplacer la présidente
`)
function question(unit: string, items: string[]) {
  return series(
    unit,
    'À un ami, dites « tu ». À la présidente, dites « vous ». Tu peux venir ? Pouvez-vous venir ?',
    'Posez la question à la bonne personne.',
    items,
    (action, i) => {
      const formal = unit === 'a2-l06' ? i % 5 !== 1 : i % 4 === 3
      const to = formal
        ? unit === 'a2-l06'
          ? 'Au comité'
          : 'À la directrice'
        : unit === 'a2-l06'
          ? 'À un ami'
          : 'À ta sœur'
      const hint = to + (formal ? ' (vous)' : ' (tu)')
      const [tu, vous] = [
        ['Tu peux', 'Pouvez-vous'],
        ['Tu vas', 'Allez-vous'],
        ['Tu veux', 'Voulez-vous'],
        ['Tu pourrais', 'Pourriez-vous'],
        ['Tu dois', 'Devez-vous'],
      ][i % 5]
      const answer = formal ? vous : tu
      const source = (formal ? tu : vous) + ' ' + action + ' ?'
      return task(
        '[' + answer + '] ' + action + ' ?',
        [
          formal ? tu : vous,
          formal
            ? tu.slice(3, 4).toUpperCase() + tu.slice(4) + '-vous'
            : 'Tu ' + vous.split('-')[0].toLowerCase(),
        ],
        source,
        formal
          ? 'Posez la question avec « vous ». Mettez le verbe avant « vous ».'
          : 'Posez la question avec « tu » au début.',
        hint + ' • ' + action + '. Quelle question poses-tu ?',
        hint,
        formal
          ? 'Vous dites « vous ». Mettez un trait entre le verbe et « vous ».'
          : 'Vous dites « tu ». Le verbe vient après.',
      )
    },
  )
}
// À gauche le lieu repris, à droite ce qu’on y fait.
const dance = lines(`
au studio/Je découvre la salsa|sur la piste/Tu suis le rythme|à la répétition/On essaie une figure|au vestiaire/Nous laissons les sacs|au club/Vous trouvez un partenaire
devant la scène/Elles attendent le groupe|à la buvette/Je commande un jus|dans la cour/On danse pieds nus|au bal/Il retrouve ses voisins|à la salle communale/Vous fêtez la fin du cours
au premier rang/Nous observons les pas|dans le couloir/Elle change de chaussures|à la fête/Tu présentes le professeur|près du miroir/Je corrige ma posture|au parc/Ils organisent un spectacle
à l’accueil/Tu paies le cours|à la fontaine/Nous buvons de l’eau|dans le petit groupe/Elle progresse vite|sur le parquet/Vous glissez parfois|au fond de la salle/On voit mal
au cours du soir/Je rencontre des débutants|chez lui/Il répète les tours|au guichet/Nous achetons les billets|près des enceintes/Tu entends mieux la musique|à l’atelier/On apprend à compter
dans le cercle/Je guide mon ami|sur la place/Nous invitons les passants|au festival/Elles gagnent un prix|à la soirée/Vous venez en couple|sous la tente/On continue malgré la pluie
au cours privé/Il prépare une surprise|près de la fenêtre/Je respire mieux|à la gare/Ils prennent la navette|au concours/Tu portes un numéro|sur le balcon/Elle filme le spectacle
dans le hall/Nous affichons le programme|au centre sportif/Je loue un casier|au théâtre/On applaudit les danseurs|à la boutique/Elle choisit une robe|dans le bus/Ils écoutent un morceau
au local/Vous installez la sono|à la démonstration/Je participe pour la première fois|sur la terrasse/Elles discutent avec le DJ|près de la porte/Tu salues les nouveaux|au concert/Nous chantons ensemble
à la caisse/On donne son nom|devant le public/Il présente la danse|dans le jardin/Je prends une photo|à la sortie/Vous recevez un diplôme|à l’école/Elle enseigne le pas de base
`)
const cafe = lines(`
au café/Je parle français|à la bibliothèque/On lit le journal|à la table ronde/Nous comparons nos langues|au comptoir/Tu demandes un verre|dans la salle bleue/Elles échangent des adresses
au jardin/Il raconte son voyage|à l’entrée/Vous écrivez votre prénom|près du tableau/Je note un verbe|au centre de quartier/On accueille les familles|à la garderie/Elle laisse son fils
sur la terrasse/Tu commandes une tisane|dans le groupe débutant/Nous parlons lentement|au coin lecture/Je feuillette une revue|au marché/On pratique les nombres|à la poste/Ils apprennent à envoyer un colis
sur le banc/Elle corrige ma lettre|à la réunion/Je propose une sortie|à la cafétéria/Vous partagez un repas|dans la cuisine/On traduit une recette|au musée/Tu décris une image
au kiosque/Nous distribuons des cartes|dans le quartier/Elle rencontre des voisins|à la maison de la culture/Ils organisent un débat|au cinéma/On regarde un film suisse|à l’atelier/Je fabrique un jeu
dans le parc/Vous préparez une promenade|au club/Nous jouons aux devinettes|près du piano/Tu apprends une chanson|à la librairie/Elle présente un roman|au restaurant/Je réserve une place
dans le train/On révise les mots|au bureau/Vous imprimez le calendrier|à la fête/Elles donnent un petit concert|à la permanence/Il explique un courrier|au salon/Je lis un conte
au centre-ville/Nous prenons des notes|au coin des enfants/On dessine les animaux|dans la classe/Tu imites un accent|au cours du lundi/Elle pose beaucoup de questions|au stand de la commune/Je cherche une brochure
à la ludothèque/On emprunte des cartes|à la gare/Vous indiquez un itinéraire|au laboratoire de langues/Il enregistre une histoire|au bord du lac/Elles parlent de pêche|au foyer/Nous fêtons un anniversaire
dans le bus/Tu rencontres un interprète|au guichet/Je demande un horaire|à la sortie/On fixe la prochaine rencontre|près de la cheminée/Vous échangez des souvenirs|au chalet/Elle anime une discussion
`)
function place(unit: string, items: string[]) {
  return series(
    unit,
    'Le mot y remplace un lieu. Il va au cours. Il y va. Je vais au cours. J’y vais.',
    'Répondez avec y. Ne répétez pas le lieu.',
    items,
    (row) => {
      const [where, phrase] = row.split('/')
      const [person, ...rest] = phrase.split(' ')
      const verb = rest.join(' ')
      const first = person === 'Je'
      const start = first ? '[J’y]' : person + ' [y]'
      const source = (person === 'Je' && vowel(verb) ? 'J’' : person + ' ') + verb + ' ' + where + '.'
      return task(
        start + ' ' + verb + '.',
        first ? ['J’en', 'Je lui'] : ['en', 'lui'],
        source,
        'Remplacez « ' + where + ' » par y.',
        source + ' Comment éviter de répéter le lieu ?',
        where,
        '« y » remplace « ' + where + ' ». Placez y avant « ' + rest[0] + ' ».',
      )
    },
  )
}
export const encounters = [
  question('piqueNiqueA2', picnic),
  question('a2-l06', committee),
  place('salsaA2', dance),
  place('a2-l07', cafe),
]
