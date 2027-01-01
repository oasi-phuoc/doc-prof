import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// La première colonne désigne une vraie carte du lexique de la leçon.
// La réplique détermine le mot à retrouver, même sur une fiche sans couleur.
const affaires=lines(`
la trousse/Qui/a oublié sa trousse sur le banc/Léo.
le stylo/Avec quoi/tu signes ton nom/Avec un stylo bleu.
le crayon/Combien de/crayons de couleur veux-tu/Douze.
la gomme/Tu cherches/quoi/dans ta poche/Ma gomme blanche.
la feuille de papier/Où/ranger cette feuille/Dans le classeur rouge.
le classeur/Qui/peut me prêter un grand classeur/Ma voisine.
l’intercalaire/Combien d’/intercalaires dois-je acheter/Six.
le sac/Tu mets/quoi/dans ton sac/Mon cahier et un livre.
le compas/Avec quoi/dessiner un grand cercle/Avec mon compas.
la règle/Où/est la règle du tableau/Derrière la porte.
le taille-crayon/On utilise/quoi/pour tailler la mine/Le taille-crayon de Lina.
les ciseaux/Qui/a pris les ciseaux du professeur/Le délégué.
la colle/Avec quoi/fixer la photo ici/Avec un peu de colle.
le cartable/Où/on pose les cartables/Sous la table.
le feutre/Combien de/feutres rouges restent dans le pot/Deux.
la trousse/Tu gardes/quoi/dans la petite trousse/Des stylos et une gomme.
le stylo/Qui/veut un stylo noir/Moi.
le crayon/Où/acheter un crayon à papier/À la librairie du quartier.
la gomme/Avec quoi/effacer cette lettre/Avec ta gomme.
la feuille de papier/Combien de/feuilles faut-il par élève/Trois.
le classeur/Tu glisses/quoi/sous la couverture du classeur/Mon emploi du temps.
l’intercalaire/Où/va le premier intercalaire/Avant la leçon de maths.
le sac/Qui/porte le sac de sport/Le frère de Léa.
le compas/Il demande/quoi/pour la géométrie/Un compas.
la règle/Avec quoi/tracer une ligne droite/Avec cette règle.
le taille-crayon/Qui/va vider le taille-crayon/Le responsable du matériel.
les ciseaux/Avec quoi/découper les images du journal/Avec les grands ciseaux.
la colle/Combien de/tubes de colle manque-t-il/Un seul.
le cartable/On enlève/quoi/du cartable/Les livres trop lourds.
le feutre/Où/se trouve le feutre vert/Sous le pupitre.
la trousse/Combien de/trousses sont ouvertes/Quatre.
le stylo/Tu empruntes/quoi/à ton voisin/Son stylo à bille.
le crayon/Avec quoi/écrire sur le brouillon/Avec un crayon gris.
la gomme/Qui/va nettoyer la gomme/Ana et Sara.
la feuille de papier/Vous distribuez/quoi/aux autres groupes/Des feuilles de papier.
le classeur/Où/dois-je coller mon nom/Sur le dos du classeur.
l’intercalaire/Qui/prépare les intercalaires pour la classe/L’assistante.
le sac/Combien de/sacs peut-on prendre en sortie/Un par personne.
le compas/Où/mettre la pointe du compas/Au centre du cercle.
la règle/Qui/vérifie la longueur avec la règle/Mehdi.
le taille-crayon/Où/laisser les taille-crayons/Dans la boîte en bois.
les ciseaux/Vous coupez/quoi/avec ces ciseaux/Une bande de papier.
la colle/Qui/referme le pot de colle/La dernière personne du groupe.
le cartable/Combien de/cartables voit-on dans la cour/Sept.
le feutre/Avec quoi/entourer la date au tableau/Avec un feutre noir.
le stylo/Combien de/stylos bleus as-tu déjà/Cinq.
le compas/Qui/explique le dessin au compas/Le professeur de maths.
la règle/Vous mesurez/quoi/avec cet outil/La largeur du livre.
la feuille de papier/Avec quoi/protéger la table/Avec une feuille de papier.
la gomme/Où/est-ce que je trouve une autre gomme/Dans le tiroir du haut.
`)

