import {lecon,liste,modele} from '../cahier/modele'
import {lines} from '../support'

// Le trajet et le projet ont le même sujet. Les deux créneaux constituent un
// programme cohérent et se lisent aussi au pluriel avec « nous ».
const planning=lines(`
Lina/au chantier/visiter le chantier/participer à la réunion/9/11
Marc/à l’accueil/signer le contrat/rencontrer la cheffe/8/10
Je/à l’usine/observer les machines/poser des questions/10/14
Tu/au bureau/ouvrir le courrier/classer les candidatures/8/9
L’équipe/au magasin/vérifier les prix/poser les étiquettes/7/8
Vous/à la salle informatique/suivre une formation/faire un exercice/9/14
Les collègues/à l’atelier/préparer le matériel/réparer les vélos/8/10
Nous/à la réunion/présenter le projet/écouter les clients/11/13
Nina/à la réception/accueillir les visiteurs/montrer les bureaux/10/11
Les stagiaires/à la cantine/rencontrer les cuisiniers/préparer le buffet/9/10
Je/au secrétariat/déposer la candidature/passer un entretien/8/11
Tu/à la salle de réunion/installer les chaises/brancher le projecteur/13/14
Le chef/à la gare/chercher les clients/visiter le magasin/10/12
Vous/à l’usine/mettre les casques/visiter la chaîne de montage/9/10
Nous/au bureau/téléphoner au client/confirmer la commande/10/11
Elles/à la poste/envoyer les contrats/acheter des enveloppes/14/15
Il/au dépôt/compter les cartons/compléter la liste/7/9
Les ouvriers/au chantier/charger le camion/monter les murs/6/8
Tu/à l’entretien/présenter le CV/répondre aux questions/9/10
Je/à l’accueil/prendre les clés/ouvrir le magasin/7/8
La secrétaire/à la banque/déposer les recettes/envoyer le reçu/9/11
On/à l’atelier/nettoyer les outils/ranger l’établi/16/17
Nous/au bureau/lire les messages/préparer la réunion/8/10
Elles/au magasin/essayer les uniformes/choisir une taille/13/14
Vous/au garage/contrôler le camion/faire le plein/6/7
Le directeur/à l’usine/saluer la nouvelle équipe/signer les contrats/10/15
Ils/à la salle de pause/installer la machine à café/préparer une boisson/9/10
Je/au magasin/recevoir un colis/vérifier le contenu/11/12
Tu/à la photocopieuse/copier le formulaire/compléter le dossier/8/9
Lucas/à la formation/apprendre à utiliser le clavier/taper un message/9/11
Nous/à la réception/réserver la salle/inviter les collègues/14/15
Vous/à l’atelier/découvrir le métier/essayer les outils/8/11
Elles/au bureau/préparer une affiche/annoncer la réunion/10/13
La responsable/au chantier/lire le plan/expliquer le travail/7/8
Je/au centre de formation/demander les horaires/choisir un cours/13/14
On/au secrétariat/retirer le badge/signaler une erreur/9/10
Tu/au magasin/comparer les écrans/commander un ordinateur/15/16
Le groupe/à l’entrepôt/visiter le dépôt/rencontrer les chauffeurs/10/11
Les employés/à la réunion/choisir une date/prévenir les clients/14/16
Vous/au bureau/préparer les badges/écrire les prénoms/8/9
Nous/à l’entretien/expliquer le poste/présenter les horaires/11/12
Je/au guichet/poser une question sur le contrat/noter la réponse/14/15
Léa/à la salle informatique/allumer l’ordinateur/imprimer une candidature/8/9
Tu/au bureau de la cheffe/demander une formation/signer le formulaire/11/13
Ils/à la caisse/compter les billets/fermer le magasin/18/19
Nous/à l’atelier/recevoir les apprentis/montrer les machines/7/9
Vous/à la réception/répondre au téléphone/prendre les messages/13/14
Elle/au dépôt/chercher les outils/apporter le matériel/8/9
Les collègues/à la formation/regarder une démonstration/pratiquer en équipe/9/11
On/à la salle de réunion/organiser les visites/envoyer le programme/14/16`).map(s=>s.split('/'))
const sujets=[...new Set(planning.map(r=>r[0]))]
export const aller=(s:string)=>s==='Je'?'vais':s==='Tu'?'vas':s==='Nous'?'allons':s==='Vous'?'allez':
  /^(Les |Ils$|Elles$)/.test(s)?'vont':'va'
const sujet=liste('Sujet',sujets)
const heure=(t:string)=>/^([1-9]|1[0-9]|2[0-3]) h$/.test(t)
export const projets={
  entreprise:lecon('entreprise',0,{
    id:'entreprise-projets',title:'Annoncer un projet avec le futur proche',
    scene:['Où allez-vous ?','Nous [allons à] l’atelier.','Que faites-vous demain ?','Nous [allons visiter] l’atelier.'],
    rule:'Pour parler d’un projet, je conjugue « aller » puis j’ajoute le verbe de l’action à l’infinitif.',
    head:['Une personne','Plusieurs personnes'],
    rows:[['Je [vais] visiter.','Nous [allons] visiter.'],['Tu [vas] signer.','Vous [allez] signer.'],['Elle [va] travailler.','Elles [vont] travailler.']],
    change:'Un trajet ou un projet ?',why:'Après « aller », je cherche un lieu ou une action à faire.',
    pairs:[['Il va [au bureau].','Il va [signer] un contrat.'],['Tu vas [au magasin].','Tu vas [visiter] le magasin.']],
    remember:'Je garde le deuxième verbe à l’infinitif. « Vous allez visiter » devient « Nous allons visiter ».',
  },{
    431:modele('Repérer un projet','Entourez la phrase au futur proche.',3,
      'Après « aller », l’infinitif annonce un projet. « À » ou « au » suivi d’un lieu indique ici un trajet.',
      [sujet,'Destination avec à ou au','Projet à l’infinitif'],planning.map(t=>t.slice(0,3)),
      ([,lieu,action])=>!/^(à |au |aux )/.test(lieu)||/^(à |au |aux )/.test(action)?'Indiquez une destination puis une action à l’infinitif.':undefined),
    432:modele('Préparer le programme','Annoncez chaque activité au futur proche. Précisez l’heure.',3,
      'Conjuguez « aller » avec le sujet du planning. Gardez l’action à l’infinitif puis donnez l’heure.',
      [sujet,'Action à l’infinitif','Heure'],planning.map(([a,,b,,h])=>[a,b,h+' h']),([,,h])=>heure(h)?undefined:'Indiquez une heure entière, par exemple 9 h.'),
    433:modele('Répondre à la responsable','Remplacez « vous » par « nous ». Écrivez la phrase dans la seconde bulle.',3,
      'À « vous allez » correspond « nous allons ». L’infinitif reste le même.',
      ['Projet annoncé'],planning.map(t=>[t[2]])),
    434:modele('Déplacer la réunion','Annoncez les deux étapes du nouveau planning avec « nous ». Donnez les heures.',2,
      'Réponse possible. Vérifiez les deux heures et les deux actions. Acceptez aussi l’heure à la fin de chaque phrase.',
      ['Première heure','Première action','Heure suivante','Action suivante'],planning.map(([,,a,b,h,k])=>[h+' h',a,k+' h',b]),
      ([h,a,k,b])=>heure(h)&&heure(k)&&parseInt(h)<parseInt(k)&&a!==b?undefined:'Indiquez deux heures dans l’ordre et deux actions différentes.'),
  }),
}
