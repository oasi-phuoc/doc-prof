import { coiffuresLecture } from '../../comprehension/coiffures'
import archives from '../../vocabulaire/archives-famille.json'
import { flePicture, illustratedCard } from '../../vocabulaire/dessins'
import { courses } from '@/grammaire/theory/fle/course'
import { wordBank, unitTitles } from '../../dossier/parcours'
import type { Choice } from '../../comprehension/questions'
import { visual } from '../visual'

let pictures:Map<string,string> | undefined
function picture(word:string) {
  if (!pictures) {
    // Les QCM gardent leurs références même quand le lexique d’une leçon
    // change de déterminant ou déplace une carte dans un autre niveau.
    pictures = new Map([
      ['un badge','/lib/images/grammaire/fle/parcours/a2-mot-badge.webp'],
      ['une enveloppe','/lib/images/grammaire/fle/parcours/a2-mot-enveloppe.webp'],
      ['un cahier','/lib/images/grammaire/fle/parcours/a2-mot-cahier.webp'],
      ['un formulaire','/lib/images/grammaire/fle/parcours/a2-mot-formulaire.webp'],
      ['un diplôme','/lib/images/grammaire/fle/parcours/a2-mot-diplome.webp'],
      ['un agenda','/lib/images/grammaire/fle/parcours/a2-mot-agenda.webp'],
      ['un portefeuille','/lib/images/grammaire/fle/parcours/a2-mot-portefeuille.webp'],
      ['un dossier','/lib/images/grammaire/fle/parcours/a2-mot-dossier.webp'],
      ['un bisou','/lib/images/grammaire/fle/vocabulaire/bisou.webp'],
      ['un livreur',flePicture('/lib/images/vocabulaire/metiers/livreur.webp')],
      ['les mariés','/lib/images/grammaire/fle/famille/maries.webp'],
      ['les parents','/lib/images/grammaire/fle/famille/parents.webp'],
      ['un cuisinier','/lib/images/grammaire/fle/vocabulaire/metier-cuisinier.webp'],
      ['un serveur','/lib/images/grammaire/fle/parcours/a2-mot-serveur.webp'],
      ['un pompier','/lib/images/grammaire/fle/vocabulaire/metier-pompier.webp'],
      ['un enseignant','/lib/images/grammaire/fle/vocabulaire/metier-enseignant.webp'],
      ['un caissier','/lib/images/grammaire/fle/vocabulaire/metier-caissier.webp'],
      ['un contrôleur','/lib/images/grammaire/fle/vocabulaire/metier-controleur.webp'],
      ['un policier','/lib/images/grammaire/fle/vocabulaire/metier-policier.webp'],
      ['une aide-soignante',flePicture('/lib/images/vocabulaire/metiers/aide-soignante.webp')],
      ['une violoniste',flePicture('/lib/images/vocabulaire/metiers/violoniste.webp')],
      ['un électricien',flePicture('/lib/images/vocabulaire/metiers/électricien.webp')],
      ['un plombier',flePicture('/lib/images/vocabulaire/metiers/plombier.webp')],
      ['le plombier',flePicture('/lib/images/vocabulaire/metiers/plombier.webp')],
      ['le ballon de football','/lib/images/vocabulaire/sports/ballon-de-football.webp'],
      ['le casque','/lib/images/maths/collections/problemes-illustres/objets/casque-velo.webp'],
      ['le bateau','/lib/images/vocabulaire/transports/bateau.webp'],
      ['la cour','/lib/images/tcf/co/bg/cour-ecole.webp'],
      ['le piano','/lib/images/vocabulaire/musique/piano.webp'],
      ['le violon','/lib/images/vocabulaire/musique/violon.webp'],
    ])
    // Les questions de lecture conservent les métiers et les libellés
    // sans article de la série d’origine, même après le changement de lexique.
    for (const card of archives.metiers) pictures.set(card.word,illustratedCard(card).image)
    for (const lesson of courses) {
      if (lesson.level !== 'A1') continue
      for (const [unit] of unitTitles('fle-'+lesson.id) ?? []) {
        for (const card of wordBank(lesson,unit)) {
          if (card.image?.startsWith('/lib/images/') && !pictures.has(card.word)) pictures.set(card.word,card.image)
        }
      }
    }
  }
  return pictures.get(word)
}

function plain(word:string) {
  return word.toLowerCase().replace(/\.$/,'').replace(/^(dès|à|dans|au|à la|au bout de) /,'')
}

