import { makeBank } from '../model'
import { lines,task,cap } from '../a1/support'

// La seconde phrase indique le rôle du nom répété. Le trait vertical
// est réservé à lines, le signe + marque un sujet et le signe > un objet.
// Les deux propositions sont rédigées ensemble, y compris pour les élisions.
const livres=lines(`
Je cherche/la librairie/+/participe à la kermesse
Voici/le roman/>/tu/lis/en classe
Nous gardons/les atlas/>/elle/donne/à l’école
Je préfère/la bande dessinée/+/raconte le voyage de deux amis
Je trie/les journaux/>/nous/vendons/ce matin
Regardez/la page/>/il/montre/aux visiteurs
Tu reconnais/l’auteur/+/signe les livres près de la porte
Je voudrais/le marque-page/>/tu/fabriques/à la main
Nous remercions/les bénévoles/+/tiennent la caisse
Le directeur feuillette/la gazette/>/on/imprime/pour la fête
La bibliothèque reçoit/les encyclopédies/>/vous/offrez/aux élèves
Je montre/le recueil/+/contient les poèmes du concours
Un enfant achète/le livre/>/sa mère/cherche/depuis lundi
Nous réparons/la caisse/+/ferme mal
Le vendeur emballe/le dictionnaire/>/elles/emportent/en voyage
La maîtresse choisit/les albums/+/expliquent les saisons
Tu ranges/les cartons/>/le livreur/dépose/dans le couloir
Les parents lisent/le programme/+/annonce la vente de livres
On protège/les couvertures/>/les enfants/décorent/pour la kermesse
Je présente/l’élève/+/dessine les affiches
Nous visitons/l’école/>/ils/ouvrent/au public
Je pose ici/les livres/+/coûtent un franc
Les voisins découvrent/la collection/>/notre classe/présente/au marché
Le club prépare/la lecture/+/commence à onze heures
Tu gardes/le ticket/>/on/remet/à la sortie
Une famille choisit/le conte/+/parle des montagnes suisses
Je prends/la série/>/mon frère/conseille/aux lecteurs débutants
Vous verrez/le stand/+/propose des livres en plusieurs langues
Je note/les prix/>/elle/annonce/au micro
On installe/la table/>/nous/réservons/aux romans policiers
Le public applaudit/la lectrice/+/termine son histoire
Ma fille ouvre/le magazine/>/vous/montrez/à la classe
Je range/le carton/+/porte une étiquette rouge
Nous cherchons/les exemplaires/>/il/garde/pour la tombola
Le libraire compte/les pièces/>/je/verse/dans la caisse
J’aime/le personnage/+/retrouve sa maison
Nous préparons/le sac/>/elles/demandent/pour les gros livres
Le directeur annonce/le résultat/+/intéresse tous les parents
Je recopie/le titre/>/tu/proposes/pour la gazette
Les élèves présentent/la carte/+/montre le chemin des stands
Le club distribue/les bons/>/on/accepte/à la librairie
Vous déposez ici/les ouvrages/+/restent après la vente
La voisine reprend/le guide/>/sa fille/rapporte/de la maison
La vendeuse cherche/la personne/+/connaît les livres anciens
Un père réserve/les deux romans/>/ils/exposent/en vitrine
Je découvre/le cahier/+/regroupe les textes des élèves
Nous achetons/le poème/>/vous/récitez/à la fête
Je lis/la lettre/>/elle/écrit/pour remercier les donateurs
La commune reçoit/la somme/+/finance les sorties scolaires
Les volontaires ferment/la salle/>/nous/utilisons/pour la vente
`)
const devoirs=lines(`
Ouvre/le cahier/>/tu/utilises/pour les dictées
J’aide/l’élève/+/arrive avec un cartable bleu
Nous sortons/la règle/>/elle/range/dans sa trousse
La maîtresse efface/le calcul/+/occupe tout le tableau blanc
Je corrige/les devoirs/>/vous/rendez/ce matin
Voici/le crayon/+/roule sous ta chaise
L’enfant pose/la gomme/>/il/tient/dans la main
Montrez/l’exercice/+/demande deux réponses
Tu relis/la phrase/>/nous/écrivons/ensemble
La classe écoute/la maîtresse/+/explique le problème
Je prépare/l’ardoise/>/on/utilise/pour la lecture
Les élèves prennent/les feuilles/+/restent dans le casier
Vous comparez/les figures/>/je/trace/au tableau
Je cherche/le compas/+/manque dans ma trousse
Nous vérifions/le résultat/>/elles/trouvent/avec la calculatrice
Tu ranges/le brouillon/>/ta sœur/relit/avec toi
La maîtresse distribue/les cartes/+/servent à réviser les verbes
Je ramasse/la craie/+/tombe du bureau
Relisez/la consigne/>/il/donne/avant le test
Nous choisissons/les mots/>/vous/soulignez/dans le texte
L’enfant répare/le cartable/+/perd sa poignée
Le tuteur regarde/le dessin/>/elle/prépare/pour son exposé
Vous cherchez/la page/+/contient le modèle
Je répète/la question/>/tu/poses/au groupe
Les élèves ouvrent/le manuel/+/explique les fractions
Tu termines/les lignes/>/on/commence/à l’école
La famille garde/les fiches/+/aident à apprendre les mots
Je reconnais/la trousse/>/mon voisin/oublie/souvent
Un élève apporte/le livre/+/donne des exemples de lettres
Complète/le tableau/>/nous/dessinons/sur le brouillon
Les parents lisent/les remarques/>/elle/note/en rouge
Le professeur montre/le cercle/+/touche les deux droites
Je classe/les crayons/>/les enfants/rapportent/après le cours
Nous observons/la lettre/+/change à la fin du mot
L’enfant cherche/les images/>/ils/collent/dans le cahier
Tu recopies/le verbe/>/je/prononce/à voix haute
Voici/le groupe/+/travaille sur les mesures
Je vérifie/les chiffres/>/vous/écrivez/sur les ardoises
Choisis/la couleur/+/correspond à chaque opération
La maîtresse ouvre/le dossier/>/on/partage/avec les familles
Nous lisons/le poème/+/commence par une question
Tu répètes/la réponse/>/ton camarade/propose/au tableau
Je retrouve/les exemples/+/montrent les accords du pluriel
Un parent signe/la feuille/>/elle/rapporte/chaque vendredi
Vous rapportez/le matériel/+/appartient à la classe
L’élève gomme/le trait/>/il/trace/au mauvais endroit
J’écoute/le garçon/+/lit son histoire devant la classe
Les enfants terminent/le jeu/>/nous/préparons/pour la révision
Je montre/l’erreur/+/revient dans trois phrases
Le tuteur coche/les exercices/>/tu/finis/sans aide
`)
function association(unit:string,items:string[]) {
  return makeBank(unit,'Qui reprend le sujet du verbe. Que remplace son complément direct. Devant une voyelle, que devient qu’.',
    'Faites une seule phrase avec qui, que ou qu’.',
    items.map(row=>{
      const [amorce,nom,role,agent,verbe,suite]=row.split('/')
      const sujet=role==='+'
      const pronom=sujet?'qui':/^[aeioué]/.test(agent)?'qu’':'que'
      const debut=amorce+' '+nom
      const fin=sujet?agent:agent+' '+verbe+' '+suite
      const phrase=sujet?cap(nom)+' '+agent:cap(agent)+' '+verbe+' '+nom+' '+suite
      const source=debut+'. '+phrase+'.'
      const fonction=sujet?'« '+nom+' » fait l’action. Qui reprend le sujet.':
        'Le sujet est « '+agent+' ». '+(pronom==='que'?'Que remplace « '+nom+' ».':'Devant « '+agent+' », que devient qu’.')
      return task(debut+' ['+pronom+']'+(pronom==='qu’'?'':' ')+fin+'.',
        [sujet?'que':'qui',sujet?'qu’':pronom==='que'?'qu’':'que'],source,
        'Reliez les phrases sans répéter « '+nom+' ».',source+' Comment éviter la répétition ?',undefined,fonction)
    }),2)
}
export const relatives=[association('venteLivresA2',livres),association('a2-l09',devoirs)]
