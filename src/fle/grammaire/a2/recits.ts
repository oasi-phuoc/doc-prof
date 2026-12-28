import { lines, series, task, forms, people, vowel } from '../a1/support'

// Le sujet indique qui se déplace et commande l’accord.
const market = lines(`
f/La journaliste/arrivé/tôt au marché|p/Les clients/parti/sous la pluie|m/Le camion/resté/devant la fontaine|x/Deux sœurs/venu/vendre du miel|p/Les prix/monté/pendant le gel
m/Le boulanger/sorti/du fournil|f/Une caisse/tombé/près du stand|p/Les reporters/retourné/au studio|f/La marchande/descendu/du bus|m/Le soleil/apparu/entre les tentes
x/Les productrices/entré/dans la halle|m/Le cameraman/passé/derrière les stands|f/La foule/venu/écouter le concert|m/Le maire/arrivé/à vélo|p/Les abricots/parti/en une heure
f/La journaliste radio/venu/interroger les clients|f/Ma tante/rentré/avec un panier plein|p/Les enfants/accouru/pour voir les agneaux|m/Le vent/tombé/vers midi|x/Les vendeuses/resté/pour le nettoyage
f/Une cliente/revenu/chercher son sac|p/Les touristes/monté/sur la terrasse|m/Un chien/entré/chez le boucher|f/L’équipe/parti/tourner un film|p/Les musiciens/arrivé/avant le public
m/Le fromage/devenu/plus cher|f/La fanfare/passé/dans la rue|x/Les voisines/sorti/faire leurs courses|m/Un marchand/retourné/chercher la balance|f/La camionnette/reparti/à vide
m/Mon micro/tombé/dans la paille|m/Le public/resté/silencieux|x/Deux pommes/tombé/du panier|x/Les chèvres/descendu/de la remorque|f/Une classe/venu/faire un sondage
m/Mon collègue/rentré/à pied|x/Les fleurs/arrivé/par train|f/La police/intervenu/sur la place|m/Le poissonnier/reparti/avec ses caisses|p/Des passants/venu/goûter le pain
f/La photographe/monté/sur un banc|p/Les apprentis/parti/chercher la monnaie|m/Un vendeur/né/dans ce quartier|f/La pluie/arrivé/pendant le direct|x/Les visiteuses/passé/par la ferme
p/Les tarifs/redescendu/en été|f/La file/devenu/très longue|m/Le livreur/revenu/avec la facture|f/La présentatrice/sorti/du café|p/Mes amis/rentré/après la fermeture
`)
const gallery = lines(`
p/Les tableaux/arrivé/dans des caisses|f/La guide/allé/ouvrir la salle|p/Les artistes/parti/à la rencontre du public|m/Un cadre/tombé/du mur|x/Les affiches/resté/dans le hall
f/La directrice/venu/annoncer le changement|m/Mon frère/entré/par la cour|x/Les statues/arrivé/au premier étage|f/La foule/sorti/par le jardin|p/Deux visiteurs/retourné/à l’ancienne adresse
f/La nouvelle/parvenu/aux écoles|m/Un peintre/descendu/de son atelier|x/Les familles/arrivé/en avance|m/Le gardien/passé/par la réserve|p/Les élèves/reparti/avec une carte
f/La conférencière/resté/pour les questions|p/Les photographes/venu/voir les portraits|m/L’architecte/entré/avec le plan|f/Ma cousine/monté/voir les gravures|m/Le bus/parti/sans le groupe
x/Les invitées/revenu/pour la visite de nuit|m/Le musée/devenu/gratuit|f/La lumière/revenu/après la panne|p/Les ouvriers/sorti/par le garage|f/Une œuvre/entré/dans la collection
m/Le directeur/retourné/au bureau|p/Les guides/arrivé/avec les clés|f/Une famille/passé/à la billetterie|x/Nos amies/rentré/déçues|m/Un dessin/apparu/sur la vitre
x/Les portes/resté/fermées|f/La voisine/venu/en fauteuil roulant|p/Les déménageurs/parti/avant la pause|m/Mon père/descendu/voir les photos|x/Les boîtes/tombé/du chariot
f/La gardienne/allé/prévenir les collègues|m/Un groupe/entré/sans billet|p/Mes parents/passé/à la boutique|f/La file/arrivé/dans la rue|x/Trois danseuses/arrivé/pour le spectacle
m/Le sculpteur/revenu/signer son œuvre|p/Les enfants/resté/devant la maquette|f/La ministre/parti/après le discours|m/Un taxi/venu/chercher la doyenne|f/La visite/devenu/plus courte
p/Les adultes/retourné/voir le film|f/La peintre/rentré/en Suisse|m/Le public/monté/par l’escalier|p/Les bénévoles/allé/installer les bancs|f/La neige/tombé/pendant la visite
`)
function motion(unit: string, rows: string[]) {
  return series(
    unit,
    'Avec être, regardez le sujet. Elle est partie. Ils sont partis. Elles sont parties.',
    'Racontez cet événement au passé composé.',
    rows,
    (row) => {
      const [gender, who, verb, rest] = row.split('/')
      const g = 'mfpx'.indexOf(gender)
      if (g < 0) throw Error(row)
      const aux = g < 2 ? 'est' : 'sont'
      const endings = ['', 'e', 's', 'es']
      const target = verb + endings[g]
      const marked = who + ' ' + aux + ' [' + target + '] ' + rest + '.'
      const source = who + ' • ' + verb + ' • ' + rest
      return task(
        marked,
        endings.map((e) => verb + e).filter((x) => x !== target),
        source,
        'Écrivez au passé composé avec être.',
        source + '. Que racontes-tu ?',
        verb,
        '« ' +
          who +
          ' » est ' +
          ['masculin singulier', 'féminin singulier', 'masculin pluriel', 'féminin pluriel'][g] +
          '. Écrivez « ' +
          target +
          ' ».',
      )
    },
  )
}
const party = lines(`
préparer les invitations|faire les courses|choisir la musique|ouvrir le portail|monter les tables
accueillir les familles|mettre les nappes|surveiller les jeux|apporter les boissons|installer la sono
chercher les glaçons|partager le gâteau|vérifier les prises|allumer le barbecue|servir le dessert
annoncer les résultats|tenir la caisse|décorer la scène|prévenir les voisins|imprimer le menu
couper les légumes|organiser une tombola|prendre les photos|placer les bancs|vendre les tickets
acheter le pain|diriger la chorale|aider les musiciens|accrocher les lampions|répéter la danse
remplir les carafes|garder les manteaux|ranger les chaises|offrir des fleurs|installer un coin calme
ramasser les papiers|balayer la cour|rapporter la vaisselle|commander les pizzas|placer les invités
séparer les déchets|compter les entrées|filmer le concert|laver les verres|fermer la buvette
remercier les bénévoles|porter les cadeaux|écrire le discours|prévoir des parasols|nettoyer la cuisine
`)
const hall = lines(`
consulter le planning|demander un devis|lire les conditions|contacter la commune|choisir un samedi
visiter la grande salle|vérifier les accès|envoyer le formulaire|signer la demande|payer la garantie
confirmer le prix|retenir la date|annoncer le nombre de personnes|annuler la petite salle|préciser les horaires
remplir la fiche technique|compter les places assises|joindre un plan|appeler la responsable|comparer les salles
réserver une cuisine|fournir une adresse|proposer une autre date|voir le concierge|régler la facture
vérifier les issues|obtenir une autorisation|retirer les clés|louer un projecteur|négocier le tarif
organiser la remise de la salle|indiquer le nom du groupe|prendre une assurance|photographier les dégâts|retenir deux créneaux
noter le code|demander une réduction|calculer le budget|faire un état des lieux|définir une heure de fin
transmettre le programme|prévoir une visite de contrôle|répondre au courriel|ajouter une répétition|modifier la réservation
chercher un micro|préparer le contrat|rendre le badge|donner un numéro de téléphone|afficher la confirmation
`)
const stems: Record<string, string> = {
  prévenir: 'préviendr',
  vendre: 'vendr',
  joindre: 'joindr',
  balayer: 'balaier',
  faire: 'fer',
  ouvrir: 'ouvrir',
  mettre: 'mettr',
  accueillir: 'accueiller',
  prendre: 'prendr',
  offrir: 'offrir',
  écrire: 'écrir',
  prévoir: 'prévoir',
  nettoyer: 'nettoier',
  lire: 'lir',
  envoyer: 'enverr',
  payer: 'paier',
  retenir: 'retiendr',
  appeler: 'appeller',
  voir: 'verr',
  régler: 'régler',
  obtenir: 'obtiendr',
  répondre: 'répondr',
  transmettre: 'transmettr',
  rendre: 'rendr',
  acheter: 'achèter',
  définir: 'définir',
  choisir: 'choisir',
  servir: 'servir',
  tenir: 'tiendr',
}
function tense(unit: string, rows: string[], past = false) {
  const rule = past
    ? 'Pour une habitude passée, utilisez l’imparfait. Avant, je jouais souvent.'
    : 'Pour une action à venir, utilisez le futur simple. Demain, nous sortirons.'
  return series(
    unit,
    rule,
    past ? 'Racontez une ancienne habitude.' : 'Annoncez le projet au futur simple.',
    rows,
    (row, i) => {
      const [v, ...words] = row.split(' ')
      const p = i % 6
      const [inf, base] = v.split('/')
      let stem = past ? (base ?? inf.slice(0, -2)) : (stems[inf] ?? inf)
      const [ending, b, c] = forms(past ? 'ais ais ait ions iez aient' : 'ai as a ons ez ont', p)
      if (past && p !== 3 && p !== 4 && stem.endsWith('g')) stem += 'e'
      const who = p === 0 && vowel(stem) ? 'J’' : people[p] + ' '
      const when = past
        ? ['Avant', 'Chaque saison', 'Le samedi', 'À l’époque', 'Le soir', 'Autrefois', 'Le matin'][i % 7]
        : ['Demain', 'Jeudi', 'Après le travail', 'Ce soir', 'La semaine prochaine', 'Lundi', 'Plus tard'][
            i % 7
          ]
      const start = when + ', ' + who.toLowerCase()
      const source = when + ' • ' + people[p].toLowerCase() + ' • ' + inf + ' ' + words.join(' ')
      const answer = stem + ending
      return task(
        start + '[' + answer + '] ' + words.join(' ') + '.',
        [stem + b, stem + c],
        source,
        past ? 'Écrivez à l’imparfait.' : 'Écrivez au futur simple.',
        source + '. ' + (past ? 'Quelle était la routine ?' : 'Qui fera quoi ?'),
        inf,
        'Avec « ' +
          people[p].toLowerCase() +
          ' », la fin est « ' +
          ending +
          ' ». ' +
          (past ? 'C’était une habitude.' : 'C’est prévu.'),
      )
    },
  )
}

