import {lines,vowel} from './support'

// Pour lire la semaine, chaque case représente une seule occasion.
// Le contraste (par exemple, le vélo ou la marche) permet de vérifier zéro.
export const releves=lines(`
Ina/rentre/à pied/à pied/en bus/retour à pied
Marc/cuisine/le soir/cuisine/restaurant/cuisine
Yara/fait/du vélo/vélo/marche/vélo
Tom/lit/dans le train/lecture/musique/lecture dans le train
Nino/va/en cours à pied/à pied/tram/marche vers le cours
Sara/marche/près du lac/lac/forêt/marche au bord du lac
Lina/téléphone/à sa mère/appel/message/appel à sa mère
Léo/écrit/dans son carnet/carnet/clavier/écriture dans un carnet
Ali/court/au parc/parc/stade/course au parc
Jade/fait/ses devoirs au foyer/foyer/école/devoirs au foyer
Sara/va/à la bibliothèque/bibliothèque/parc/visite à la bibliothèque
Tom/rentre/en tram/tram/vélo/retour en tram
Nina/écrit/une carte/carte/courriel/envoi de cartes
Inès/prend/le bus/bus/train/trajet en bus
Paul/cuisine/avec son frère/frère/amis/cuisine en famille
Lina/marche/avec son chien/chien/amis/promenade avec le chien
Ali/fait/du vélo en ville/ville/forêt/vélo en ville
Léo/lit/le journal/journal/roman/lecture du journal
Aya/appelle/son ami/appel/SMS/appel à un ami
Marc/court/le matin/matin/soir/course du matin
Rose/révise/à la bibliothèque/bibliothèque/foyer/révision à la bibliothèque
Yann/va/en cours à vélo/vélo/tram/vélo vers le cours
Nora/fait/ses devoirs le soir/soir/midi/devoirs du soir
Luc/téléphone/depuis le bureau/bureau/maison/appel du bureau
Lila/écrit/à ses amis/amis/famille/lettre à des amis
Paul/rentre/avec ses enfants/enfants/seul/retour avec les enfants
Camille/lit/avant le dîner/avant/après/lecture avant le dîner
Sami/prépare/le repas de midi/midi/soir/préparation du repas
Marie/emprunte/des livres/livres/DVD/emprunt de livres
Julie/étudie/le français/français/anglais/cours de français
Rita/court/avec ses voisins/voisins/club/course avec les voisins
Tina/marche/jusqu’à la gare/à pied/bus/marche vers la gare
Luca/dessine/au crayon/crayon/stylo/dessin au crayon
Eva/dîne/à la cantine/cantine/maison/repas à la cantine
Léo/va/à la piscine/piscine/stade/natation
Lina/écrit/des messages/message/appel/envoi de messages
Aris/travaille/en classe/classe/foyer/travail en classe
Sana/rentre/en voiture/voiture/train/retour en voiture
Noé/achète/du pain/pain/riz/achat de pain
Sami/écoute/la radio/radio/disque/écoute de la radio
Léa/fait/ses devoirs seule/seule/à deux/devoirs en solo
Mila/cuisine/du riz/riz/pâtes/cuisson du riz
Lucas/lit/à voix haute/à voix haute/en silence/lecture à voix haute
Jules/parle/français/français/italien/discussion en français
Léa/joue/au tennis/tennis/football/tennis
Mia/va/au travail en train/train/à pied/trajet en train
Nico/téléphone/à son frère/frère/sœur/appel à son frère
Anne/répare/des vélos/vélos/motos/réparation de vélos
Rose/fait/une promenade/promenade/repos/promenade
Milo/déjeune/au café/café/maison/déjeuner au café`)

export const joursCours=['Lun.','Mar.','Mer.','Jeu.','Ven.']
export function phraseFrequence(sujet:string,verbe:string,suite:string,mot:string){
  const negatif=mot==='jamais'
  const debut=negatif?(vowel(verbe)?'n’':'ne '):''
  const fin=negatif?suite.replace(/^(du|des|un|une) /,'de '):suite
  return [sujet,debut+verbe,mot,fin].join(' ')
}
