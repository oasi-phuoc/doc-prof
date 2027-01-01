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
}