const devoirs=lines(`
les devoirs/Qui/a noté les devoirs d’anglais/La déléguée.
le cahier/Pour quand/il faut rendre les cahiers/Pour lundi matin.
le livre/Combien de/pages devons-nous lire dans ce livre/Dix.
le dictionnaire/Comment/trouver ce mot dans le dictionnaire/Regarde la première lettre.
l’examen/Combien de temps/dure l’examen de français/Une heure.
le diplôme/Qui/distribue les diplômes cette année/La directrice.
le surligneur/Il faut marquer/quoi/avec le surligneur/Les dates importantes.
la page/Pour quand/est la copie de la page quinze/Pour demain.
le texte/Combien de temps/avons-nous pour préparer le texte/Un quart d’heure.
l’exercice/Comment/est-ce que tu fais cet exercice/Je dessine chaque étape.
le brouillon/Qui/veut bien relire mon brouillon/Alice.
l’exemple/Tu changes/quoi/dans le deuxième exemple/Le prénom.
l’encyclopédie/Combien de/photos faut-il chercher dans l’encyclopédie/Trois.
la lecture/Pour quand/est-ce que je prépare la lecture/Pour jeudi.
le roman/Qui/a choisi ce roman pour le groupe/Notre professeur.
les devoirs/Combien de temps/tu passes sur tes devoirs le soir/Trente minutes.
le cahier/On recopie/quoi/dans le cahier/Les phrases en bleu.
le livre/Pour quand/doit-on finir le livre/Pour la rentrée.
le dictionnaire/Qui/garde le dictionnaire ce week-end/Ali.
l’examen/Comment/révisez-vous pour le prochain examen/Avec des cartes.
le diplôme/Combien de/copies du diplôme faut-il apporter/Deux.
le surligneur/Qui/utilise un surligneur jaune/Notre voisine.
la page/On complète/quoi/en bas de la page/Le petit tableau.
le texte/Pour quand/est la traduction du texte/Pour la prochaine séance.
l’exercice/Combien de temps/reste-t-il pour l’exercice de calcul/Cinq minutes.
le brouillon/Comment/organiser les idées sur le brouillon/Note une idée par ligne.
l’exemple/Combien d’/exemples vous devez inventer/Quatre.
l’encyclopédie/Qui/consulte l’encyclopédie à la bibliothèque/Le groupe de Lina.
la lecture/Comment/préparer la lecture à voix haute/Lis deux fois devant un ami.
le roman/Pour quand/devons-nous présenter le roman/Pour vendredi.
les devoirs/Il reste/quoi/à faire pour demain/Les devoirs de géographie.
le cahier/Combien de/lignes je laisse dans le cahier/Six.
le livre/Qui/récupère les livres après le cours/La bibliothécaire.
le dictionnaire/Tu vérifies/quoi/avec ce dictionnaire/Le genre du mot.
l’examen/Pour quand/est le dossier de l’examen/Pour le vingt juin.
le diplôme/Comment/obtenir le diplôme de fin de cours/En réussissant les trois épreuves.
le surligneur/Combien de/couleurs faut-il pour les titres/Deux.
la page/Combien de temps/on a pour recopier cette page/Dix minutes.
le texte/Vous retenez/quoi/du texte sur la Suisse/Les noms des villes.
l’exercice/Qui/a besoin d’aide pour l’exercice oral/Les nouveaux élèves.
le brouillon/Pour quand/tu dois envoyer ton premier brouillon/Pour mercredi soir.
l’exemple/Comment/montrer le pluriel dans ton exemple/Ajoute un s en rouge.
l’encyclopédie/On cherche/quoi/dans cette encyclopédie/Une carte du lac.
la lecture/Combien de temps/prend la lecture du dialogue/Trois minutes.
le roman/Combien de/chapitres ce roman contient-il/Douze.
les devoirs/Comment/envoyer mes devoirs au professeur/Par la messagerie de la classe.
le livre/On écrit/quoi/sur la fiche du livre/Son titre et le nom de l’auteur.
le texte/Qui/va lire le texte à haute voix/Les deux amis du fond.
l’exercice/Pour quand/sont les exercices sur les questions/Pour mardi.
le cahier/Combien de temps/met-on pour vérifier les réponses du cahier/Vingt minutes.
`)

const indices:Record<string,[string,string,string,string]>={
  Qui:['la personne','Où','Comment','Qui permet de demander le nom d’une personne.'],
  quoi:['l’objet','qui','quand','Ici, le mot demandé désigne une chose. Placez quoi après le verbe.'],
  'Avec quoi':['l’outil','Qui','Où','Avec quoi demande l’outil utilisé pour réaliser l’action.'],
  'Combien de':['le nombre','Quel','Comment','Pour demander un nombre, utilisez combien de devant le nom.'],
  'Combien d’':['le nombre','Quel','Comment','Devant une voyelle, le e de « de » disparaît. Exemple · combien d’exemples ?'],
  Où:['le lieu','Qui','Combien','Où demande un lieu ou une position. Il prend un accent.'],
  'Pour quand':['la date limite','Comment','Qui','Pour quand demande le jour où le travail doit être terminé.'],
  'Combien de temps':['la durée','Pour quand','Qui','La durée est indiquée en minutes ou en heures.'],
  Comment:['la manière','Pour quand','Où','Comment demande la méthode utilisée.'],
}
function travail(unit:string,titre:string,action:string,rows:string[]) {
  return makeBank(unit,titre,action,rows.map(row=>{
    const champs=row.split('/')
    const debut=champs.length===5?champs.splice(1,1)[0]+' ':''
    const [mot,morceau,fin,reponse]=champs
    const [info,erreur,autre,raison]=indices[morceau]
    const suite=(morceau.endsWith('’')?'':' ')+fin+' ?'
    const question=debut+'['+morceau+']'+suite
    const indice=mot+' • '+reponse
    return task(question,[erreur,autre],debut+'…'+suite+' → '+reponse,
      'Demandez '+info+'.','Un camarade répond « '+reponse+' » Comment compléter « '+debut+'…'+suite.slice(0,-2)+' » pour demander '+info+' ?',
      indice,raison)
  }),2)
}
export const travailScolaire=[
  travail('materiel','Qui demande une personne. Quoi désigne un objet. Avec quoi demande un outil et combien sert à demander un nombre.',
    'Demandez un renseignement à la personne assise à côté de vous.',affaires),
  travail('devoirs','Pour quand demande une date limite. Combien de temps demande une durée. « Combien de » devant un nom demande un nombre.',
    'Posez une question sur le travail à préparer.',devoirs),
]
