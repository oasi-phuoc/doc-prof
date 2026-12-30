import { makeBank, type ExerciseCase } from '../model'
import { cap, vowel } from '../a1/support'

// Chaque ligne décrit une situation. La barre sépare le sujet, l’infinitif, le verbe
// et les compléments. Le signe + indique que le pronom précède l’infinitif.
// Au passé composé, le pronom se place avant l’auxiliaire. On conserve la
// négation dans le groupe à écrire pour travailler l’ordre des mots.
const salsa = `
au studio|Je|découvrir|découvre|la salsa
sur la piste|Tu|suivre|suis|le rythme
à la répétition|On|essayer|a essayé|une figure en couple
au vestiaire|Nous|laisser|ne laissons pas|nos sacs
au club|Vous|venir|pouvez+venir|sans partenaire
devant la scène|Elles|attendre|ont attendu|la chanteuse
à la buvette|Je|commander|commande|un verre de jus
dans la cour|On|danser|ne danse pas|pieds nus
au bal|Il|retrouver|a retrouvé|ses voisins
à la salle communale|Vous|fêter|allez+fêter|la fin du cours
au premier rang|Nous|observer|observons|les pas du professeur
dans le couloir|Elle|changer|ne change pas|de chaussures
à la fête|Tu|présenter|vas+présenter|le professeur
près du miroir|Je|corriger|corrige|ma posture
au parc|Ils|organiser|ont organisé|un spectacle
à l’accueil|Tu|payer|peux+payer|le cours
à la fontaine|Nous|boire|avons bu|de l’eau
dans le petit groupe|Elle|progresser|progresse|vite
sur le parquet|Vous|glisser|ne glissez plus|avec ces chaussures
au fond de la salle|On|voir|ne voit pas|la scène
au cours du soir|Je|rencontrer|ai rencontré|des débutants
chez lui|Il|répéter|répète|les tours
au guichet|Nous|acheter|pouvons+acheter|les billets
près des enceintes|Tu|entendre|entends|mieux la musique
à l’atelier|On|apprendre|a appris|à compter les temps
dans le cercle|Je|guider|vais+guider|mon ami
sur la place|Nous|inviter|invitons|les passants à danser
au festival|Elles|gagner|ont gagné|un prix
à la soirée|Vous|venir|ne venez pas|en couple
sous la tente|On|continuer|peut+continuer|malgré la pluie
au cours privé|Il|préparer|a préparé|une surprise
près de la fenêtre|Je|respirer|respire|mieux
à la gare|Ils|prendre|vont+prendre|la navette du bal
au concours|Tu|porter|ne portes plus|ton ancien numéro
sur le balcon|Elle|filmer|a filmé|les danseurs
dans le hall|Nous|afficher|avons affiché|le programme
au centre sportif|Je|louer|peux+louer|un casier
au théâtre|On|applaudir|applaudit|les musiciens
à la boutique|Elle|choisir|va+choisir|une robe de danse
dans le bus|Ils|écouter|écoutent|un morceau de salsa
au local|Vous|monter|ne montez pas|le son
à la démonstration|Je|participer|participe|pour la première fois
sur la terrasse|Elles|discuter|ont discuté|avec le guitariste
près de la porte|Tu|accueillir|accueilles|les nouveaux
au concert|Nous|chanter|allons+chanter|ensemble
à la caisse|On|donner|donne|son nom
devant le public|Il|répéter|ne répète pas|les mouvements difficiles
dans le jardin|Je|prendre|ai pris|une photo du groupe
à la sortie|Vous|recevoir|recevez|un diplôme
à l’école|Elle|enseigner|va+enseigner|le pas de base`