// Une image concrète est retenue seulement si les trois propositions ont une
// illustration distincte. Les formes de langue (ex. « suis », « es ») restent à lire.
const objects:Record<string,string> = {
  'la ville de résidence':'/lib/images/grammaire/fle/identite/ville-residence',
  'un sourire':'/lib/images/grammaire/fle/parcours/a2-mot-bouche',
  'un nez':'/lib/images/grammaire/fle/parcours/a2-mot-nez', 'une oreille':'/lib/images/grammaire/fle/lexique/oreille',
  'la secrétaire':'/lib/images/grammaire/fle/parcours/a2-mot-secretaire', 'une élève':'/lib/images/grammaire/fle/lexique/eleve',
  'la professeure':'/lib/images/grammaire/fle/parcours/a2-mot-maitresse', 'vendeur':'metiers/vendeur',
  'mécanicienne':'metiers/mécanicienne',
  'au parc':'ville/parc', 'à l’école':'ville/école', 'chez lui':'maison/maison',
  'un match':'sports/football', 'un cours':'actions/cours-au-tableau-blanc',
  'un concert':'/lib/images/grammaire/fle/parcours/a2-l07-concert',
  'le quartier':'ville/quartier', 'la classe':'ecole-bureau/salle-de-classe',
  'la famille':'famille-personnes/famille', 'une fille':'famille-personnes/fille',
  'les étoiles':'ciel-espace/étoiles', 'un film':'actions/tournage-de-film',
  'des animaux':'animaux-ferme-compagnie/animaux', 'des maisons':'maison/maison',
  'des timbres':'argent-administration/timbre', 'des cartes':'voyage/cartes-postales',
  'des chapeaux':'vetements/chapeau', 'une fleur':'plantes/fleur', 'un oiseau':'oiseaux/oiseau',
  'à son chapeau':'vetements/chapeau', 'à sa valise':'voyage/valise', 'à sa chemise':'vetements/chemise',
  'du citron':'fruits/citron', 'du sel':'epices-herbes/sel', 'du lait':'boissons/lait',
  'de la farine':'/lib/images/grammaire/fle/parcours/a2-mot-farine', 'du jus':'boissons/jus-d-orange',
  'de la crème':'aliments/creme', 'de l’eau':'boissons/eau', 'du pain':'/lib/images/grammaire/fle/lexique/pain',
  'du raisin':'fruits/raisin', 'des pommes':'fruits/pomme', 'des poires':'fruits/poire',
  'une pizza':'aliments/pizza', 'une salade':'aliments/salade-composée', 'une soupe':'aliments/soupe',
  'un vrai chat':'animaux-ferme-compagnie/chat', 'une chanson':'musique/chanson',
  'un téléphone':'technologie/téléphone', 'les livres':'ecole-bureau/livre',
  'les journaux':'objets/journaux', 'l’étagère':'maison/etagere',
  'des bagues':'/lib/images/grammaire/fle/lexique/bague', 'des vélos':'transports/vélo', 'des montres':'accessoires/montre',
  'à pied':'actions/marcher', 'en marchant':'actions/marcher', 'en courant':'actions/courir',
  'en voiture':'/lib/images/grammaire/fle/lexique/voiture', 'en bus':'transports/bus', 'à vélo':'transports/vélo',
  'dans un magasin':'ville/magasin', 'dans une école':'ville/école', 'à la poste':'ville/poste',
  'des fleurs':'plantes/bouquet', 'le gâteau':'desserts/gâteau', 'les chaises':'maison/chaise',
  'leur mariage':'famille-personnes/mariés', 'une naissance':'famille-personnes/bébé',
  'un anniversaire':'/lib/images/grammaire/fle/lexique/gateau-danniversaire',
}
const outings:Record<string,string> = {
  'une tarte':'desserts/tarte', 'la tarte':'desserts/tarte', 'une glace':'desserts/glace',
  'la glace':'desserts/glace', 'un biscuit':'desserts/biscuit',
  'la patinoire':'sports/patinage', 'la piscine':'ville/piscine', 'le cinéma':'ville/cinema',
  'un casque':'/lib/images/grammaire/fle/parcours/a2-mot-casque',
  'une luge':'/lib/images/tcf/co/qcm/ecoutes-a1/027-a-luge',
  'des patins':'sports/patinage', 'des skis':'sports/ski', 'un vélo':'transports/vélo',
  'un anniversaire':'temps-calendrier/anniversaire', 'un mariage':'/lib/images/grammaire/fle/famille/maries',
  'un départ':'voyage/depart', 'une naissance':'famille-personnes/bébé',
  'une signature':'argent-administration/signature', 'une photo':'loisirs/photo', 'un dessin':'loisirs/dessin',
  'des jeux de cartes':'loisirs/jeu-de-cartes', 'une promenade':'loisirs/promenade', 'un pique-nique':'loisirs/pique-nique',
  'une plante':'/lib/images/tcf/catalogue/objets/reperage/plante', 'un livre':'ecole-bureau/livre',
  'un sac':'/lib/images/grammaire/fle/lexique/sac',
  'les lapins':'animaux-ferme-compagnie/lapin', 'les chevaux':'animaux-ferme-compagnie/cheval',
  'les poules':'animaux-ferme-compagnie/poule', 'des vaches':'animaux-ferme-compagnie/vache',
  'des chats':'animaux-ferme-compagnie/chat', 'des oiseaux':'oiseaux/oiseau', 'les oiseaux':'oiseaux/oiseau',
  'la poussette':'transports/poussette', 'la valise':'voyage/valise',
  'un gâteau':'/lib/images/maths/volumes/objets/gateau', 'le gâteau':'/lib/images/maths/volumes/objets/gateau',
  'une chaise':'maison/chaise', 'un coussin':'maison/coussin', 'un banc':'ville/banc',
  'des couvertures':'maison/couverture', 'des gants':'vetements/gants', 'des boissons':'boissons/boisson',
  'le bowling':'sports/bowling', 'le ski':'sports/ski',
  'elle chante':'metiers/chanteuse', 'elle danse':'metiers/danseuse', 'elle cuisine':'actions/cuisiner',
}

