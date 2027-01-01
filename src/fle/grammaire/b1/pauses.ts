import { lines } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

const together=lines(`
Sofia marche au bord du lac/écouter/écoute/écoutant/la radio
Je bois un thé/lire/lis/lisant/le journal
Mon frère se détend/jouer/joue/jouant/avec son chat
Nous apprécions le silence/regarder/regardons/regardant/le soleil se coucher
Tu souris/découvrir/découvres/découvrant/un dessin sur ton bureau
Les collègues discutent/attendre/attendent/attendant/leur café
Le gardien se repose/observer/observe/observant/les oiseaux du parc
Vous bavardez/faire/faites/faisant/le tour du jardin
Les voisines chantent/préparer/préparent/préparant/le goûter
J’écoute le bruit de la pluie/écrire/écris/écrivant/dans mon carnet
On profite de la vue/manger/mange/mangeant/sur la terrasse
La vendeuse se change les idées/dessiner/dessine/dessinant/une fleur pendant sa pause
Je compte mes pas/monter/monte/montant/les escaliers
Mon amie découvre le quartier/promener/promène/promenant/son chien
Nous regardons les bateaux/partager/partageons/partageant/notre repas
Les enfants inventent des histoires/construire/construisent/construisant/une cabane
Tu fredonnes une chanson/ranger/ranges/rangeant/ton bureau
Les marcheurs admirent la vallée/suivre/suivent/suivant/le sentier
Mon père raconte sa journée/couper/coupe/coupant/les légumes
J’oublie l’heure/peindre/peins/peignant/les montagnes
La stagiaire surveille l’heure/finir/finit/finissant/son dessin
Mes voisins prennent l’air/arroser/arrosent/arrosant/les plantes du balcon
Vous retrouvez un ancien message/trier/triez/triant/vos photos
Ma tante écoute les nouvelles/tricoter/tricote/tricotant/une écharpe
Je découvre des mots nouveaux/feuilleter/feuillette/feuilletant/un magazine
Les amis se racontent leurs projets/boire/boivent/buvant/un jus de pomme
Nous discutons du week-end/descendre/descendons/descendant/vers la rivière
La guide s’amuse/imiter/imite/imitant/le chant des merles
Tu suis le rythme/taper/tapes/tapant/des mains
La bibliothécaire écoute un récit/fermer/ferme/fermant/les yeux un instant
On parle à voix basse/traverser/traverse/traversant/le jardin public
Je reprends mon souffle/attendre/attends/attendant/le groupe au sommet
Mes amis cherchent une terrasse/longer/longent/longeant/le canal
Le cuisinier profite du calme/prendre/prend/prenant/sa pause avant le service
Vous répondez au téléphone/tenir/tenez/tenant/votre tasse
L’étudiante écoute sa chanson préférée/consulter/consulte/consultant/le programme du festival
Je ris/recevoir/reçois/recevant/un message amusant
La famille profite du soleil/étendre/étend/étendant/le linge dehors
Nos collègues échangent des recettes/goûter/goûtent/goûtant/les desserts
Tu souris/envoyer/envoies/envoyant/une carte à tes amis
Le jeune homme se concentre/suivre/suit/suivant/le vol des hirondelles
Nous marchons à notre rythme/parler/parlons/parlant/de nos loisirs
Mon voisin se repose/écouter/écoute/écoutant/le vent dans les arbres
La danseuse finit sa pause/choisir/choisit/choisissant/la musique suivante
Je surveille mon téléphone/chercher/cherche/cherchant/un coin tranquille
Vous oubliez vos soucis/participer/participez/participant/à une partie de cartes
Les bénévoles chantent/installer/installent/installant/les tables de la fête
Nous savourons le calme/quitter/quittons/quittant/la ville à pied
Le facteur rencontre ses amis/acheter/achète/achetant/son repas au marché
Tu salues ton voisin/sortir/sors/sortant/de la salle de sport
`).map((line):ExerciseCase=>{
  const [first,verb,present,part,end]=line.split('/')
  const source=first+' et '+present+' '+end+'.'
  return ['« '+source+' » Quels gestes se passent ensemble ?',
    first+' [en '+part+'] '+end+'.','en '+verb,'en '+present,
    source,'Remplacez « et » et le second verbe par un gérondif.',verb,
    'Les deux actions ont le même sujet. Après « en », écrivez « '+part+' ».']
})