const langues = `
au café|Je|parler|parle|français avec mes voisins
à la bibliothèque|On|lire|peut+lire|le journal
à la table ronde|Nous|comparer|avons comparé|nos langues
au comptoir|Tu|demander|demandes|une tasse de thé
dans la salle bleue|Elles|échanger|ont échangé|leurs adresses
dans le jardin|Il|raconter|va+raconter|son voyage
à l’entrée|Vous|écrire|écrivez|votre prénom
près du tableau|Je|noter|ai noté|un verbe utile
au centre de quartier|On|accueillir|accueille|les familles
à la garderie|Elle|laisser|ne laisse plus|son fils
sur la terrasse|Tu|commander|as commandé|une tisane
dans le groupe débutant|Nous|parler|ne parlons pas|trop vite
au coin lecture|Je|feuilleter|feuillette|un magazine
au marché|On|réviser|va+réviser|les nombres
à la poste|Ils|apprendre|ont appris|à envoyer un colis
sur le banc|Elle|corriger|corrige|ma lettre
à la réunion|Je|proposer|voudrais+proposer|une sortie
à la cafétéria|Vous|partager|avez partagé|un repas
dans la cuisine|On|traduire|traduit|une recette
au musée|Tu|décrire|peux+décrire|une image
au kiosque|Nous|distribuer|ne distribuons plus|de cartes
dans le quartier|Elle|rencontrer|a rencontré|des voisins italiens
à la maison de la culture|Ils|organiser|vont+organiser|un débat
au cinéma|On|regarder|regarde|un film suisse
à l’atelier|Je|fabriquer|ai fabriqué|un jeu de société
dans le parc|Vous|préparer|préparez|un pique-nique
au club|Nous|jouer|jouons|aux devinettes
près du piano|Tu|apprendre|vas+apprendre|une chanson
à la librairie|Elle|présenter|a présenté|un livre bilingue
au restaurant|Je|réserver|ne réserve pas|de table le lundi
dans le train|On|réviser|révise|les mots de la semaine
au bureau|Vous|imprimer|pouvez+imprimer|le calendrier
à la fête des langues|Elles|donner|ont donné|un petit concert
à la permanence|Il|expliquer|explique|un courrier difficile
au salon|Je|lire|vais+lire|un conte
au centre-ville|Nous|photographier|avons photographié|les noms de rues
au coin des enfants|On|dessiner|dessine|les animaux
en classe|Tu|lire|ne lis pas|tes notes
au cours du lundi|Elle|poser|pose|beaucoup de questions
au stand de la commune|Je|prendre|peux+prendre|une brochure
à la ludothèque|On|emprunter|a emprunté|un jeu de cartes
à la gare|Vous|indiquer|indiquez|un itinéraire
au laboratoire de langues|Il|enregistrer|va+enregistrer|une histoire
au bord du lac|Elles|parler|parlent|de leurs loisirs
au foyer|Nous|fêter|avons fêté|un anniversaire
dans le bus|Tu|rencontrer|as rencontré|un interprète
au guichet|Je|demander|ne demande plus|les horaires
à la sortie|On|fixer|fixe|la prochaine rencontre
près de la cheminée|Vous|échanger|allez+échanger|des souvenirs
au chalet|Elle|animer|anime|une discussion sur le jardinage`

const metiers = `
métiers|Je|découvrir|ai découvert|deux|au salon
entreprises|Tu|contacter|contactes|trois|par semaine
stage|Il|chercher|cherche|un|pour cet été
offres|Nous|comparer|allons+comparer|cinq|sur le site
salons|Vous|visiter|avez visité|plusieurs|avec un guide
candidatures|Elles|envoyer|ont envoyé|deux|avant midi
ateliers|On|organiser|peut+organiser|trois|pour les jeunes
conseil|Je|demander|demande|un|à ma cheffe
références|Elle|donner|donne|deux|dans son CV
certificats|Tu|présenter|vas+présenter|plusieurs|au directeur
postes|Le garage|proposer|propose|deux|en mécanique
lettres|Nous|écrire|avons écrit|trois|à la main
adresse|Vous|noter|notez|une|dans votre agenda
témoignages|Ils|lire|ont lu|cinq|sur ce forum
examens|Je|préparer|prépare|plusieurs|en candidat libre
formation|Mon voisin|suivre|voudrait+suivre|une|à distance
entretiens|Tu|passer|as passé|trois|dans la même journée
jour de congé|Elle|prendre|prend|un|avant son stage
contrats|On|signer|va+signer|cinq|pour la saison
documents|Je|traduire|ai traduit|plusieurs|en allemand
annonces|Nous|afficher|affichons|deux|dans le hall
dossiers|Le conseiller|vérifier|a vérifié|trois|avec le candidat
rendez-vous|Vous|fixer|pouvez+fixer|un|par téléphone
journées de découverte|Elles|réserver|réservent|deux|en automne
candidats|Le magasin|engager|engage|plusieurs|sans expérience
compétences|Je|développer|ai développé|deux|grâce au bénévolat
outils|Il|acheter|va+acheter|trois|pour son atelier
portraits de professionnels|Tu|regarder|regardes|quatre|avec ta classe
places de stage|On|créer|a créé|cinq|dans le canton
langues|Je|parler|parle|plusieurs|au travail
plans|Nous|dessiner|avons dessiné|deux|sur ordinateur
écoles|Vous|appeler|appelez|trois|pour connaître les prix
machine|Elle|essayer|va+essayer|une|à l’atelier de couture
employeurs|Ils|rencontrer|ont rencontré|cinq|au stand
demandes|Je|déposer|dépose|plusieurs|au guichet
projets|Tu|décrire|peux+décrire|deux|pendant l’entretien
diplômes|Il|apporter|apporte|trois|dans son dossier
réponse|Nous|attendre|attendons|une|avant de décider
tests|Vous|réussir|avez réussi|deux|du premier coup
collègues|On|interroger|voudrait+interroger|plusieurs|sur leur parcours
orientations|La conseillère|suggérer|suggère|deux|après le bilan
séances|Je|suivre|vais+suivre|trois|en groupe
exemple|Elle|citer|a cité|un|pour expliquer son parcours
questions|Tu|préparer|prépares|cinq|pour la visite
spécialités|Le centre|enseigner|enseigne|plusieurs|en alternance
possibilités|Nous|étudier|allons+étudier|deux|avec le conseiller
visites|Vous|prévoir|avez prévu|trois|dans les ateliers
journée de travail|Ils|observer|observent|une|avant de choisir
choix|Je|garder|garde|deux|en réserve
équipes|Le chef|former|a formé|plusieurs|pour le nouveau chantier`

