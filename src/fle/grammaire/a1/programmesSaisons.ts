import { timeThemes } from '../../vocabulaire/temps'
import { lines } from './support'

// Conserver le lien avec les illustrations des cartes. Le nom et le groupe
// employé pour situer l’action ne se confondent pas.
const cartes=timeThemes.saisons.cards
export const cycle=cartes.slice(0,4).map(({word,image})=>{
  const nom=word.replace(/^(le |l’)/,'')
  const debut=nom==='printemps'?'au':'en'
  return {word,image,nom,debut,quand:debut+' '+nom}
})
export const fetes=[
  ['Noël','à Noël','25 décembre'],
  ['Pâques','à Pâques','28 mars'],
  ['le Nouvel An','au Nouvel An','1er janvier'],
  ['la Saint-Valentin','à la Saint-Valentin','14 février'],
].map(([nom,quand,date])=>({nom,quand,date,image:cartes.find(c=>c.word===nom)!.image}))

// Un programme comporte un événement à déplacer et une deuxième annonce
// pour l’affiche annuelle. Les dates mobiles des vœux sont celles de 2027.
export const programmes=lines(`
Jardins/Les jardins ouvrent/printemps/été/Chasse aux œufs/Nous cherchons les œufs/Pâques
Piscine/La piscine ouvre/été/printemps/Bain du lac/Le club nage dans le lac/le Nouvel An
Marche/Nous marchons en groupe/automne/printemps/Repas/Nous organisons un repas/Pâques
Marché/Le marché a lieu/hiver/printemps/Sapins/Nous vendons des sapins/Noël
Portes ouvertes/Le garage ouvre ses portes/printemps/automne/Fleurs/Nous offrons des fleurs/la Saint-Valentin
Cinéma/On regarde des films au parc/été/printemps/Film en famille/On projette un film pour enfants/Noël
Danse/La troupe monte sur scène/automne/printemps/Bal/On danse à la salle des fêtes/le Nouvel An
Musée/Les élèves visitent le musée/hiver/printemps/Peinture/La classe peint des œufs/Pâques
Tennis/Les cours de tennis commencent/printemps/été/Match/Nous jouons en duo/la Saint-Valentin
Voyage/La classe part à Berne/été/printemps/Visite/Les parents viennent à l’école/Noël
Lecture/On lance un club de lecture/automne/printemps/Poèmes/Nous lisons des poèmes/la Saint-Valentin
Galerie/La galerie ferme/hiver/printemps/Photos/Les artistes exposent des photos/Pâques
Bourse aux livres/Nous échangeons des livres/printemps/hiver/Cadeaux/On offre un livre aux enfants/Noël
Concert/La fanfare joue au village/été/printemps/Fanfare/Les musiciens jouent un air de fête/le Nouvel An
Cuisine/Nous préparons des soupes/automne/printemps/Chocolat/Nous préparons des lapins en chocolat/Pâques
Théâtre/Les acteurs présentent une pièce/hiver/printemps/Spectacle/Le public découvre une comédie/la Saint-Valentin
Nettoyage/Nous nettoyons le quartier/printemps/été/Décoration/Les voisins décorent les rues/Noël
Bateau/Le bateau revient au port/été/printemps/Croisière/Nous faisons un tour en bateau/Pâques
Bibliothèque/La bibliothèque déménage/automne/printemps/Cartes/Les lecteurs écrivent des cartes de vœux/le Nouvel An
Yoga/On propose des cours de yoga/hiver/printemps/Atelier/On organise un cours à deux/la Saint-Valentin
Vélo/Le club répare des vélos/printemps/automne/Sortie/On fait du vélo en famille/Pâques
Camping/Le camping ouvre ses portes/été/printemps/Fête/Le village fête la nouvelle année/le Nouvel An
Couture/Le groupe apprend à coudre/automne/printemps/Sacs/Les élèves offrent des sacs/Noël
Restaurant/Le restaurant change de menu/hiver/printemps/Dîner/Le chef propose un dîner pour deux/la Saint-Valentin
École/Les élèves changent de salle/printemps/hiver/Goûter/La classe partage un goûter/Noël
Crèche/La crèche ferme deux semaines/été/printemps/Lapins/Les enfants dessinent des lapins/Pâques
Sport/Les équipes reprennent le sport/automne/printemps/Course/Le club organise une course/le Nouvel An
Chorale/La chorale répète à la mairie/hiver/printemps/Chansons/Les choristes chantent des chansons d’amour/la Saint-Valentin
Port/La ville répare le port/printemps/hiver/Port en fête/On allume les lumières du port/Noël
Parc/Le parc accueille les familles/été/printemps/Jeu de piste/Des enfants suivent les indices/Pâques
Salle de jeux/La ludothèque ouvre ses portes/automne/printemps/Tournoi/On organise un tournoi de cartes/le Nouvel An
Pâtisserie/La boutique donne des cours/hiver/printemps/Gâteaux/On décore des gâteaux en forme de cœur/la Saint-Valentin
Jardinage/La classe plante des fleurs/printemps/été/Bouquets/Les élèves font des bouquets/Pâques
Terrasse/Le café ouvre sa terrasse/été/printemps/Boisson chaude/Le café sert du chocolat chaud/Noël
Écriture/On prépare le journal du quartier/automne/printemps/Lettres/Les voisins envoient des cartes/la Saint-Valentin
Hôtel/Nous accueillons les groupes/hiver/printemps/Brunch/Nous servons un brunch/le Nouvel An
Promenade/Nous visitons la vieille ville/printemps/automne/Cloches/Nous écoutons les cloches/Pâques
Place/On installe des bancs/été/printemps/Grand sapin/La commune installe un grand sapin/Noël
Radio/Une nouvelle émission commence/automne/printemps/Vœux/Les auditeurs envoient leurs vœux/le Nouvel An
Photo/Nous apprenons à faire des portraits/hiver/printemps/Portraits/Nous photographions des couples/la Saint-Valentin
Jeux/Le centre prête des jeux/printemps/hiver/Surprise/Chaque enfant reçoit un jeu/Noël
Départ/Le groupe part en vacances/été/printemps/Retour/Les amis rentrent à Lausanne/Pâques
Gymnastique/La salle de gym ouvre/automne/printemps/Accueil/Le club accueille de nouveaux membres/le Nouvel An
Musique/Je donne des leçons de piano/hiver/printemps/Récital/Mes élèves jouent du piano/la Saint-Valentin
Bus/Les bus changent d’horaire/printemps/automne/Transport/Des bus circulent toute la nuit/le Nouvel An
Randonnée/On part en randonnée/été/printemps/Forêt/Nous suivons un chemin en forêt/Pâques
Magasin/Le magasin change ses horaires/automne/printemps/Vitrine/La vitrine présente des cadeaux/Noël
Dessin/La maison de quartier expose nos dessins/hiver/printemps/Cartes/Nous dessinons des cœurs/la Saint-Valentin
Visite à la ferme/La ferme accueille la classe/printemps/été/Animaux/Les enfants voient les poussins/Pâques
Banquet/Les voisins partagent un buffet/été/printemps/Souhaits/On présente ses vœux/le Nouvel An
`).map((s,i)=>{
  const [titre,action,moment,deplacement,annexe,autre,fete]=s.split('/')
  const depart=cycle.find(c=>c.nom===moment)!
  const arrivee=cycle.find(c=>c.nom===deplacement)!
  const carte=fetes.find(c=>c.nom===fete)!
  return {ref:i+1,titre,action,depart,arrivee,annexe,autre,carte}
})