const buffet:Record<string,string> = {
  'des chips':'aliments/chips', 'des biscuits':'desserts/biscuit', 'des croissants':'aliments/croissant',
  'des pizzas':'aliments/pizza', 'des tartes':'desserts/tarte', 'des sandwichs':'aliments/sandwich',
  'un verre':'cuisine/verre', 'une cuillère':'cuisine/cuillere', 'un bol':'cuisine/bol',
  'une crêpe':'desserts/crêpe', 'des crêpes':'desserts/crêpe',
  'une louche':'cuisine/louche', 'un couteau':'cuisine/couteau', 'une fourchette':'cuisine/fourchette',
  'du thé':'boissons/thé', 'du café':'boissons/café', 'du sucre':'aliments/sucre', 'du chocolat':'desserts/chocolat',
  'une pomme':'fruits/pomme', 'une orange':'/lib/images/grammaire/fle/parcours/a2-mot-orange', 'une poire':'fruits/poire', 'une fraise':'fruits/fraise',
  'la recette':'cuisine/recette', 'la facture':'argent-administration/facture', 'le journal':'objets/journal',
  'la menthe':'epices-herbes/menthe', 'la vanille':'epices-herbes/vanille', 'la cannelle':'epices-herbes/cannelle',
  'un ruban':'objets/ruban', 'une clé':'objets/cle', 'un bouton':'vetements/bouton',
  'les serviettes':'hygiene/serviette', 'des serviettes':'hygiene/serviette',
  'les fourchettes':'cuisine/fourchette', 'les assiettes':'cuisine/assiette', 'des assiettes':'cuisine/assiette',
  'les clés':'objets/cle', 'les crayons':'ecole-bureau/crayon', 'des gobelets':'cuisine/gobelet',
  'de la confiture':'aliments/confiture', 'du fromage':'aliments/fromage', 'du miel':'aliments/miel',
  'du poulet':'aliments/poulet', 'du poisson':'aliments/poisson', 'du fromage de chèvre':'aliments/fromage-de-chevre', 'les fruits':'fruits/fruit',
  'les biscuits':'desserts/biscuit', 'au chocolat':'desserts/chocolat', 'au citron':'fruits/citron',
  'au fromage':'aliments/fromage', 'une carafe':'boissons/carafe', 'une bouteille':'objets/bouteille',
  'une casserole':'cuisine/casserole', 'les fraises':'fruits/fraise', 'les pommes':'fruits/pomme',
  'le raisin':'fruits/raisin', 'le réfrigérateur':'electromenager/frigo',
  'la machine à café':'electromenager/cafetiere', 'le grille-pain':'electromenager/grille-pain',
  'un panier':'objets/panier', 'un plateau':'cuisine/plateau', 'le plateau':'cuisine/plateau',
  'la tasse':'cuisine/tasse', 'une tasse':'cuisine/tasse', 'une petite assiette':'cuisine/assiette', 'l’assiette':'cuisine/assiette',
  'un saladier':'cuisine/saladier', 'le jus de raisin':'fruits/raisin',
  'le jus d’orange':'/lib/images/grammaire/fle/parcours/a2-mot-orange', 'la citronnade':'fruits/citron',
}

