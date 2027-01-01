import { lines } from '../a1/support'
import { agreement, makeBank, type ExerciseCase } from '../model'

// La question situe le second événement. L’élève revient sur le fait
// antérieur en partant d’un récit au passé composé.
const recits = lines(`
Pourquoi le photographe a-t-il raté le début de la fête ?/Il [a pris] le bus dans le mauvais sens./prendre
Comment connaissiez-vous déjà la chanson de la chorale ?/Nous [avons appris] les paroles à l’école primaire./apprendre
Pourquoi la cour était-elle vide sur la photo ?/Les élèves [sont rentrés] en classe avant la sonnerie./rentrer
D’où venait le grand drapeau du spectacle ?/Ma tante [a cousu] ensemble les foulards de notre classe./coudre
Pourquoi les invités ont-ils applaudi dès votre arrivée ?/Mon équipe et moi [avons gagné] le tournoi de l’école./gagner
Comment le concierge a-t-il retrouvé votre appareil photo ?/J’[ai gravé] mon nom sous le boîtier./graver
Pourquoi Manon a-t-elle manqué la photo de groupe ?/Elle [est partie] plus tôt pour un concours de danse./partir
Grâce à quoi vos camarades ont-ils reconnu votre visage ?/J’[ai gardé] mes lunettes rondes pendant dix ans./garder
Quelle surprise attendait les parents au fond du préau ?/Les apprenties [ont monté] un petit studio de photo./monter
Pourquoi la fête a-t-elle commencé à l’intérieur ?/Un orage [a inondé] le terrain de sport./inonder
Pourquoi retrouvait-on vos deux noms au dos du portrait ?/Toi et moi [avons partagé] le premier prix./partager
Qui occupait le premier rang quand le rideau s’est levé ?/Mes grands-parents [sont arrivés] une heure en avance./arriver
Pourquoi n’avez-vous rien pu projeter ce soir-là ?/Tu [as laissé] le câble du projecteur à la maison./laisser
Comment la directrice a-t-elle trouvé le lieu du bal ?/Des anciens [ont conseillé] la salle du quartier./conseiller
Pourquoi l’album de classe était-il incomplet ?/Un élève [a découpé] son portrait aux ciseaux./découper
À votre retour, où étaient les danseuses de la fête ?/Elles [sont montées] sur scène pour le final./monter
Pourquoi étiez-vous sensible à cette image du camp ?/J’[ai rencontré] mon meilleur ami sous cette tente./rencontrer
Que faisaient ces lanternes au-dessus du buffet ?/Vous [avez décoré] la cantine pour le repas des anciens./décorer
Pourquoi tout le monde connaissait-il votre histoire ?/Le journal scolaire [a publié] mon récit au printemps./publier
Comment avez-vous localisé le chalet de la photo ?/Notre maîtresse [a noté] le village sur une enveloppe./noter
À l’ouverture des portes, pourquoi la scène était-elle dans le noir ?/Les techniciens [ont coupé] le courant par précaution./couper
Pourquoi teniez-vous à ce vieil appareil ?/Mon frère [a offert] son premier appareil à notre école./offrir
Pourquoi vos amis ont-ils reçu deux invitations ?/Nous [avons envoyé] une seconde carte par erreur./envoyer
Pourquoi la chorale chantait-elle sans soliste ?/La chanteuse [est tombée] malade la veille du concert./tomber
Comment avez-vous pu revoir le spectacle trente ans après ?/Un parent [a filmé] la représentation depuis le balcon./filmer
Pourquoi ces photos ont-elles survécu au déménagement ?/Tu [as rangé] les tirages dans une boîte en métal./ranger
Pourquoi Ana figurait-elle deux fois sur le panorama ?/Elle [a couru] derrière le photographe entre les deux prises./courir
Pourquoi a-t-on arrêté la projection au milieu du film ?/Une élève [a découvert] un faux contact dans la prise./découvrir
Quel détail a permis de dater la remise des prix ?/On [a accroché] le calendrier de juin près du tableau./accrocher
Comment les élèves ont-ils pu lire vos anciens textes ?/Vous [avez donné] vos cahiers aux archives du collège./donner
Pourquoi le buffet était-il fermé à votre arrivée ?/Les bénévoles [ont vendu] la dernière part de tarte à midi./vendre
Pourquoi reconnaissiez-vous le lac sur cette diapositive ?/Nous [avons campé] sur cette rive avec notre professeur./camper
Pourquoi votre classe a-t-elle pu acheter un appareil neuf ?/La vente de gâteaux [a rapporté] assez d’argent./rapporter
Où était Tom quand les anciens ont pris la pose ?/Tom [est retourné] au vestiaire chercher son chapeau./retourner
Pourquoi les photos de votre sortie étaient-elles toutes bleues ?/J’[ai oublié] un filtre sur mon objectif./oublier
À votre arrivée, pourquoi les fenêtres étaient-elles grandes ouvertes ?/Les peintres [ont terminé] la fresque du couloir la veille./terminer
Pourquoi le jury a-t-il hésité à choisir votre affiche ?/Deux groupes [ont proposé] la même image de l’école./proposer
Quelle découverte a changé votre récit de la fête ?/Une amie [a retrouvé] le programme original au grenier./retrouver
Pourquoi l’institutrice portait-elle une couronne sur le cliché ?/On [a élu] notre institutrice reine du bal./élire
Pourquoi les enfants riaient-ils au moment de la photo ?/Tu [as imité] le cri du coq juste avant le déclic./imiter
Pourquoi les enfants ont-ils chanté sans accompagnement ?/Le piano [est resté] dans une salle fermée à clé./rester
Comment avez-vous retrouvé votre correspondante sur le portrait ?/Elle [a décrit] sa robe à pois dans une lettre./décrire
Pourquoi n’y avait-il plus de place pour vos photos ?/Vous [avez rempli] la carte mémoire avec des vidéos./remplir
Comment les absents ont-ils suivi la cérémonie à distance ?/Le club vidéo [a prévu] une diffusion en direct./prévoir
Pourquoi les invités devaient-ils trouver une clé dans le gymnase ?/Les organisateurs [ont caché] un cadeau dans un coffre./cacher
Quelle odeur vous a rappelé les fêtes de votre enfance ?/Ma mère [a préparé] les beignets de mon ancienne école./préparer
Pourquoi la fanfare a-t-elle changé de trajet ?/Une barrière [est apparue] devant le portail principal./apparaître
Pourquoi les deux gagnantes étaient-elles absentes du podium ?/Elles [sont allées] remercier leur entraîneuse dans les tribunes./aller
Comment les parents ont-ils pu voir les dessins dans la rue ?/Nous [avons suspendu] les œuvres aux grilles du collège./suspendre
Pourquoi la dernière photo du bal était-elle floue ?/Le trépied [a glissé] sur le parquet ciré./glisser
`).map((row): ExerciseCase => {
  const [question, phrase, verb] = row.split('/')
  const [segment, past, part] = phrase.match(/\[(\S+) (.+?)\]/)!
  const forms: Record<string, string> = {
    ai:'avais', as:'avais', a:'avait', avons:'avions', avez:'aviez', ont:'avaient',
    est:'était', sont:'étaient',
  }
  const aux = forms[past]
  const alternative = aux === 'était' ? 'étaient' : aux === 'étaient' ? 'était' : aux === 'avait' ? 'avaient' : 'avait'
  const answer = aux + ' ' + part
  return [question, phrase.replace(segment, '[' + answer + ']'), past + ' ' + part, alternative + ' ' + part,
    phrase.replace(segment, past + ' ' + part), 'Racontez ce fait antérieur au plus-que-parfait.', verb,
    'Le plus-que-parfait marque le fait antérieur. Remplacez « ' + past + ' » par « ' + aux + ' » et gardez « ' + part + ' ».']
})

