import { series, lines, task, determiner, definite, indefinite, noun, join } from './support'
import { classTasks } from './temps'
import { conjugate } from './actions'

// Le premier signe indique le genre et le nombre du groupe.
const homes = lines(`
Je loue *m studio* à Sion.|On cherche *f maison* avec jardin.|Nous visitons *m appartement* sous le toit.|Tu compares *p loyers* sur Internet.|Elle veut *f chambre* en ville.
Ils partagent *f cuisine* avec les voisins.|Je réserve *m chalet* pour le groupe.|Vous signez *m bail* à la régie.|La famille achète *f ferme* à rénover.|On transforme *m garage* en bureau.
Il dessine *m plan* pour la visite.|Je lis *f annonce* à la gare.|Nous demandons *p photos* de la salle de bains.|Elle prépare *m dossier* pour le propriétaire.|Tu choisis *m quartier* près du lac.
On construit *m immeuble* près du parc.|Elle propose *f colocation* à son amie.|Je prends *m rendez-vous* pour les clés.|Les enfants rêvent de vivre dans *f cabane*.|Vous gardez *f place* pour le vélo.
Nous réparons *m toit* après la pluie.|Il ajoute *m balcon* côté rue.|Je préfère *f résidence* avec ascenseur.|Elle mesure *f pièce* pour le lit.|On ferme *m passage* entre les maisons.
Je dois trouver *m logement* avant juin.|Ils installent *f rampe* devant la porte.|Tu notes *f adresse* sur le bail.|Elle paie *f garantie* à la banque.|Il aménage *m coin* pour manger.
Nous avons *p voisins* très calmes.|Vous rendez *p clés* au concierge.|Je déclare *m changement* de domicile.|On attend *f réponse* pour le studio.|Le couple quitte *m village* de montagne.
On repeint *f façade* en blanc.|Je reconnais *f tour* près de l’école.|Le propriétaire montre *p caves* à louer.|Elle imagine *f terrasse* sur le toit.|La régie donne *m délai* pour partir.
On vide *m grenier* avant le départ.|Tu remplis *m formulaire* de location.|Je trouve *f villa* trop chère.|Nous habitons dans *m mobile-home* en été.|Ils vendent *f maison* au centre.
Tu refuses *f offre* sans visite.|La commune ouvre *m foyer* pour les jeunes.|On monte dans *m duplex* par un escalier.|Vous recevez *q factures* de chauffage.|Je cherche à contacter *f agence* du quartier.`)
const rooms = lines(`
Je balaie *f terrasse*.|Tu aères *f chambre*.|On ferme *p volets*.|Vous cherchez *m interrupteur*.|Je lave *p rideaux* du salon.
Elle nettoie *m lavabo*.|Nous vidons *f cave*.|Il ouvre *f armoire* du couloir.|Le chien traverse *m jardin*.|On mesure *f fenêtre*.
Tu descends *m escalier*.|Je range *q étagères*.|Elle éclaire *f cuisine*.|On déplace *m lit*.|Nous partageons *f salle de bains*.
Je repeins *m plafond*.|Il décore *f porte*.|Tu arroses *q fleurs*.|Vous aménagez *m bureau*.|Le soleil chauffe *m balcon*.
Il répare *f douche*.|Elle remplit *f baignoire*.|Je change *p draps*.|Tu essuies *f table*.|On branche *m four*.
Vous montez *p meubles*.|Nous visitons *m garage*.|Il verrouille *f grille*.|Je vérifie *p robinets*.|La lampe éclaire *f entrée*.
On déplie *m canapé*.|Je vide *f poubelle*.|Ils vérifient *m chauffage*.|Elle soulève *m tapis*.|Nous posons *p cadres*.
Tu dessines *m salon*.|Il coupe *f haie*.|On installe *m miroir*.|Je descends *q chaises* au jardin.|Vous fermez *m portail* à clé.
Je plie *q serviettes*.|Nous testons *f sonnette*.|Elle frotte *m sol*.|Il allume *f lampe*.|Je dégage *m passage*.
On recouvre *m fauteuil*.|Vous remplacez *f poignée*.|Tu ranges *p outils*.|Je photographie *f vue*.|Elle décore *p murs* avec du papier.`)
const office = lines(`
m stylo pour signer le contrat|f agrafeuse pour les pages|p ciseaux pour ouvrir le paquet|m écran pour le cours|f clé pour le tiroir
m badge pour entrer dans le dépôt|p timbres pour le courrier|f lampe pour lire|m câble pour brancher le téléphone|f chaise pour la visiteuse
m fichier pour corriger le prix|q pochettes pour les factures|m carton pour le déménagement|m agenda pour fixer une date|f gomme pour effacer le trait
m casque pour écouter le message|f règle pour tracer|f imprimante pour les étiquettes|m mot de passe pour le site|p gants pour nettoyer la vitre
f souris pour cliquer sur une case|m calendrier pour les vacances|m plan pour trouver la salle|f adresse pour écrire au client|m classeur pour les contrats
m formulaire pour la demande|f affiche pour annoncer la fête|m téléphone pour appeler la banque|p crayons pour les élèves|f liste pour les présences
f photocopieuse pour doubler les documents|m scanner pour numériser trois documents signés|f boîte pour les clés|m traducteur pour la réunion|p sacs pour le papier
f échelle pour atteindre les cartons|f tablette pour la commande|m ordinateur pour la vidéo|m chargeur pour alimenter un portable|f photo pour la carte
m dictionnaire pour traduire une lettre|m cahier pour noter les heures|f étiquette pour le colis|q piles pour la télécommande|m micro pour annoncer les résultats
f feuille pour le brouillon|m tableau pour le planning|m feutre pour entourer la réponse|m outil pour monter le meuble|m reçu pour justifier un achat`)
const work = lines(`
accueillir le client|préparer la réunion|lire le contrat|vérifier les heures|rendre le badge
appeler le chef|finir le bilan|commander du papier|prévenir les collègues|changer de bureau
commencer le stage|laver les vitrines|partir en pause|envoyer le devis|décharger le camion
apprendre un métier|demander une avance|ouvrir le magasin|monter une équipe|imprimer le rapport
former un stagiaire|montrer la sortie|répondre au téléphone|livrer les courses|corriger une facture
passer un entretien|réparer le moteur|traduire le message|fermer la caisse|noter les présences
organiser un repas|essayer la machine|mettre une blouse|signer la feuille|visiter le dépôt
compter les cartons|prendre un jour de congé|rencontrer la direction|ranger le matériel|annuler un rendez-vous
chercher les clés|remplacer une collègue|porter un casque|remplir le rayon|écrire à la commune
distribuer les tâches|nettoyer le comptoir|recevoir le salaire|présenter le projet|couper le courant`)
const schoolThings = lines(`
mon classeur|la bibliothécaire|un test blanc|la professeure|une enveloppe
la secrétaire|le code du portail|mon partenaire|un stylo vert|le guide
le formulaire|le professeur|un crayon|la documentaliste|un banc
le concierge|la colle|mon voisin|le bouton d’appel|une infirmière
mon abonnement|la formatrice|le micro|le responsable|le modèle
le technicien|le numéro de salle|le directeur|une annonce|mon camarade
mes baskets|la surveillante|son horaire|le professeur de maths|mon sac
le maître de nage|un livre|ma tutrice|les résultats|la déléguée
le bon mot|la professeure de français|le corrigé|la secrétaire|le casier
le technicien|le site de réservation|le metteur en scène|un pot|le moniteur`)