const routine:Record<string,string> = {
  'au supermarché':'ville/supermarche',
  'des jumelles':'objets/jumelles',
  'les trains':'transports/train',
  'les avions':'transports/avion',
  'les mains':'corps/main',
  'les pieds':'corps/pied',
  'le visage':'corps/visage',
  'des bottes':'vetements/bottes',
  'ses bottes':'vetements/bottes',
  'des baskets':'vetements/baskets',
  'ses baskets':'vetements/baskets',
  'des sandales':'vetements/sandales',
  'ses sandales':'vetements/sandales',
  'un grand peigne':'hygiene/peigne',
  'des ciseaux':'ecole-bureau/ciseaux',
  'une serviette':'hygiene/serviette',
  'un lavabo':'hygiene/lavabo',
  'un rasoir':'hygiene/rasoir',
  'des chaussettes':'vetements/chaussettes',
  'un peigne':'hygiene/peigne',
  'du savon':'hygiene/savon',
  'un miroir':'maison/miroir',
  'du dentifrice':'hygiene/dentifrice',
  'du gel douche':'hygiene/gel-douche',
  'du shampoing':'hygiene/shampoing',
  'son sac de sport':'accessoires/sac-a-dos',
  'sa clé':'objets/cle',
  'une télévision':'technologie/télévision',
  'en automne':'temps-calendrier/automne',
  'sa chambre':'maison/chambre',
  'un visage':'corps/visage',
  'une horloge':'heure-horloge/horloge',
  'le car':'transports/autocar',
  'le vélo':'transports/vélo',
  'sous une tente':'loisirs/tente',
  'dans un chalet':'maison/chalet',
  'dans un car':'transports/autocar',
  'son maillot':'vetements/maillot',
  'sa serviette':'hygiene/serviette',
  'ses chaussures':'vetements/chaussures',
  'son bracelet':'accessoires/bracelet',
  'la couverture':'maison/couverture',
  'un manteau':'vetements/manteau',
  'une chaussure':'vetements/chaussures',
  'du lavabo':'hygiene/lavabo',
  'du lit':'maison/lit',
  'du canapé':'maison/canape',
  'une petite lampe':'maison/lampe',
  'la télévision':'technologie/télévision',
  'ses lunettes':'/lib/images/grammaire/fle/parcours/a2-mot-lunettes',
  'une boulangerie':'ville/boulangerie',
  'une épicerie':'ville/épicerie',
  'à l’hôpital':'ville/hopital',
  'au foyer':'/lib/images/grammaire/fle/vocabulaire/foyer',
  'à l’hôtel':'/lib/images/grammaire/fle/parcours/a2-mot-hotel',
  'chez elle':'maison/maison',
  'sur le bateau':'transports/bateau',
  'd’un bateau':'transports/bateau',
  'en bateau':'transports/bateau',
  'dans le train':'transports/train',
  'd’un train':'transports/train',
  'au château':'ville/château',
  'les voitures':'transports/voiture',
  'les volets':'maison/volet',
  'la cuisine':'maison/cuisine',
  'le garage':'maison/garage',
  'des œufs':'aliments/œuf',
  'sa montre':'accessoires/montre',
  'son téléphone':'technologie/telephone-portable',
  'sa radio':'technologie/radio',
  'les vélos':'transports/vélo',
  'les trottinettes':'transports/trottinette',
  'un moulin':'nature/moulin',
  'un château':'ville/château',
  'des chèvres':'animaux-ferme-compagnie/chèvre',
  'des moutons':'animaux-ferme-compagnie/mouton',
  'une école':'ville/école',
  'une usine':'ville/usine',
  'un cinéma':'ville/cinema',
}

const school:Record<string,string> = {
  'dans la classe':'ecole-bureau/salle-de-classe',
  'à la cantine':'ecole-bureau/cantine',
  'une clé usb':'technologie/clé-usb',
  'un téléphone portable':'technologie/telephone-portable',
  'une règle':'ecole-bureau/règle',
  'des écouteurs':'technologie/écouteurs',
  'une caméra':'technologie/camera',
  'un appareil photo':'technologie/appareil-photo',
  'une tablette':'technologie/tablette',
  'un carré':'formes/carré',
  'un cercle':'formes/cercle',
  'un triangle':'formes/triangle',
  'une assiette':'cuisine/assiette',
  'un vase':'objets/vase',
  'une calculatrice':'ecole-bureau/calculatrice',
  'un ordinateur':'technologie/ordinateur',
  'le cabinet dentaire':'/lib/images/sante/cabinet/specialistes/cabinet-dentaire',
}