const park = lines(`
courir/cour autour du lac|aller au parc à pied|suivre/suiv les flèches|porter des chaussures légères|attendre/attend le groupe
débuter par la marche|compter les tours|traverser le pont|boire/buv à la fontaine|éviter les flaques
longer la rivière|faire/fais une pause au banc|observer les oiseaux|revenir/reven par les jardins|tester le parcours santé
doubler les marcheurs|ralentir/ralentiss en descente|grimper la côte|sortir/sort avec le chien|saluer le gardien
respirer par le nez|courir/cour sous la pluie|prendre/pren le sentier court|marcher dans les feuilles|essayer le vélo
rejoindre/rejoign les amis|écouter la radio|répéter chaque mouvement|aider les débutants|lever les genoux
éviter la grande route|garder le même rythme|participer à la course du village|finir/finiss au kiosque|noter la distance
monter les marches|passer sous les arbres|voir/voy le soleil se lever|poser le sac au vestiaire|choisir/choisiss un chemin plat
utiliser les barres|attraper la balle|sauter à la corde|rentrer en bus|manger une banane
partir/part à jeun|retrouver le coach|tenir/ten un carnet|regarder la montre|terminer par des étirements
`)
const training = lines(`
jouer en équipe|faire/fais du ski|préparer un tournoi|nager en piscine|porter une ceinture de judo
suivre/suiv un cours privé|changer de partenaire|tester une nouvelle raquette|prendre/pren un jour de repos|rester après le cours
travailler les passes|manquer la séance de groupe|viser le panier|rouler sur la piste|récupérer en marchant
aller au stade|choisir/choisiss les exercices|boire/buv pendant les pauses|marcher au lieu de courir|dormir/dorm avant la compétition
danser deux soirs par semaine|réviser les règles|organiser des matchs|lire/lis le programme|jouer sans arbitre
faire/fais du yoga|prêter du matériel|apprendre/appren à plonger|travailler la vitesse|tirer au but
observer les champions|monter à cheval|participer au relais|utiliser des poids|aider au vestiaire
pratiquer le judo|mettre/mett des gants de boxe|respecter un horaire fixe|courir/cour sur place|accompagner les juniors
passer le dimanche au club|battre/batt un record de vitesse|préférer le sport en salle|demander conseil au médecin|payer la cotisation
partager un terrain|ranger les tapis|compter les points|garder les buts|trouver du temps pour le sport
`)
export const stories = [
  motion('reportageA2', market),
  motion('a2-l05', gallery),
  tense('preparatifsA2', party),
  tense('a2-l08', hall),
  tense('parcoursSanteA2', park, true),
  tense('a2-l16', training, true),
]
