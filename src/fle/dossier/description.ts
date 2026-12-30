import type { Lesson } from './debut'
import type { Text } from './ecrits'

export const descriptionLessons:Record<'descriptionLieu'|'caractere',Lesson>={
  descriptionLieu:{
    title:'La description du lieu', heading:'C’est, il y a, il est',
    goal:'Je peux nommer un objet et dire où il est.',
    situation:'À la maison, la cage est ouverte. Vous aidez votre amie à retrouver son oiseau.',
    material:'Montrer la cage. Déplacer un crayon autour d’une boîte pour faire varier les positions.',
    rule:'Je nomme avec « c’est ». Je dis ce que je vois avec « il y a ». Je situe avec « il est » ou « elle est ».',
    phrases:[['Qu’est-ce que c’est ?','C’est une cage.'],['Qu’est-ce que tu vois ?','Il y a un oiseau.'],['Où est la cage ?','Elle est sur la table.'],['Et l’oiseau ?','Il est à gauche de la cage.']],
    exercises:[['Qu’est-ce que c’est ? … une cage.', 'C’est','Il est'],['Dans la cage, … deux oiseaux.','il y a','il est'],['Où est le canari ? … sur la table.','Il est','C’est'],['La cage ? … près du lit.','Elle est','Il y a'],['Dans la pièce, … une fenêtre.','il y a','elle est'],['Qui chante ? … mon oiseau.','C’est','Il est']],
    practice:[['La cage est vide. Le canari est posé dessus. Il est…','sur la cage.'],['Un oiseau est au milieu de deux cages. Il est…','entre les cages.']],
    roles:['Vous cherchez votre oiseau. Demandez où il est. Vérifiez sa position.','Vous voyez l’oiseau sous la table, à droite du sac. Aidez votre amie à le retrouver.'],
    example:'Il y a une cage. Elle est sur la table.',
    dialogue:['Tu vois ma cage ?','Oui, elle est sur la table.','Et mon oiseau ?','Il est sous la table, à droite du sac.','Merci, je le vois !'],
    check:['Je nomme ce que je vois.','Je distingue la gauche et la droite.','Je situe un objet par rapport à un autre.'],
    transfer:'Décrivez deux objets dans votre classe. Dites où ils sont.',
    model:'Il y a un sac. Il est sous la table. La table est devant la fenêtre.',
  },
  caractere:{
    title:'Le caractère', heading:'Le caractère avec être et un adjectif',
    goal:'Je peux décrire le caractère d’une personne.',
    situation:'Vous cherchez un camarade pour travailler à deux. Vous expliquez votre choix.',
    material:'Faire jouer deux façons d’attendre son tour. Partir des actions, sans juger les élèves.',
    rule:'Je dis « elle est patiente » ou « elle a de la patience ».',
    phrases:[['Comment est Sami ?','Il est calme.'],['Comment est Lina ?','Elle est patiente.'],['Pourquoi tu choisis Lina ?','Elle a de la patience.'],['Et toi ?','Je suis timide.']],
    exercises:[['Lina … patiente.','est','a'],['Sami … de la patience.','a','est'],['Tu … très calme.','es','as'],['Nous … du courage.','avons','sommes'],['Mes amis … gentils.','sont','ont'],['Vous … de l’humour.','avez','êtes']],
    practice:[['Il aide ses amis. Il est…','gentil.'],['Elle attend sans se fâcher. Elle est…','patiente.']],
    roles:['Vous cherchez un partenaire pour lire. Expliquez que vous avez besoin de temps.','Présentez une personne patiente. Donnez un exemple de ce qu’elle fait.'],
    example:'Lina est patiente. Elle attend quand je cherche un mot.',
    dialogue:['Avec qui veux-tu lire ?','Avec Lina.','Pourquoi ?','Elle est patiente. Elle me laisse le temps de lire.','Oui, elle a beaucoup de patience.'],
    check:['Je nomme une qualité.','J’accorde l’adjectif avec la personne.','Je donne un exemple pour expliquer mon choix.'],
    transfer:'Présentez une personne que vous connaissez. Donnez une qualité et un exemple.',
    model:'Sami est gentil. Il aide les nouveaux élèves. Il a de la patience.',
  },
}
export const descriptionTexts:Record<keyof typeof descriptionLessons,[Text,Text]>={
  descriptionLieu:[
    ['Un mot de Léa','La cage est sur la table. Il y a des graines dans le sac, à gauche de la cage. Merci de nourrir mon oiseau !',[['Où est la cage ?','Sur la table.'],['Où est le sac ?','À gauche de la cage.'],['Que demande Léa ?','De nourrir son oiseau.']],'Dites à Léa où vous avez posé le sac.','Bonjour Léa, le sac est maintenant sous la table.'],
    ['La clé de la maison','Devant la porte, il y a deux pots. La clé est sous le petit pot, à droite. Après la visite, laisse la clé dans la boîte aux lettres.',[['Combien de pots y a-t-il ?','Deux.'],['Où est la clé au début ?','Sous le petit pot.'],['Où laisser la clé ?','Dans la boîte aux lettres.']],'Indiquez où trouver la clé et où la laisser.','La clé est sous le petit pot. Après la visite, laisse-la dans la boîte aux lettres.'],
  ],
  caractere:[
    ['Un binôme','Je lis avec Sami. Il est patient. Il attend quand je cherche un mot. Il est aussi très gentil. Il me prête ses livres.',[['Qui lit avec moi ?','Sami.'],['Pourquoi est-il patient ?','Il attend.'],['Que prête Sami ?','Ses livres.']],'Présentez un camarade de classe.','Nina est gentille. Elle me prête ses notes.'],
    ['Le groupe de lecture','Lina est timide. Elle préfère lire à deux. Nora a de la patience. Elle aide Lina à lire les mots longs. Ensemble, elles préparent un texte pour la classe.',[['Qui est timide ?','Lina.'],['Comment Nora aide-t-elle Lina ?','Elle aide à lire les mots longs.'],['Que préparent-elles ?','Un texte.']],'Écrivez à Nora pour la remercier. Expliquez pourquoi vous aimez lire avec elle.','Merci Nora. Tu es patiente. Tu me laisses du temps pour lire.'],
  ],
}