const home:Record<string,string> = {
  'le tableau blanc':'/lib/images/grammaire/fle/lexique/tableau-blanc',
  'la brosse du tableau':'/lib/images/tcf/catalogue/objets/ecole/effaceur-de-tableau',
  'le casque audio':'/lib/images/grammaire/fle/parcours/a2-mot-casque-audio',
  'un casque audio':'/lib/images/grammaire/fle/parcours/a2-mot-casque-audio',
  'une boîte':'objets/boîte',
  'un sablier':'heure-horloge/sablier',
  'un hôpital':'/lib/images/grammaire/fle/lexique/hopital',
  'une gare':'/lib/images/grammaire/fle/lexique/gare',
  'un trajet en voiture':'transports/voiture',
  'avec des béquilles':'/lib/images/grammaire/fle/lexique/bequilles',
  'avec un vélo':'/lib/images/grammaire/fle/parcours/a2-mot-velo',
  'avec une poussette':'transports/poussette',
  'en car':'/lib/images/grammaire/fle/lexique/autocar',
  'en train':'/lib/images/grammaire/fle/lexique/train',
  'une chatte':'/lib/images/grammaire/fle/lexique/chat',
  'son chat':'/lib/images/grammaire/fle/lexique/chat',
  'une chienne':'/lib/images/grammaire/fle/lexique/chien',
  'son chien':'/lib/images/grammaire/fle/lexique/chien',
  'son cheval':'animaux-ferme-compagnie/cheval',
  'son hamster':'animaux-ferme-compagnie/hamster',
  'un perroquet':'/lib/images/grammaire/fle/lexique/perroquet',
  'une poule':'animaux-ferme-compagnie/poule',
  'un canard':'animaux-ferme-compagnie/canard',
  'un ascenseur':'/lib/images/grammaire/fle/lexique/ascenseur',
  'des cartons':'/lib/images/grammaire/fle/parcours/a2-mot-carton',
  'sur son balcon':'/lib/images/grammaire/fle/lexique/balcon',
  'dans la rue':'/lib/images/grammaire/fle/lexique/rue',
  'en hiver':'temps-calendrier/hiver',
  'en été':'temps-calendrier/été',
  'au printemps':'temps-calendrier/printemps',
  'une machine à laver':'/lib/images/grammaire/fle/parcours/a2-mot-lave-linge',
  'une étiquette':'objets/étiquette',
  'un paquet':'objets/paquet',
  'un portefeuille':'/lib/images/grammaire/fle/parcours/a2-mot-portefeuille',
  'un agenda':'/lib/images/grammaire/fle/lexique/agenda',
  'un diplôme':'/lib/images/grammaire/fle/parcours/a2-mot-diplome',
  'un passeport':'/lib/images/grammaire/fle/lexique/passeport',
  'un badge':'/lib/images/grammaire/fle/parcours/a2-mot-badge',
  'les grands-parents':'/lib/images/grammaire/fle/famille/grands-parents',
  'les jumeaux':'famille-personnes/jumeaux',
  'les mariés':'/lib/images/grammaire/fle/famille/maries',
  'une violoniste':'/lib/images/grammaire/fle/lexique/violoniste',
  'une bijoutière':'/lib/images/grammaire/fle/vocabulaire/metier-bijoutiere',
  'une aide-soignante':'/lib/images/grammaire/fle/vocabulaire/metier-aide-soignante',
  'un pâtissier':'/lib/images/grammaire/fle/vocabulaire/metier-patissier',
  'un déménageur':'/lib/images/grammaire/fle/vocabulaire/metier-demenageur',
  'un électricien':'/lib/images/grammaire/fle/vocabulaire/metier-electricien',
  'l’électricien':'/lib/images/grammaire/fle/vocabulaire/metier-electricien',
  'un plombier':'/lib/images/grammaire/fle/lexique/plombier',
  'le plombier':'/lib/images/grammaire/fle/lexique/plombier',
  'au plombier':'/lib/images/grammaire/fle/lexique/plombier',
  'plombier':'/lib/images/grammaire/fle/lexique/plombier',
  'un matelot':'/lib/images/grammaire/fle/vocabulaire/metier-matelot',
  'un horloger':'/lib/images/grammaire/fle/vocabulaire/metier-horloger',
  'un cuisinier':'/lib/images/grammaire/fle/vocabulaire/metier-cuisinier',
  'un berger':'/lib/images/grammaire/fle/vocabulaire/metier-berger',
  'un serveur':'/lib/images/grammaire/fle/parcours/a2-mot-serveur',
  'le peintre':'metiers/peintre',
  'au peintre':'metiers/peintre',
  'le menuisier':'metiers/menuisier',
  'au menuisier':'metiers/menuisier',
  'le serrurier':'/lib/images/tcf/catalogue/metiers/serrurier',
  'serrurier':'/lib/images/tcf/catalogue/metiers/serrurier',
  'à l’accueil':'/lib/images/maths/reperage/scenes/accueil',
  'un cendrier':'maison/cendrier',
  'un journal':'objets/journal',
  'un cahier':'ecole-bureau/cahier',
  'une enveloppe':'argent-administration/enveloppe',
  'un arrosoir':'outils/arrosoir',
  'un balai':'objets/balai',
  'une pelle':'outils/pelle',
  'une réunion':'/lib/images/grammaire/fle/parcours/a2-mot-reunion',
  'des clés':'/lib/images/grammaire/fle/parcours/a2-mot-cle',
  'en ascenseur':'maison/ascenseur',
  'par un ascenseur':'maison/ascenseur',
  'un camion':'transports/camion',
  'un bus':'transports/bus',
  'aux cartes':'loisirs/jeu-de-cartes',
  'au football':'sports/ballon-de-football',
  'au tennis':'sports/tennis',
  'par un escalier':'maison/escalier',
  'par le jardin':'maison/jardin',
  'sa moto':'transports/moto',
  'en fauteuil roulant':'sante/fauteuil-roulant',
  'sur la terrasse':'/lib/images/grammaire/fle/parcours/a2-mot-terrasse',
  'dans la cave':'/lib/images/grammaire/fle/lexique/cave',
  'au garage':'maison/garage',
  'des chaussures':'vetements/chaussures',
  'une veste':'vetements/veste',
  'le concierge':'metiers/concierge',
  'le médecin':'metiers/médecin',
  'le facteur':'metiers/facteur',
  'un crayon':'ecole-bureau/crayon',
  'un pinceau':'ecole-bureau/pinceau',
  'un stylo':'ecole-bureau/stylo',
  'des fraises':'fruits/fraise',
  'des livres':'ecole-bureau/livre',
  'des fruits':'/lib/images/tcf/qcm-audit/co834-fruits-dessines',
  'des légumes':'/lib/images/tcf/qcm-audit/co834-legumes-dessines',
  'les légumes':'/lib/images/tcf/qcm-audit/co834-legumes-dessines',
  'des cahiers':'ecole-bureau/cahier',
  'des chaises':'maison/chaise',
  'des jouets':'loisirs/jouet',
  'des vêtements':'vetements/vetements',
  'un lit':'maison/lit',
  'un canapé':'/lib/images/grammaire/fle/parcours/a2-mot-canape',
  'une armoire':'maison/armoire',
  'un immeuble':'ville/immeuble',
  'un pavillon':'/lib/images/grammaire/fle/lexique/pavillon',
  'un chalet':'/lib/images/grammaire/fle/lexique/chalet',
  'les vaches':'animaux-ferme-compagnie/vache',
  'un studio':'/lib/images/grammaire/fle/lexique/studio',
  'en forêt':'/lib/images/grammaire/fle/lexique/foret',
  'en ville':'ville/ville',
  'à la plage':'nature/plage',
  'une ferme':'animaux-ferme-compagnie/ferme',
  'une table':'maison/table',
  'une radio':'/lib/images/grammaire/fle/parcours/a2-mot-radio',
  'une montre':'accessoires/montre',
  'les valises':'voyage/valise',
  'sa valise':'voyage/valise',
  'une caisse':'/lib/images/maths/volumes/objets/caisse',
  'un tapis':'maison/tapis',
  'un rideau':'maison/rideau',
  'sur le balcon':'maison/balcon',
  'sur la cave':'/lib/images/grammaire/fle/lexique/cave',
  'sur le garage':'maison/garage',
  'un garage':'maison/garage',
  'la buanderie':'/lib/images/societe/theorie/detourees/partager-une-buanderie',
  'la salle de bains':'maison/salle-de-bain',
  'un réfrigérateur':'electromenager/frigo',
  'au réfrigérateur':'electromenager/frigo',
  'un congélateur':'electromenager/congelateur',
  'au congélateur':'electromenager/congelateur',
  'un four':'/lib/images/grammaire/fle/parcours/a2-mot-four',
  'au four':'/lib/images/grammaire/fle/parcours/a2-mot-four',
  'un aspirateur':'electromenager/aspirateur',
  'son aspirateur':'electromenager/aspirateur',
  'son ventilateur':'electromenager/ventilateur',
  'un ventilateur':'electromenager/ventilateur',
  'un fer':'electromenager/fer-a-repasser',
  'le fer':'electromenager/fer-a-repasser',
  'son fer':'electromenager/fer-a-repasser',
  'son grille-pain':'electromenager/grille-pain',
  'un grille-pain':'electromenager/grille-pain',
  'un lave-vaisselle':'electromenager/lave-vaisselle',
  'un hôtel':'/lib/images/grammaire/fle/parcours/a2-mot-hotel',
  'un camping':'/lib/images/grammaire/fle/lexique/camping',
  'une maison':'maison/maison',
  'un logement':'maison/maison',
  'un cadeau':'/lib/images/grammaire/fle/parcours/a2-mot-cadeau',
  'la box internet':'technologie/routeur',
  'une électricienne':'/lib/images/grammaire/fle/vocabulaire/metier-electricienne',
  'une plombière':'/lib/images/grammaire/fle/vocabulaire/metier-plombiere',
  'une infirmière':'/lib/images/grammaire/fle/lexique/infirmiere',
  'des factures':'argent-administration/facture',
  'des photos':'loisirs/photo',
  'des plans':'/lib/images/grammaire/fle/supports/plan-logement',
  'un volet':'maison/volet',
  'une porte':'/lib/images/grammaire/fle/lexique/porte',
  'la porte':'/lib/images/grammaire/fle/lexique/porte',
  'des prises':'maison/prise',
  'une prise':'maison/prise',
  'des serrures':'maison/serrure',
  'des tables':'maison/table',
  'une lampe':'maison/lampe',
  'une douche':'hygiene/douche',
  'à la douche':'hygiene/douche',
  'un rouleau à peindre':'outils/rouleau-a-peindre',
  'une voiture':'transports/voiture',
  'sa voiture':'transports/voiture',
  'une moto':'transports/moto',
  'un chauffagiste':'/lib/images/tcf/catalogue/metiers/chauffagiste',
  'un peintre':'metiers/peintre',
  'un serrurier':'/lib/images/tcf/catalogue/metiers/serrurier',
  'une étagère':'maison/etagere',
  'une pince':'outils/pince-universelle',
  'un marteau':'outils/marteau',
  'une scie':'outils/scie',
  'un magasin':'ville/magasin',
  'un radiateur':'maison/radiateur',
  'du robinet':'hygiene/robinet',
  'du toit':'maison/toit',
  'de la fenêtre':'maison/fenêtre',
  'une fenêtre':'maison/fenêtre',
  'le tiroir':'maison/tiroir',
  'aux toilettes':'maison/toilettes',
  'au lavabo':'hygiene/lavabo',
  'son vélo':'transports/velo',
  'dans l’entrée':'/lib/images/maths/reperage/scenes/entree',
  'l’évier':'cuisine/evier',
  'un ballon':'sports/ballon-de-football',
  'une pierre':'/lib/images/maths/collections/problemes-illustres/pierre',
  'un orage':'meteo/orage',
  'une fête':'/lib/images/grammaire/fle/parcours/a2-mot-fete',
  'un déménagement':'actions/demenagement',
  'la baignoire':'/lib/images/tcf/qcm-audit/co57-baignoire',
}