export const home = [
  series(
    'logements',
    'Présentez une chose avec un ou une. Pour plusieurs choses, dites des.',
    'Présentez un logement ou une démarche.',
    homes,
    (s) =>
      determiner(s, indefinite, definite, 'Présentez cette chose pour la première fois. Utilisez un, une ou des.'),
  ),
  series(
    'a1-l04',
    'Dites le salon, la chambre ou les fenêtres. Devant une voyelle au singulier, dites l’entrée.',
    'Nommez une partie du logement.',
    rooms,
    (s) => determiner(s, definite, indefinite, 'On connaît déjà cet objet ou ce lieu. Utilisez le, la, l’ ou les.'),
  ),
  series(
    'adresse',
    'Je vois une maison. La maison est verte. La deuxième fois, utilisez le, la, l’ ou les.',
    'Décrivez ce que vous voyez en arrivant.',
    rooms,
    (s) => {
      const slot = s.split('*')[1],
        { n, name } = noun(slot)
      const notice = 'Voici ' + join(indefinite[n], name) + '. '
      const [, marked, wrong, other, from] = determiner(s, definite, indefinite, '')
      return task(
        notice + marked,
        [wrong, other],
        notice + from,
        'Changez le petit mot devant le nom dans la deuxième phrase.',
        notice + '« ' + from + ' » Comment reprendre le nom déjà présenté ?',
      )
    },
  ),
  series(
    'outilsBureau',
    'Dites « besoin de papier » ou « besoin d’un stylo ». Avant une voyelle, de devient d’.',
    'Faites une phrase avec avoir besoin.',
    office,
    (row, i) => {
      const { n, name } = noun(row)
      const a = ['d’un', 'd’une', 'de'][n]
      const errors = ['d’un', 'd’une', 'de'].filter((w) => a !== w)
      const start = [
        'J’ai',
        'Nous avons',
        'Elle a',
        'Vous avez',
        'Tu as',
        'Le stagiaire a',
        'La cheffe a',
        'Mes collègues ont',
        'La cliente a',
        'On a',
        'Les employés ont',
        'Le livreur a',
        'Ma collègue a',
      ][i % 13]
      const object = indefinite[n] + ' ' + name
      return task(
        start + ' besoin [' + a + '] ' + name + '.',
        errors,
        start + ' ' + object + '.',
        'Ajoutez « besoin » après le verbe.',
        'Matériel • ' + object + '. Comment exprimer le besoin avec « ' + start + ' » ?',
      )
    },
  ),
  series(
    'entreprise',
    'Je vais travailler. Nous allons travailler. Après aller, gardez le verbe à l’infinitif.',
    'Annoncez votre prochaine tâche.',
    work,
    (s, i) => {
      const row = conjugate('vais vas va allons allez vont', 'aller', s, i)
      row[5] = 'Annoncez le projet. Utilisez aller au présent.'
      return row
    },
  ),
  series(
    'materiel',
    'Pour une personne, demande « Qui ? ». Pour un objet, demande « Quoi ? ».',
    'Posez une question à un autre élève.',
    classTasks,
    (s, i) => {
      const human = i % 2 !== 0
      const item = schoolThings[i]
      const start = 'Pour ' + s + ', tu cherches '
      return task(
        start + '[' + (human ? 'qui' : 'quoi') + '] ?',
        [human ? 'quoi' : 'qui', 'quel'],
        start + item + '.',
        'Demandez ce qui remplace « ' + item + ' ».',
        'Tu dois ' + s + '. Comment demander ' + (human ? 'le nom de la personne' : 'le nom de l’objet') + ' ?',
        human ? 'Une personne' : 'Un objet',
      )
    },
  ),
]
