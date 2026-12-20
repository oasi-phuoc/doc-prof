import type { GrammarBank } from './types'

// Ces séries utilisent notamment des images et des étiquettes à déplacer.
// Conserver le lien entre le geste, les mots et le corrigé. Chaque situation
// précise pourquoi la personne agit ou quelle décision elle doit prendre.
const scenes: Record<string, string> = {
  'i7-curriculum-pdf-bilan-complements': `
Il manque une signature|Je demande un congé|Ma carte de travail est prête|Le chef garde les originaux|Le contrat est confidentiel
Un exercice pose problème|La classe organise un voyage|Le cours va commencer|Un camarade veut écrire|Les résultats restent secrets
Une amie hésite sur la date|La musique risque de déranger|On fête un mariage|Les lettres sont prêtes à partir|La soirée est une surprise
Un concert est annoncé|Je cherche un roman facile|Je dois rendre un film|Le club organise un échange|La date doit encore changer
Un client demande son chemin|Je change de service|Je participe à un cours de secours|On contrôle les entrées|Mon adresse est privée
Un produit a disparu|Je demande une réduction|Je veux des fruits frais|On prépare une compote|Le cadeau est caché dedans
Je rends le logement|Le chauffage est en panne|Je viens chercher un colis|Les casiers sont sans nom|Une clé manque encore
Un groupe cherche la visite guidée|Une salle est fermée|Je veux voir une statue|Une famille demande des informations|Le programme est provisoire
Je veux une place en crèche|Un formulaire est difficile|Je dois signer le registre|Deux familles veulent partir|Le document contient des données privées
Je prépare mon bilan|Une machine arrive demain|Je veux essayer un métier|On démarre une formation|La correction est en cours
`,
  'i5-curriculum-quotidien-ordre-coi': `
Lina fête son anniversaire|Elle avait besoin du manuel lundi|Elle lira pendant les vacances|Son train arrive dans un instant|Je cherche un cadeau pour ma sœur
Le contrôle commence|Mon ticket a déjà été vérifié|La prochaine vérification aura lieu à Brigue|Le contrôleur arrive à mon siège|Je souhaite faire valider le trajet
La pause se termine|Les corrections sont finies|Les camarades partiront en stage|Ils attendent devant ma table|Je souhaite libérer mon bureau
Le jus est servi sans verre|Ma demande est faite|Je commanderai au dessert|La serveuse arrive à notre table|Il manque un verre pour mon ami
Le bâtiment a deux entrées|Les collègues ont trouvé le local|La prochaine visite aura lieu jeudi|Le groupe vient de descendre du bus|Personne ne connaît le raccourci
Mon service se termine|Le bâtiment est déjà fermé|Je partirai en vacances lundi|La responsable tend la main|Je ne veux pas garder la clé chez moi
Les clientes font une tarte|Le prix est déjà sur le sac|Le marché ouvrira demain|La balance est libre|Je souhaite vérifier le poids du panier
Nous préparons une fête|Le comité a reçu mon idée|Je consulterai le calendrier demain|La réunion commence|Il nous faut un accord avant vendredi
Ma sœur habite loin|Le courrier est parti hier|Son anniversaire sera en mars|Je suis devant la boîte jaune|Je souhaite annoncer une naissance
Les invités passent à table|Les bols sont déjà pleins|Le repas commencera après la visite|Le potage est chaud|Je souhaite réchauffer mes amis
`,
  'f9-curriculum-quotidien-bon-bien': `
Je découvre le pain de seigle|Le client cherche un pain qui se garde|Le boulanger a changé de farine|Le vendeur reconnaît le pain frais|Cette tranche convient au fromage
La soupe contient des herbes du jardin|Le cuisinier montre sa recette|Le sel est mieux dosé|Le stagiaire ne brûle plus les légumes|Le repas des enfants est prêt
On goûte la compote sans sucre|La vendeuse vérifie le poids du sachet|Les pommes sont enfin mûres|Le vendeur règle la balance|Les fruits du gâteau sont prêts
Je mange une tartine au miel|Le grille-pain demande un réglage|On a changé de confiture|Les tranches ne brûlent plus|Le pain reste tendre au centre
Je découvre un plat épicé|La sauce doit rester légère|On a remplacé le beurre par de l’huile|Le mélange est plus régulier|Il ne reste plus de morceaux
Le jus vient du verger|Le stand propose une citronnade|Les fruits sont plus frais|Le nouveau presse-citron est efficace|Chaque citron donne tout son jus
La salade vient du potager|La terre colle aux feuilles|La sauce contient moins de vinaigre|La cuisinière vérifie chaque feuille|Il ne reste plus de sable
Je goûte un sandwich au fromage|Les parts sont toutes égales|Le pain sort du four|Le couteau a été changé|La taille convient aux enfants
Les feuilles viennent du Maroc|Le client demande une tasse légère|Le temps de préparation a changé|Le serveur ne renverse plus une goutte|La tasse arrive à la bonne température
La tarte contient des poires|Le four chauffe très vite|Le dessert est moins sec|La minuterie aide le pâtissier|Le fond de tarte est doré
`,
  'j1-curriculum-progressive-phases-action': `
Le signal vient de passer au vert|Les roues tournent lentement|Le quai est vide
La feuille est dans le bac|Les premières rues apparaissent sur la feuille|Le plan est prêt à distribuer
La sonnerie retentit|Une partie du groupe est encore dehors|La classe est au complet
La clé est dans la serrure|La porte bouge doucement|Le passage est libre
Le concert commence bientôt|On entend les essais de voix|Le son est clair maintenant
Les bols sont sur la table|La louche passe du pot aux bols|Le dernier bol est plein
La file arrive devant la caisse|Le terminal lit une carte|Les tickets sont dans les sacs
Le bus approche de son arrêt|Amir monte les marches|Il est déjà assis près du chauffeur
La fête est finie|Les chaises sont empilées une à une|La salle est prête pour demain
La cheffe lève les bras|Le public écoute la musique|Les spectateurs applaudissent
Maya cherche le bouton|Une lumière apparaît sur le mur|On voit la première image
Le train ouvre ses portes|Les bagages passent par la porte|Les amis cherchent leurs sièges
Le dossier est ouvert devant elle|Le téléphone sonne chez le candidat|Le candidat rappelle le bureau
Le feu va passer au vert|Le groupe est au milieu du passage|La classe arrive sur le trottoir opposé
Le sportif prend son verre|Le niveau de l’eau baisse|Il repose le verre vide
Lina entre dans la maison|Une manche est encore sur son bras|Le manteau est sur la chaise
Le chantier va commencer|La moitié de la rue est protégée|La route est maintenant fermée
`,
  'e3-curriculum-progressive-temps-necessaire-duree': `
Je tiens un stand au marché|Le goûter est prêt à temps
La fête commence par le montage|Le stand doit ouvrir à midi
Le vélo fait un bruit étrange|La course va commencer
Nina utilise un reste de peinture|Le meuble doit être prêt pour la vente
Vous aidez à la bibliothèque|La classe doit retrouver tous ses livres
Le cours de dessin se termine|Le groupe doit partir avec les affiches
La pluie nous garde au chalet|Le dernier morceau est difficile à placer
Sami répète avec un ami|Le concert commence ce soir
Lina retrouve des souvenirs|Il faut envoyer un album à la famille
Le chef montre les gestes aux élèves|La première commande est arrivée
Amir suit un cours de dessin|Le client attend une copie
Nous aidons une association|Le camion arrive pour le départ
La couture est son loisir|Elle veut offrir le sac à sa fille
La neige tombe encore|Une ambulance doit entrer
Le repas vient de finir|Les danseurs ont besoin de toute la salle
On travaille l’écriture en musique|Chacun doit avoir le texte avant le spectacle
Mina fait un essai au crayon|Le guide doit montrer le chemin au groupe
Nora apprend à utiliser le couteau|La pâte à tarte est déjà prête
La récréation se termine|L’école ouvre au public
Je prépare ma comptabilité|Il faut joindre les justificatifs au dossier
Les vacances sont réservées|Un renfort est prévu pour l’hiver
Je dépose mes bagages|Le départ à l’étranger est organisé
Nous installons une équipe provisoire|Mon vélo est chez le réparateur
La commune prévient les habitants|Une famille attend son nouveau logement
Une élève découvre un métier|Le séjour scolaire est prévu
`,
  'i1-curriculum-progressive-mise-en-relief': `
Le responsable veut remercier la personne|Il manque un document pour la soirée
Les parents cherchent les organisatrices|Le groupe veut connaître le prochain projet
Un voyageur cherche qui fait le contrôle|Le public doit préparer le bon document
Quelqu’un peut aider en cas de chute|Une chose manque pour la sécurité du groupe
Les collègues cherchent qui reste après la fête|On prépare le local pour le cours de demain
Qui donne accès au bâtiment|Un camion doit passer par une entrée large
Un visiteur veut savoir qui peut l’aider|Les familles cherchent comment se repérer
Le comité veut connaître le nom de la personne qui crée le dessin|Une route est fermée cette année
Qui s’occupe du nettoyage après la peinture|Le matériel doit resservir demain
Les parents laissent une décision au groupe|Il reste à décider de l’activité de la pause
Qui passe à la boulangerie|Il manque quelque chose pour les sandwichs
Le bureau demande le nom de la personne inscrite|Il faut envoyer le bon papier
Qui prépare le trajet du groupe|Un train est supprimé
On cherche qui a résolu le problème|La porte était bloquée
Qui appelle le restaurant|Le groupe veut manger ensemble
Une cliente cherche la personne qui passe la commande|Il manque des titres pour le club de lecture
Je pars en vacances et je cherche de l’aide|Le soleil sèche les plantes sur le balcon
Qui s’occupe de l’entrée du repas|Le serveur veut présenter la spécialité
Qui commence le travail en groupe|Les enfants veulent voir le début du projet
Les parents attendent de savoir qui va parler|La classe veut connaître ses notes
Qui donne son accord pour le voyage|Il manque un papier signé
Une personne donne des nouvelles à tout le groupe|Le téléphone indique une nouvelle arrivée
Qui prépare la salle pour la réunion|Il faut libérer le passage
Qui vérifie la capacité de la salle|On veut éviter de vendre trop de billets
Qui part sans voiture|Les voyageurs doivent choisir un départ
`,
  'd2-curriculum-progressive-pronominaux-reciproques': `
Ils ont perdu le groupe|Nous préparons une fête secrète
Les deux voisines arrivent à la piscine|Nous nous retrouvons au spectacle
Le repas a lieu dans le jardin|Nous préparons la classe pour un examen
Les amies comparent leurs horaires|Nous faisons le point sur les courses
Ils échangent des recettes|Nous racontons nos semaines de stage
Les deux élèves rentrent ensemble|Nous voulons demander conseil au professeur
Les deux élèves ne sont pas du même avis|Nous cherchons une idée commune
La réunion a été un succès|Nous avons fini le repas du quartier
Les deux familles célèbrent une naissance|Nous organisons un anniversaire
Ils testent leurs chaussures|Nous choisissons le bon rythme
Ils rendent des livres|Nous allons écouter une histoire
Les amis discutent du devoir|Nous décidons du jour de la sortie
La visite a changé de date|Nous confirmons nos commandes
Les deux amis font équipe|Nous remplaçons un joueur malade
Le groupe partage une table|Nous comparons les menus
Le jury vient de partir|Nous présentons notre premier projet
Les amis comparent leurs voyages|Nous préparons un album
Un concours de peinture est annoncé|Nous inventons des personnages
Ils préparent un exposé sur les animaux|Nous découvrons deux auteurs
Les familles partagent leurs souvenirs|Nous imaginons la fin du conte
Le jeu commence par une devinette|Nous vérifions nos connaissances
Les amies ont été malades|Nous habitons loin depuis un an
Les deux amis cherchent un restaurant|Nous voulons faire une promenade
Les amis se retrouvent pour Noël|Nous fêtons nos réussites
Ils ont un projet en commun|Nous préparons une surprise pour la classe
`,
}

const contexts = new Map(
  Object.entries(scenes).map(([key, rows]) => [
    'gram-ex-' + key,
    rows
      .trim()
      .split(/[|\n]/)
      .map((line) => line + (/^(Qui |Quel )/.test(line) ? ' ?' : '.')),
  ]),
)

export function contextualA2(bank: GrammarBank): GrammarBank {
  if (bank.level !== 'A2') return bank
  const cues = contexts.get(bank.activityId)
  if (!cues) return bank
  if (cues.length !== bank.units.length) throw Error('Vérifier les situations de ' + bank.activityId)
  return {
    ...bank,
    revision: bank.revision + '-situations-1',
    units: bank.units.map((u, i) => ({
      ...u,
      id: u.id + '-s1',
      cue: [cues[i], u.cue].filter(Boolean).join(' '),
    })),
  }
}