const cours = `
cours|Je|suivre|suis|deux|le jeudi soir
cahiers|Tu|remplir|as rempli|trois|ce semestre
exercice|Elle|terminer|va+terminer|un|avant la pause
chapitres|Nous|réviser|révisons|cinq|à voix haute
leçons|Vous|manquer|avez manqué|plusieurs|à cause du travail
textes|Ils|corriger|corrigent|deux|en petits groupes
mots|On|apprendre|apprend|trois|chaque soir
pages|Je|relire|peux+relire|quatre|dans le train
vidéo|La classe|regarder|a regardé|une|sur le graphisme
questions|Tu|poser|poses|plusieurs|en fin de séance
dictionnaires|Le prof|prêter|a prêté|deux|aux débutants
pauses|Nous|faire|faisons|deux|par soirée
devoirs|Vous|rendre|allez+rendre|quatre|lundi
tests|Elles|passer|ont passé|cinq|sur ordinateur
livre|Je|commander|voudrais+commander|un|pour la rentrée
bus|Il|prendre|prend|deux|pour venir en cours
heures|Tu|réserver|as réservé|trois|à la bibliothèque
feuilles|Elle|imprimer|imprime|quatre|en couleur
date|On|retenir|va+retenir|une|pour l’examen
modules|Je|valider|ai validé|plusieurs|cette année
places|Nous|garder|gardons|deux|au premier rang
inscriptions|Le centre|confirmer|a confirmé|trois|par courriel
réduction|Vous|obtenir|pouvez+obtenir|une|avec votre carte
nuits d’hôtel|Ils|réserver|réservent|cinq|près du centre
groupes|La formatrice|accompagner|accompagne|plusieurs|à distance
messages|Je|recevoir|ai reçu|deux|après le cours
fiches|Tu|classer|classes|trois|par thème
chaises|Il|ranger|va+ranger|quatre|contre le mur
salles|On|ouvrir|a ouvert|cinq|au sous-sol
absence|Je|justifier|dois+justifier|une|avec un certificat
règles|Nous|appliquer|appliquons|deux|dans ce texte
dialogues|Vous|jouer|avez joué|trois|devant la classe
erreurs|Elle|repérer|repère|quatre|dans sa lettre
crayons|Ils|distribuer|vont+distribuer|cinq|à chaque table
copies|Je|rendre|rends|plusieurs|à la prof
formulaires|Tu|signer|as signé|deux|pour le stage
bilans|Le professeur|préparer|prépare|trois|avant les vacances
objectifs|Nous|fixer|allons+fixer|quatre|pour ce mois
adresses|Vous|échanger|avez échangé|cinq|pendant la pause
affiches|On|accrocher|accroche|plusieurs|dans le couloir
ateliers|La bibliothèque|proposer|propose|deux|en hiver
exposé|Je|préparer|vais+préparer|un|sur mon quartier
cartes|Elle|découper|a découpé|quatre|pour le jeu
tableaux|Tu|compléter|complètes|cinq|sans aide
dossiers|La secrétaire|recevoir|reçoit|plusieurs|par jour
ordinateurs|Nous|allumer|avons allumé|deux|au début du cours
phrases|Vous|traduire|pouvez+traduire|trois|en espagnol
dessins|Ils|choisir|ont choisi|quatre|pour leur affiche
calculs|Je|vérifier|vérifie|cinq|avec ma voisine
attestations|Le directeur|remettre|va+remettre|plusieurs|à la cérémonie`