const regrets=lines(`
J’ai lu mes messages jusqu’à la fin de la pause/ranger mon téléphone
Je suis resté devant l’écran/prendre l’air
J’ai oublié l’appel de ma sœur/mettre une alarme
J’ai travaillé sans interruption/réserver un moment pour moi
J’ai gardé toutes les notifications actives/couper les alertes inutiles
J’ai mangé à mon bureau/déjeuner sur la terrasse
J’ai passé la soirée sur les réseaux/retrouver mes amis au parc
J’ai raté le début du cours de danse/partir plus tôt
Je n’ai pas vu le temps passer/écouter le signal de fin de pause
J’ai laissé ma tasse sur la table commune/la rapporter à la cuisine
J’ai répondu à des courriels pendant la promenade/attendre mon retour
J’ai parlé trop fort dans la salle de repos/respecter le calme
J’ai laissé mes écouteurs à la maison/les glisser dans mon sac
J’ai oublié la pause prévue avec ma collègue/noter notre rendez-vous
J’ai gardé mon téléphone à la main pendant le film/le laisser dans ma poche
J’ai perdu ma carte de piscine/vérifier mon casier avant de partir
J’ai manqué le dernier bus/consulter les horaires
J’ai accepté trop de réunions/garder une plage libre
J’ai laissé le chargeur au vestiaire/regarder sur le banc
J’ai arrêté la musique trop tard/éteindre la radio avant la réunion
J’ai oublié de prévenir mon ami de mon retard/lui envoyer un mot
J’ai laissé mes chaussures de marche au travail/les reprendre pour le week-end
J’ai interrompu la lecture de ma voisine/lui parler après sa pause
J’ai attendu au mauvais endroit/vérifier le lieu sur le message
J’ai oublié la sortie de groupe/relire le programme
Il me restait quinze minutes avant le rendez-vous/faire une promenade
J’avais un carnet dans mon sac/dessiner la vue
Ma collègue était libre à midi/lui proposer une pause
Le jardin de la résidence était ouvert/m’asseoir sur la pelouse
J’avais pris un roman dans le train/lire quelques pages
La radio diffusait mon émission préférée/écouter la fin
Mes amis organisaient un match/les rejoindre sur le terrain
J’étais près du lac/marcher jusqu’au port
Une table restait libre sur la terrasse/y boire un verre
Je disposais d’un casque/écouter un récit en silence
Il faisait beau avant le repas/ouvrir les fenêtres
Le club prêtait des vélos/essayer le parcours au bord de la rivière
Mon amie apportait un jeu de cartes/jouer une partie
Le parc proposait une visite gratuite/découvrir les arbres du quartier
Ma sœur souhaitait se promener/l’accompagner
Mon téléphone avait un mode silencieux/l’activer pour le spectacle
Le train avait dix minutes de retard/acheter un café
Mon voisin avait besoin d’un partenaire/faire une partie de tennis avec lui
La bibliothèque fermait tard/emprunter une bande dessinée
J’avais terminé mon travail en avance/partir à pied
La salle de sport proposait un essai/découvrir le nouveau cours
Une amie exposait ses photos/passer à la galerie
La pluie avait cessé/retourner dehors
Le salon de repos était vide/m’y installer
Le groupe avait prévu une marche courte/prendre le chemin du lac
`).map((line,i):ExerciseCase=>{
  const [fact,idea]=line.split('/')
  const regret=i<25
  const label=regret?'Regret':'Possibilité non réalisée'
  const source=fact+'. '+label+' · '+idea+'.'
  const verb=regret?'devoir':'pouvoir'
  const part=regret?'dû':'pu'
  return [fact+'. '+(regret?'Quel regret exprimez-vous ?':'Quelle possibilité avez-vous laissée de côté ?'),
    'J’[aurais '+part+'] '+idea+'.','avais '+part,'aurai '+part,
    source,'Employez « '+verb+' » au conditionnel passé avec « je ».',verb,
    '« J’aurais '+part+' » exprime '+(regret?'un regret':'une possibilité passée')+'. La seconde action n’a pas eu lieu.']
})

const both=[
  makeBank('b1-l10-1','Pour deux gestes simultanés de la même personne, utilisez en suivi du participe présent.',
    'Réunissez les deux actions avec le gérondif.',together,2),
  makeBank('b1-l10-2','J’aurais dû exprime un regret. J’aurais pu indique une possibilité que je n’ai pas saisie.',
    'Répondez au conditionnel passé. Utilisez devoir ou pouvoir selon le contexte.',regrets,2),
]

export const pauses=both.map(bank=>({
  ...bank,
  cases:bank.cases.map(c=>({
    ...c,production:c.source+' '+bank.action,
  })),
}))