// Les indications sur le complément direct sont présentes dans la phrase,
// même si celle-ci est tirée seule pour l’exercice de correction.
const album = agreement(lines(`
Quel souvenir gardez-vous du bal ?/La valse que nous avons [dansée] a ouvert la soirée./danser/dansé/la valse
Où avez-vous rangé vos tirages ?/J’ai [glissé] les photos sous la couverture du livre./glisser/glissé
Quel détail vous aide à reconnaître les deux sœurs ?/Ces jumelles, je les ai [reconnues] à leur sourire./reconnaître/reconnu/ces jumelles
Que voit-on dans le miroir de la classe ?/Le miroir a [reflété] les guirlandes de la scène./refléter/reflété
Quel cadeau vous a surpris à la fin du cours ?/Voici le portrait que ma classe a [commandé] en secret./commander/commandé/le portrait
Qui a signé le livre de la fête ?/Les anciens ont [écrit] quelques lignes en souvenir./écrire/écrit
Quels objets de votre enfance avez-vous gardés ?/Les badges que tu as [fabriqués] sont encore sur mon sac./fabriquer/fabriqué/les badges
Comment avez-vous obtenu cette image en noir et blanc ?/Ma sœur a [utilisé] une pellicule de notre grand-père./utiliser/utilisé
D’où vient la légende au dos de cette carte ?/Cette phrase, je l’ai [copiée] dans mon journal de classe./copier/copié/cette phrase
Qui a préparé le départ pour le camp ?/Les enseignants ont [réuni] les parents un samedi matin./réunir/réuni
Quelle image de la rentrée avez-vous retenue ?/J’adore la photo que vous avez [prise] devant le portail./prendre/pris/la photo
Comment le spectacle a-t-il commencé ?/Un clown a [ouvert] les portes de la salle en musique./ouvrir/ouvert
Quel trésor cachait le grenier de l’école ?/Ces films, la directrice les a [retrouvés] dans une valise./retrouver/retrouvé/ces films
Comment avez-vous protégé les diapositives ?/Nous avons [choisi] des pochettes sans acide pour les ranger./choisir/choisi
Quelle tradition vous manque le plus ?/Les fêtes que j’ai [vécues] dans cette cour restent inoubliables./vivre/vécu/les fêtes
Qui a pris la parole au début des retrouvailles ?/Notre professeur a [lu] les lettres des élèves absents./lire/lu
Quelle musique a fait danser le public ?/C’est la chanson que les enfants ont [apprise] en voyage./apprendre/appris/la chanson
Quel souvenir as-tu rapporté du studio ?/J’ai [rapporté] deux affiches du photographe./rapporter/rapporté
Quels souvenirs ont disparu lors des travaux ?/Les dessins que nous avons [peints] sur le mur ont disparu./peindre/peint/les dessins
Comment avez-vous réparé la vieille photo ?/J’ai [effacé] les taches sur le ciel avec un logiciel./effacer/effacé
Qui vous a offert ce premier appareil ?/Cet appareil, mes cousins l’ont [acheté] avec leurs économies./acheter/acheté/cet appareil
Comment le comité a-t-il annoncé la fête ?/Le comité a [distribué] des invitations dans le quartier./distribuer/distribué
Que montre votre album de vacances scolaires ?/Regarde les montagnes que nous avons [gravies] pendant le camp./gravir/gravi/les montagnes
Pourquoi vos camarades sourient-ils sur la photo ?/Lina a [raconté] une blague au premier rang./raconter/raconté
Quel était le menu de votre dernière fête de classe ?/Les crêpes que les parents ont [préparées] étaient salées./préparer/préparé/les crêpes
Qui a conservé les documents de la sortie ?/Notre déléguée a [gardé] les billets dans une enveloppe./garder/gardé
Quel prix a obtenu votre équipe de reportage ?/La médaille que le jury a [remise] est en argent./remettre/remis/la médaille
Comment avez-vous pu imprimer l’album ?/La mairie a [offert] les premières copies à chaque famille./offrir/offert
Quels visages avez-vous identifiés dans la foule ?/Mes voisins, je les ai [repérés] près du stand de tir./repérer/repéré/mes voisins
Comment s’est terminé le repas des anciens ?/Le serveur a [apporté] une pièce montée aux couleurs de l’école./apporter/apporté
Quelle est la première image de votre reportage ?/La scène que tu as [filmée] montre la sortie des classes./filmer/filmé/la scène
Quelles traces du voyage restent dans votre carnet ?/Nous avons [collé] des feuilles sèches entre les pages./coller/collé
Où peut-on voir les photos du club ?/Ces photos de nuit, mon amie les a [exposées] à Berne./exposer/exposé/ces photos de nuit
Que s’est-il passé juste avant la photo officielle ?/Deux enfants ont [perdu] leurs chapeaux dans le vent./perdre/perdu
Quel récit figure en tête du journal des anciens ?/Le récit que ma voisine a [rédigé] ouvre le premier numéro./rédiger/rédigé/le récit
Pourquoi les parents applaudissaient-ils à la sortie ?/La fanfare a [joué] leurs morceaux préférés./jouer/joué
Qu’avez-vous fait de la carte mémoire ?/Cette carte, nous l’avons [rendue] au club après la fête./rendre/rendu/cette carte
Qui vous a donné ces images du défilé ?/Un journaliste a [envoyé] des copies à notre classe./envoyer/envoyé
Quels lieux de l’école ont changé depuis votre départ ?/Les salles que vous avez [connues] servent de bibliothèque./connaître/connu/les salles
Comment vos camarades ont-ils reconstitué votre parcours ?/Ils ont [suivi] les indices sur le plan de la cour./suivre/suivi
Qui a donné ce matériel à la classe ?/Ces objectifs, l’école les a [reçus] d’un ancien élève./recevoir/reçu/ces objectifs
Comment les familles ont-elles décoré le portail ?/Les familles ont [suspendu] une guirlande au portail./suspendre/suspendu
Quelle était la destination de votre premier voyage ?/La ville que notre classe a [visitée] se trouve au Tessin./visiter/visité/la ville
Où avez-vous retrouvé la clé du laboratoire photo ?/Vous avez [laissé] la clé dans la serrure./laisser/laissé
Que montre le panneau près de l’entrée ?/On y voit les portraits que j’ai [dessinés] au fusain./dessiner/dessiné/les portraits
Quel souvenir les invités ont-ils emporté ?/Chaque invité a [reçu] une petite photo du groupe./recevoir/reçu
Qu’avez-vous fait développer après les retrouvailles ?/La pellicule que j’ai [oubliée] dans mon sac date de notre mariage./oublier/oublié/la pellicule
Comment les deux amis ont-ils marqué la fin de leurs études ?/Ils ont [planté] deux arbres devant le collège./planter/planté
Quels documents témoignent encore de cette aventure ?/Ces lettres, la secrétaire les a [classées] par année./classer/classé/ces lettres
Comment avez-vous financé le bal de fin d’année ?/Notre classe a [vendu] des calendriers illustrés./vendre/vendu
`).map(row => {
  const [question, phrase, verb, base, object] = row.split('/')
  return [question, phrase, verb, base, object]
}))

export const souvenirs = [
  makeBank('b1-l01-1', 'Situez le fait le plus ancien au plus-que-parfait.',
    'Racontez au plus-que-parfait ce qui a eu lieu avant.', recits, 2),
  makeBank('b1-l01-2', 'Avec avoir, accordez le participe passé avec le complément direct placé avant le verbe.',
    'Répondez au passé composé avec avoir. Vérifiez l’accord du participe.', album, 2),
]
