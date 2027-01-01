import type {Notion} from './model'
import lexique from '../dossier/banques.json'

export const residence:Record<string,Notion[]>={
  'a1-l06':[{
    id:'immeuble-consigne',title:'Une consigne pour les habitants',
    image:lexique['a1-l06'][7].image,alt:'Un portail en métal.',
    scene:['Le portail est encore ouvert.','On peut mettre une affiche ?','Oui. Écrivez « [Fermez] le portail ».'],
    rule:'Pour m’adresser à plusieurs habitants, je garde le verbe de « vous » et je retire le sujet. C’est l’impératif.',
    head:['Je décris une action','Je demande une action'],
    rows:[['Vous [fermez] le portail.','[Fermez] le portail.'],['Vous [rangez] la poussette.','[Rangez] la poussette.'],['Vous [prenez] l’escalier.','[Prenez] l’escalier.']],
    change:'Un message court sur une affiche',why:'Je garde le lieu ou l’objet pour que tout le monde comprenne la consigne.',
    pairs:[['Vous laissez le passage libre.','[Laissez le passage libre.]'],['Vous baissez les volets.','[Baissez les volets.]']],
    remember:'« Fermez le portail. » et « Fermez le portail ! » donnent la même consigne.',
  }],
  qualites:[{
    id:'voisins-conseil',title:'Sois ou soyez pour donner un conseil',
    image:lexique.qualites[2].image,alt:'Un homme attend son tour.',
    scene:['La porte est encore fermée !','Madame, [soyez patiente], s’il vous plaît.','Et toi, Léo, [sois patient] aussi.'],
    rule:'Avec une personne que je tutoie, je dis [sois]. Avec une personne que je vouvoie ou plusieurs personnes, je dis [soyez].',
    head:['À qui je parle','Mon conseil'],
    rows:[['Une amie','[Sois patiente.]'],['Une voisine que je vouvoie','[Soyez patiente.]'],['Deux voisines','[Soyez patientes.]'],['Deux voisins','[Soyez patients.]']],
    change:'Le verbe reste le même, l’adjectif change',why:'Avec « soyez », je regarde si je parle à une ou à plusieurs personnes.',
    pairs:[['Madame, soyez [discrète].','Mesdames, soyez [discrètes].'],['Monsieur, soyez [poli].','Messieurs, soyez [polis].']],
    remember:'Je peux dire « Soyez calme » à une seule personne. À deux personnes, j’écris « Soyez calmes ».',
  }],
  animaux:[{
    id:'animaux-permission',title:'Les animaux et le règlement',
    image:lexique.animaux[0].image,alt:'Un chien.',
    scene:['Je peux entrer avec mon chien ?','Oui, [vous pouvez entrer] avec un chien en laisse.','Et dans la cour ?','Non, [vous ne pouvez pas entrer] avec un chien.'],
    rule:'Le règlement dit ce que j’ai le droit de faire. Après [vous pouvez] ou [vous ne pouvez pas], le verbe reste à l’infinitif.',
    head:['Panneau du jardin','Réponse au locataire'],
    rows:[['Chiens autorisés','Vous [pouvez entrer] avec un chien.'],['Chiens interdits','Vous [ne pouvez pas entrer] avec un chien.']],
    change:'Je vérifie la condition',why:'Si le panneau précise « en laisse », cette condition fait partie de la réponse.',
    pairs:[['Chien en laisse accepté','Vous [pouvez entrer] avec un chien en laisse.'],['Chien sans laisse interdit','Vous [ne pouvez pas entrer] avec un chien sans laisse.']],
    remember:'Un animal barré indique une interdiction. La règle peut changer selon le lieu.',
  }],
  voisinage:[{
    id:'buanderie-affiche',title:'Les règles de la buanderie',
    image:lexique.voisinage[0].image,alt:'Un couloir à garder libre.',
    scene:['Je laisse mon panier ici ?','Non, [ne laissez pas] le panier dans le passage.','D’accord, je le range.'],
    rule:'Pour interdire une action aux voisins, je mets [ne] avant le verbe et [pas] après. Devant une voyelle, j’écris [n’].',
    head:['Je demande une action','J’interdis cette action'],
    rows:[['Fermez le local.','[Ne] fermez [pas] le local.'],['Ouvrez la porte.','[N’]ouvrez [pas] la porte.'],['Entrez ici.','[N’]entrez [pas] ici.']],
    change:'Quand l’article change',why:'Dans ces interdictions, « des » ou « du » devient [de]. Devant une voyelle, j’écris [d’].',
    pairs:[['Laissez [des] sacs ici.','Ne laissez pas [de] sacs ici.'],['Collez [des] affiches.','Ne collez pas [d’]affiches.']],
    remember:'J’écris « Ne fermez pas » ou « N’ouvrez pas ». Je garde « pas » après le verbe.',
  }],
}

export const reglementBuanderie:Notion={
  id:'buanderie-rappel',title:'Les règles de la buanderie',
  image:lexique['a1-l05'][0].image,alt:'Le lave-linge de la buanderie.',
  scene:['Je peux laver mes draps ce soir ?','Oui, mais [il faut réserver].','Et la nuit ?','[Il ne faut pas utiliser] la machine la nuit.'],
  rule:'Pour expliquer le règlement, je dis [il faut] ou [il ne faut pas]. Je garde le verbe de l’action à l’infinitif.',
  head:['Sur l’affiche','Je donne la règle'],
  rows:[['Réservez votre tour.','[Il faut réserver] votre tour.'],['Lavez le sol.','[Il faut laver] le sol.'],['Ne courez pas ici.','[Il ne faut pas courir] ici.']],
  change:'Je reconnais l’infinitif',why:'La négation entoure « faut ». L’action vient ensuite.',
  pairs:[['N’ouvrez pas le local.','[Il ne faut pas ouvrir] le local.'],['Ne prenez pas la clé.','[Il ne faut pas prendre] la clé.']],
  remember:'« Il faut réserver » est une obligation. « Il ne faut pas entrer » est une interdiction.',
}