const drawings:Record<string,string> = {
  'les pépins':'pepins', 'les assiettes':'assiettes', 'les sacs':'sacs', 'une compote':'compote',
  'un parapluie jaune':'parapluie-jaune', 'un parapluie bleu':'parapluie-bleu', 'un parapluie vert':'parapluie-vert',
  'sous le canapé':'telecommande-canape', 'dans le sac':'telecommande-sac',
  'assise':'assise', 'debout':'debout', 'couchée':'couchee',
}
// Une même réponse peut décrire plusieurs situations (« En face » dans le train
// ou dans la rue). Associer le dessin au document et au libellé avant le mélange.
const scenes:Record<string,Record<string,string>> = {
  ...coiffuresLecture,
  'Que fait Paco quand Hugo dit son nom ?': {
    'Il lève les oreilles.':'paco-oreilles', 'Il se cache.':'paco-cache', 'Il entre dans la pharmacie.':'paco-pharmacie',
  },
  'Où Tom est-il assis par rapport à la dame ?': {
    'En face.':'train-face', 'À côté.':'train-cote', 'Derrière.':'train-derriere',
  },
  'Que fait Bongo si le voisin lui dit « viens » en français ?': {
    'Il reste assis.':'chien-assis', 'Il court.':'chien-course', 'Il aboie.':'chien-aboie',
  },
  'Que font les deux hommes à midi ?': {
    'Ils mangent ensemble.':'alpage-repas', 'Ils dorment.':'alpage-sieste', 'Ils ouvrent la barrière.':'alpage-barriere',
  },
  'Que font les passagers pour Lausanne ?': {
    'Ils restent assis.':'voyageurs-assis', 'Ils descendent.':'voyageurs-descendent', 'Ils prennent un bus.':'voyageurs-bus',
  },
  'Que doit-elle apporter pour faire l’essai ?': {
    'Trois balles.':'jonglage-balles', 'Un gant.':'jonglage-gant', 'Deux billets.':'jonglage-billets',
  },
  'Quelle table Anna réserve-t-elle ?': {
    'La table ronde du fond.':'table-ronde', 'La grande table carrée.':'table-carree', 'La table de la terrasse.':'table-terrasse',
  },
  'Comment est le parapluie retrouvé ?': {
    'Sec.':'parapluie-jaune', 'Mouillé.':'parapluie-mouille', 'Cassé.':'parapluie-casse',
  },
}