function subject(who: string, verb: string) {
  return who === 'Je' && (vowel(verb) || verb.startsWith('y ')) ? 'J’' + verb : who + ' ' + verb
}

// Les quatre séries partagent les règles de placement. Le lieu, la quantité,
// le temps et l’action sont choisis dans le contexte de chaque sous-thème.
function reprise(line: string, pronom: 'y' | 'en', question: string): ExerciseCase {
  const [noun, who, verb, group, element, detail] = line.split('|')
  const lieu = pronom === 'y'
  const [modal, infinitif] = group.split('+')
  const [first, second, last] = group.split(' ')
  const negative = first === 'ne'
  const source = subject(who,group.replace('+',' ')) + ' ' + element + ' ' + noun + (lieu ? '' : ' ' + detail) + '.'
  const correct = infinitif ? modal + ' ' + pronom + ' ' + infinitif
    : negative ? 'n’y ' + second + ' ' + last : pronom + ' ' + group
  const misplaced = infinitif ? modal + ' ' + infinitif + ' ' + pronom
    : negative ? 'ne ' + second + ' ' + last + ' y'
    : second ? first + ' ' + pronom + ' ' + second : first + ' ' + pronom
  const confusion = correct.replace(lieu ? 'y' : 'en', lieu ? 'en' : 'y')
  const form = (s:string) => (who === 'Je' ? subject(who,s) : s) + (lieu ? '' : ' ' + element)
  const marked = (who === 'Je' ? '' : who + ' ') + '[' + form(correct) + '] ' + (lieu ? element : detail) + '.'
  const position = infinitif ? 'devant l’infinitif « ' + infinitif + ' »'
    : negative ? 'entre « n’ » et « ' + second + ' »'
    : (second ? 'devant l’auxiliaire' : 'avant le verbe') + ' « ' + first + ' »'
  const reason = (lieu ? 'Y' : 'En') + ' reprend « ' + noun + ' » ' + position + '.' +
    (lieu ? '' : ' Gardez « ' + element + ' » après le verbe.')
  const change = lieu ? 'Remplacez « ' + noun + ' » par y.' : 'Reprenez « ' + noun + ' » avec en. Gardez la quantité.'
  const instruction = infinitif ? modal + ' + ' + verb : negative ? verb + ' (ne … ' + last + ')'
    : verb + (second ? ' au passé composé' : ' au présent')
  const cue = (lieu ? 'Lieu' : 'À compter') + ' · ' + noun + '. Sujet · ' + who + '. ' +
    cap(instruction) + ' · ' + element + (lieu ? '' : ' · ' + detail) + '. ' + question
  return [cue, marked, form(misplaced), form(confusion), source, change, source, reason]
}

const lieu = 'Placez y devant le verbe qui indique ce qu’on fait dans ce lieu. J’y danse. Je n’y danse pas. J’y ai dansé. Je vais y danser.'
const quantite = 'En remplace ce que vous comptez. Gardez la quantité après le verbe. J’en cherche une. J’en ai trouvé deux. Je vais en choisir trois.'
export const reprises = [
  makeBank('salsaA2',lieu,'Utilisez y à la place du lieu.',
    salsa.trim().split('\n').map(row=>reprise(row,'y','Que dites-vous aux danseurs ?')),2),
  makeBank('a2-l07',lieu,'Reprenez le lieu avec y. Gardez le sujet indiqué.',
    langues.trim().split('\n').map(row=>reprise(row,'y','Que racontez-vous au groupe ?')),2),
  makeBank('orientationA2',quantite,'Utilisez en et gardez la quantité.',
    metiers.trim().split('\n').map(row=>reprise(row,'en','Que notez-vous dans le bilan ?')),2),
  makeBank('a2-l20',quantite,'Donnez la quantité dans une phrase avec en.',
    cours.trim().split('\n').map(row=>reprise(row,'en','Que dites-vous à la classe ?')),2),
]