const signs:Record<string,string> = {
  'le jaune':'jaune', 'le vert':'vert', 'le bleu':'bleu', 'le rouge':'rouge',
  'deux':'2', 'un':'1', 'trois':'3', 'quatre':'4', 'cinq':'5',
  'rien':'0 chf', 'cinq francs':'5 chf', 'dix francs':'10 chf',
  'une heure':'60 minutes', 'à midi':'12 h', 'à dix heures':'10 h', 'à quatorze heures':'14 h',
}

const folder='/lib/images/grammaire/fle/lectures/a1/'
const label=(text:string)=>text.replace(/\.$/,'')
function extra(prompt:string,text:string) {
  const key=label(text).toLowerCase()
  if (prompt==='Où le serveur retrouve-t-il le dernier ticket ?') {
    const ticket:Record<string,string>={'dans sa poche':'poche','sur la table':'table','dans la caisse':'caisse'}
    if (ticket[key]) return folder+'ticket-'+ticket[key]+'.webp'
  }
  if (key==='sur la table' && prompt.includes('télécommande')) return folder+'telecommande-table.webp'
  if (drawings[key]) return folder+drawings[key]+'.webp'
  const file=objects[key] ?? outings[key] ?? buffet[key] ?? home[key] ?? school[key] ?? routine[key]
  if (file) return flePicture((file.startsWith('/') ? file : '/lib/images/vocabulaire/'+file)+'.webp')
  const bare=key.replace(/^(un|une|le|la) /,'')
  return visual(signs[key] ?? key) ?? picture(bare) ?? picture('le '+bare) ?? picture('la '+bare)
}

function supportKind(prompt:string,values:string[]) {
  if (values.every(v=>/^\d{1,2} h( \d{2})?$/.test(v))) return 'heure'
  if (values.every(v=>/^\d+ francs?$/.test(v))) return 'prix'
  if (values.every(v=>/^\d+ ans$/.test(v))) return 'annees'
  if (values.every(v=>/^(À gauche|À droite|En face)$/.test(v))) return 'direction'
  if (values.every(v=>/^(Au rez-de-chaussée|Au premier étage|Au troisième étage)$/.test(v))) return 'etage'
  if (values.every(v=>/^(À midi|À minuit|À neuf heures)$/.test(v))) return 'heure'
  if (values.every(v=>/^(Dix minutes|Une heure|Cinquante minutes)$/.test(v))) return 'duree'
  if (values.every(v=>/^(Un an|(Deux|Sept|Huit|Neuf|Dix) ans)$/.test(v))) return 'annees'
  if (values.every(v=>/^(À Sierre|À Berne|À Nyon|À Verbier|À Zermatt|À Locarno|À Leysin)$/.test(v))) return 'ville'
  if (values.every(v=>/^(De )?(Sion|Sierre|Nyon|Lausanne|Genève|Neuchâtel|Zurich|Vevey|Leysin|Martigny|Berne)$/.test(v))) return 'ville'
  if (values.every(v=>/^(En )?(janvier|mars|avril|mai|juin|juillet)$/i.test(v))) return 'mois'
  if (values.every(v=>/^\d+$/.test(v))) return 'nombre'
  if (values.every(v=>/^[A-Z]$/.test(v))) return 'lettre'
  if (values.every(v=>/^\.[a-z]+$/.test(v))) return 'adresse'
  if (values.every(v=>/^\p{Ll}+$/u.test(v))) return 'mot'
  if (values.every(v=>/^(Mercredi à|Demain|Ce soir|Le (8|9|10)$|À midi|Le (premier|deuxième) (samedi|dimanche)|Dans une semaine|Dimanche dernier)/.test(v))) return 'date'
  if (values.every(v=>/^[\p{Lu}][\p{L}-]+( [\p{Lu}][\p{L}-]+)?$/u.test(v))
    && /prénom|nom|appelle|[Qq]ui |[Qq]uelle personne|carte|écrire|signature|badge|[Qq]uel mot/.test(prompt)) return 'badge'
  return 'bulle'
}

// Une carte par libellé et par usage. La permutation des choix n’intervient
// jamais dans le nom du fichier ni dans la présentation de la bonne réponse.
export function a1Visuals(prompt:string,values:string[]) {
  const scene=scenes[prompt]
  if (scene && values.every(value=>scene[value]))
    return {images:values.map(value=>folder+scene[value]+'.webp')}
  const nouns=values.map(text=>picture(text) ?? picture(plain(text)) ?? picture('le '+plain(text)) ?? picture('la '+plain(text)))
  const complete=(paths:(string|undefined)[])=>paths.every(Boolean) && new Set(paths).size===values.length
  if (complete(nouns)) return {images:nouns}
  const symbols=values.map(text=>visual(plain(text)))
  if (complete(symbols)) return {images:symbols}
  const pictures=values.map((text,i)=>extra(prompt,text) ?? nouns[i] ?? symbols[i])
  if (complete(pictures)) return {images:pictures}
  const labels=values.map(label)
  const kind=supportKind(prompt,labels)
  const images=labels.map(v=>{
    const slug=v.replace(/^[−-]/,'moins-').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/œ/g,'oe')
      .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
    return folder+kind+'-'+slug+'.webp'
  })
  return {images,kind,labels}
}

export function a1Choices(prompt:string,choices:Choice[]) {
  const {images}=a1Visuals(prompt,choices.map(c=>c.text))
  return choices.map((choice,i)=>({...choice,image:images[i]}))
}
