import { lieux as prepositionsLieu, saisons as prepositionsSaisons } from './prepositions/formats'
import { parcoursDeterminants } from './determinants'
import { rencontres } from './rencontres/modeles'
import { parcoursCahier } from './cahier'

// Les numéros 1 à 16 restent réservés aux fiches déjà composées.
// Chaque atelier possède un support, un objectif et une consigne propres.
export type Etape = [titre:string, consigne:string, quantite:number, capacite:number, critere:string]
const anciensLieux:Record<number,Etape>={
  101:['Nommer ou décrire ?','Observez la flèche. Reliez chaque question à sa réponse.',3,50,'« C’est » nomme l’objet indiqué. « Il y a » indique ce qu’on voit à cet endroit.'],
  102:['Choisir entre « c’est » et « il y a »','Au marché, lisez la question du client et entourez le bon début de réponse.',4,50,'Pour nommer un objet, on dit « c’est ». Pour indiquer une présence, on dit « il y a ».'],
}
const scenesLieu:Record<number,Etape>={
  103:['Deux légendes pour une image','Complétez chaque légende avec « c’est » ou « il y a ». La flèche indique l’objet à nommer.',3,50,'La première lettre prend une majuscule en début de phrase.'],
  104:['Le détail disparu','Comparez A et B. Écrivez ce qu’il y a dans A et qui manque dans B. Utilisez le repère donné.',3,50,'La phrase commence par « Il y a » ou par le lieu.'],
  105:['Nommer l’objet indiqué','Lisez la légende et regardez la flèche. Répondez avec « c’est » et le nom de l’objet.',3,50,'La flèche montre un seul objet. On utilise « un » ou « une ».'],
  106:['Décrire le bureau','Écrivez deux phrases. Nommez l’objet indiqué avec « c’est ». Dites ensuite ce qu’il y a à côté.',2,50,'La première phrase nomme l’objet. La deuxième décrit ce qui se trouve à côté.'],
  107:['Vrai ou faux ?','Observez la scène. Cochez « vrai » ou « faux » pour chaque phrase.',6,9,'Pour les phrases fausses, le corrigé donne la bonne position.'],
  108:['Qu’est-ce que c’est ?','Trouvez l’objet à l’aide de chaque indice. Répondez par une phrase avec « c’est ».',5,7,'On nomme un seul objet à la fois.'],
  109:['Qu’est-ce qu’il y a ?','Observez l’image. Répondez à chaque question avec « il y a ».',5,7,'Acceptez toute réponse qui correspond à l’image.'],
  110:['Décrire la scène','Pour chaque paire, situez le premier élément par rapport au second. Écrivez une phrase avec « il y a ».',5,12,'Plusieurs réponses sont possibles si les deux éléments et leur position sont respectés.'],
}
const parcoursObjets:Record<number,Etape>={...anciensLieux,...scenesLieu}
const lieux:Record<number,Etape>={
  98:['La bonne forme','Soulignez la bonne forme dans chaque phrase.',6,60,'Pour présenter, utilisez « c’est » au singulier et « ce sont » au pluriel. Pour dire ce qui se trouve dans un lieu, utilisez « il y a ».'],
  99:['Compléter avec aide','Complétez les phrases avec les formes proposées.',6,60,'Vous pouvez utiliser chaque forme plusieurs fois.'],
  100:['Compléter sans aide','Complétez chaque phrase avec la bonne forme.',6,60,'« Il y a » ne change pas au pluriel.'],
  ...scenesLieu,
}
const portrait:Record<number,Etape>={
  1401:['Quel mot est décrit ?','Soulignez le sujet ou le nom que décrit l’adjectif en gras.',8,48,'Avec être, repérez le sujet. Avec avoir, cherchez le nom qui porte la qualité.'],
  1402:['L’accord avec le sujet','Avec « être », accordez l’adjectif entre parenthèses avec le sujet.',10,48,'Le sujet donne son genre et son nombre à l’adjectif.'],
  1403:['L’accord avec le nom','Avec « avoir », accordez l’adjectif entre parenthèses avec le nom qu’il décrit.',10,48,'Regardez le nom après avoir. Cheveux et yeux sont masculins pluriels.'],
  1404:['La bonne forme','Soulignez l’adjectif qui convient et réécrivez la phrase.',6,48,'Vérifiez qui ou ce que décrit chaque adjectif.'],
  1405:['Changer de sujet','Réécrivez les deux phrases avec le nouveau sujet. Gardez les mêmes détails physiques.',4,48,'Avec être, l’adjectif suit le nouveau sujet. Avec avoir, il reste accordé avec le même nom.'],
  1406:['Corriger l’accord','Chaque phrase contient une erreur d’accord. Corrigez-la et réécrivez la phrase.',5,48,'Modifiez seulement la forme de l’adjectif.'],
  1407:['Décrire une personne','Présentez chaque personne en trois phrases. Accordez les adjectifs de la fiche comme dans l’exemple.',2,10,'Donnez le prénom, puis décrivez la personne avec être et ses cheveux et ses yeux avec avoir.'],
}
const anciensPortraits:Record<number,Etape>={
  111:['Le portrait mystère','Lisez les deux indices. Écrivez la lettre du bon portrait.',3,12,'Vérifiez la taille et la longueur des cheveux. Un seul indice ne suffit pas.'],
  112:['Être ou avoir ?','Reliez les deux moitiés de chaque phrase.',5,50,'Avec être, décrivez la personne. Avec avoir, précisez la partie du corps.'],
  113:['Qui est décrit ?','Soulignez le mot décrit par chaque adjectif en gras.',6,50,'L’adjectif décrit la personne, les cheveux ou les yeux.'],
  114:['Les légendes de l’album','Observez les portraits. Complétez les légendes. Accordez les adjectifs entre parenthèses.',3,20,'Vérifiez l’accord avec la personne, puis avec les cheveux ou les yeux.'],
  115:['Changez de personnage','Réécrivez les deux phrases avec le nouveau sujet.',3,50,'Le verbe suit le sujet. Les cheveux et les yeux sont toujours au pluriel.'],
  116:['Une erreur au casting','Corrigez l’accord de l’adjectif. Réécrivez la phrase.',5,50,'Une seule erreur dans chaque phrase.'],
  117:['Faites reconnaître un personnage','Cachez le prénom demandé. Écrivez trois indices avec être et avoir. Lisez-les à votre partenaire.',2,12,'Acceptez toute description qui donne la taille, un détail des cheveux et la couleur des yeux. Le partenaire doit reconnaître une seule personne.'],
}
const caractere:Record<number,Etape>={
  121:['Qui parle ?','Identifiez la personne ou le groupe qui parle. Écrivez une phrase avec l’adjectif indiqué.',3,50,'Repérez l’action, puis accordez l’adjectif avec la personne ou le groupe.'],
  122:['De qui parle-t-on ?','Soulignez les prénoms dans la première phrase et le pronom qui les reprend dans la deuxième.',5,50,'Le pronom reprend une personne ou tout le groupe.'],
  123:['La fiche de l’équipe','Complétez la fiche. Accordez l’adjectif entre parenthèses.',6,50,'Observez le pronom pour trouver le genre et le nombre.'],
  124:['Seul ou à plusieurs','Réécrivez chaque phrase avec le nouveau sujet.',4,50,'Accordez le verbe et l’adjectif. Au masculin pluriel, un x final reste un x.'],
  125:['Un témoignage à corriger','Corrigez l’accord de l’adjectif. Réécrivez chaque phrase.',5,50,'Gardez le même adjectif et corrigez sa terminaison.'],
  126:['Les bénévoles','Écrivez deux phrases avec être. Décrivez une personne, puis les deux bénévoles. Accordez les adjectifs.',3,50,'Exemples possibles. Acceptez toute formulation qui respecte les deux descriptions et les accords.'],
}
const calendrier:Record<number,Etape>={
  131:['Le rendez-vous unique','Entourez le rendez-vous qui a lieu une seule fois. Complétez la phrase avec le jour.',2,50,'Le jour seul correspond à une seule marque. Avec « le », l’activité revient chaque semaine.'],
  132:['Le planning','Entourez le groupe qui convient pour chaque activité.',6,50,'Une seule fois cette semaine, sans article. Chaque semaine, avec « le ».'],
  133:['Une séance déplacée','Écrivez le jour habituel et le jour de cette semaine. Suivez le modèle.',3,50,'L’activité reste la même. Seul le jour de cette semaine change.'],
  134:['L’annonce à vérifier','Le rendez-vous a lieu une seule fois. Remplacez le groupe de temps par le jour et son numéro.',2,50,'Avec le numéro, les deux formes sont possibles. Le rendez-vous est unique.'],
  135:['Dicter deux rendez-vous','Dictez le jour habituel et le rendez-vous de cette semaine. Votre partenaire les note. Changez de rôle.',3,50,'Réponse possible. « Tous les lundis » convient aussi pour « le lundi ». Vérifiez les deux jours et le sens.'],
}
const mois:Record<number,Etape>={
  141:['Les avis à classer','Écrivez la lettre de chaque billet dans le bon groupe.',3,12,'Avec « en », seul le mois est connu. Avec « le » et un numéro, le jour est précis.'],
  142:['Le début de l’annonce','Entourez le bon mot pour compléter chaque phrase.',6,50,'Devant un mois seul, choisissez « en ». Devant le numéro du jour, choisissez « le ».'],
  143:['Préciser la date','Lisez l’affiche. Réécrivez le message avec la date exacte.',4,50,'Remplacez « en » par « le » et ajoutez le numéro du jour. Pour le premier jour, écrivez « 1er ».'],
  144:['Le jour reste à confirmer','Le jour reste à confirmer. Réécrivez chaque annonce avec le mois seul.',5,50,'Gardez le même événement et le même mois. Enlevez le jour et remplacez « le » par « en ».'],
  145:['Les deux annonces','Écrivez une phrase par annonce. Donnez le mois, puis la date précise.',3,50,'Exemples de réponses. Acceptez une autre phrase qui garde la même information avec « en » puis « le ».'],
}
const heure:Record<number,Etape>={
  161:['Quelle heure ou à quelle heure ?','Reliez chaque question à sa réponse.',4,50,'« Il est » donne l’heure. « À » indique l’horaire demandé.'],
  162:['Les deux messages','Complétez chaque paire de messages avec « Il est » et « à ».',4,50,'Repérez l’action. Son horaire commence par « à ».'],
  163:['De l’heure au programme','Écrivez l’horaire de chaque action. Gardez la même heure.',4,50,'Écrivez d’abord l’action, puis « à » et l’heure.'],
  164:['Les panneaux à corriger','Corrigez chaque panneau. Réécrivez la phrase avec le bon horaire.',5,50,'Remplacez « il est » par « à » après l’action. Gardez midi et minuit sans ajouter « heures ».'],
  165:['Un message à un collègue','Écrivez deux phrases. Donnez l’heure actuelle, puis indiquez l’heure de l’action.',3,50,'Réponses possibles. Acceptez aussi « huit heures quinze » pour « huit heures et quart », par exemple. Gardez « Il est » puis « à ».'],
}
const saisons:Record<number,Etape>={
  151:['Les saisons du programme','Reliez chaque début de phrase à la bonne saison. Aidez-vous des images.',4,50,'Seul « printemps » prend « au ». Les trois autres saisons prennent « en ».'],
  152:['Le calendrier de la commune','Écrivez « au » ou « en » devant chaque saison.',8,50,'On écrit « au printemps », « en été », « en automne » et « en hiver ».'],
  153:['L’activité déplacée','Réécrivez la phrase avec la nouvelle saison. Gardez la même activité.',4,50,'Gardez la même activité. Avec printemps, on dit « au ». Pour les autres saisons, on dit « en ».'],
  154:['Les cartes de vœux','Repérez la carte grâce à la date. Complétez le message avec « à », « au » ou « à la ».',4,4,'On dit « à Noël » et « à Pâques ». On garde « la » devant « Saint-Valentin ». Avec « le Nouvel An », on dit « au Nouvel An ».'],
  155:['L’affiche annuelle','Écrivez deux phrases pour chaque affiche. Indiquez une activité par phrase et précisez quand elle a lieu.',3,50,'Réponse possible. Les deux activités, la saison et la fête doivent figurer sur l’affiche avec les bonnes prépositions.'],
}
const invitations:Record<number,Etape>={
  171:['Les invitations croisées','Lisez les messages. Écrivez qui invite et qui reçoit chaque invitation.',2,50,'Le prénom du début indique qui reçoit le message. La signature indique qui invite.'],
  172:['La carte déchirée','Complétez chaque carte avec « par » et « pour ».',4,50,'« Par » indique qui invite. « Pour » indique l’occasion.'],
  173:['Qui peut venir ?','Lisez les deux agendas. Écrivez deux phrases avec « pouvoir ». Qui peut venir ? Qui ne peut pas venir ?',2,50,'Une personne est libre. L’autre travaille à cette heure. Écrivez « peut venir » ou « ne peut pas venir ».'],
  174:['La réponse envoyée trop vite','Vous voulez venir. Votre planning a changé. Corrigez chaque message.',3,50,'Quand vous êtes libre, retirez « ne » et « pas ». Quand vous travaillez, placez-les autour de « peux ».'],
  175:['Deux destinataires','Invitez un ami, puis votre professeure. Utilisez le verbe « vouloir ». Donnez le jour et l’heure.',3,50,'Réponse possible. Gardez le même horaire. À un ami, dites « tu veux ». À votre professeure, dites « vous voulez ».'],
  176:['La réponse à envoyer','Vous travaillez le jour proposé. Remerciez, refusez avec « ne … pas » et proposez un autre jour.',2,50,'Réponse possible. Vérifiez le remerciement, le refus avec « ne … pas » et la proposition d’un des deux jours libres.'],
  181:['Les responsables','Reliez chaque sujet à la tâche qui convient.',4,50,'Avec nous, le verbe se termine par -ons. Avec vous, il se termine par -ez.'],
  182:['Le planning de la fête','Observez les images. Conjuguez les verbes entre parenthèses au présent.',6,50,'Cherchez qui fait chaque action. Deux prénoms reliés par « et » demandent la terminaison -ent.'],
  183:['Un bénévole de plus','Réécrivez la tâche avec les deux prénoms. Accordez le verbe.',4,50,'Le sujet passe du singulier au pluriel. Le verbe en -er se termine par -ent.'],
  184:['L’erreur de la liste','Corrigez le verbe de la dernière tâche. Réécrivez cette phrase.',3,50,'Les deux premières tâches sont correctes. Gardez le sujet et corrigez seulement la terminaison du dernier verbe.'],
  185:['Notre équipe','Présentez les préparatifs. Écrivez votre tâche avec « je », puis la tâche du groupe avec « nous ».',3,50,'Réponses possibles. Utilisez j’ devant une voyelle et -ons avec nous.'],
}
// La fête a sa propre section de grammaire entre les invitations et le buffet.
export function indexTheorie(unit:string,id:number){
  if(unit!=='a1-l03')return 0
  return id>=181?2:id>=173?1:0
}
const buffet:Record<number,Etape>={
  191:['Deux gestes au buffet','Observez les images. Complétez avec « apporte » ou « partage ».',2,2,'Arriver avec la salade, c’est apporter. Donner une part du gâteau, c’est partager.'],
  192:['Les inscriptions au buffet','Lisez les deux notes. Écrivez un message avec « je », puis un avec « nous ».',3,50,'Écrivez « j’apporte » et « je partage ». Avec « nous », ajoutez un e dans « partageons ».'],
  193:['De vous à nous','Réécrivez les phrases avec « nous ». Gardez la même tâche.',5,50,'« Vous partagez » devient « nous partageons ». « Vous apportez » devient « nous apportons ».'],
  194:['La liste commune','Une personne se désiste. Écrivez la phrase avec les deux nouveaux responsables.',3,50,'Les deux prénoms forment un sujet pluriel. Le verbe se termine par « ent ».'],
  195:['Le buffet à deux','Parlez à une amie. Posez la question avec « tu », puis proposez ce que votre groupe apporte avec « nous ».',2,50,'Réponse possible. Deux répliques suffisent. On écrit « tu apportes » et « nous apportons ».'],
}
const adresse:Record<number,Etape>={
  201:['Suivre la livraison','Reliez chaque objet à la bonne suite.',2,6,'Après « un » ou « une », retrouvez le même objet avec « le », « la » ou « l’ ».'],
  202:['Lire le message','Ajoutez « le », « la » ou « l’ » devant le nom déjà présenté.',5,50,'Le nom est déjà connu. Devant une voyelle, « le » et « la » deviennent « l’ ».'],
  203:['Reconnaître le même lieu','Entourez l’article qui reprend le même lieu dans la deuxième phrase.',3,12,'Le lieu est déjà connu. Utilisez « le » ou « la » pour le reprendre.'],
  204:['Laisser un mot','Présentez l’objet reçu. Répétez son nom pour dire où il est.',3,50,'Réponse possible. Vérifiez le premier article, la reprise du même nom et le lieu. Acceptez une autre formulation qui garde ces trois éléments.'],
}
const logements:Record<number,Etape>={
  211:['Classer les offres','Classez les offres en cochant la colonne « un », « une » ou « des ».',6,22,'Avec une seule offre, utilisez « un » ou « une ». Avec plusieurs offres, choisissez « des ».'],
  212:['Lire la vitrine','Comptez les logements et entourez la bonne légende.',4,22,'Une image représente une offre. Comptez les offres et restez attentif au genre du nom.'],
  213:['Mettre à jour une annonce','Retirez le logement déjà loué. Écrivez ce qui reste avec son article.',4,11,'Le nom revient au singulier. Vérifiez son article.'],
  214:['Dicter une offre','Décrivez les deux biens à louer. Commencez par « Je propose ».',2,55,'Réponse possible. Vérifiez les deux types de biens et leur nombre. Les deux ordres sont acceptés.'],
}
const pieces:Record<number,Etape>={
  221:['Légender le plan','Ajoutez « le », « la », « l’ » ou « les » à chaque légende.',5,21,'Repérez les murs qui séparent les pièces. Pour les toilettes, on dit toujours « les ».'],
  222:['Suivre la visite','Reliez chaque annonce à son plan. Écrivez 1 ou 2.',4,18,'Comptez les espaces séparés. « Les » désigne ici les deux pièces ou les deux espaces.'],
  223:['Comparer deux plans','Mettez la légende au pluriel.',3,9,'Utilisez « les » et ajoutez un « s » au nom de ces pièces.'],
  224:['Prévoir les travaux','Nommez les pièces marquées d’une croix. Commencez par « Je repeins ».',2,36,'Réponse possible. Gardez les deux pièces marquées et leur article. Acceptez les deux ordres.'],
}
const appareils:Record<number,Etape>={
  231:['Tester les appareils','Entourez la possibilité qui convient.',3,14,'Quand l’appareil fonctionne, je peux l’utiliser. En cas de panne, je ne peux pas l’utiliser.'],
  232:['Repérer deux verbes','Soulignez « pouvoir » conjugué. Entourez le verbe à l’infinitif.',5,50,'Le premier verbe change avec le sujet. Le deuxième verbe reste à l’infinitif.'],
  233:['Comparer avant et après','Réécrivez la phrase avec « ne … plus » après la panne.',3,50,'Placez « ne » avant « peux » et « plus » après. Gardez l’action à l’infinitif.'],
  234:['Demander de l’aide','Lisez le message de panne. Posez une question avec « Vous pouvez » et l’aide indiquée.',3,50,'Réponse possible. Vérifiez le sujet « vous », la forme « pouvez » et l’action à l’infinitif. Acceptez aussi une formule de politesse.'],
}
const reparateurs:Record<number,Etape>={
  241:['Lire le planning','Entourez « vient » ou « viennent ».',4,50,'Avec « l’équipe », écrivez « vient » même si elle comprend deux personnes. Avec « deux personnes », écrivez « viennent ».'],
  242:['Compléter l’appel','L’accueil parle à un artisan. Complétez les deux répliques avec « venir » au présent.',3,50,'L’accueil dit « vous venez ». L’artisan parle de lui et dit « je viens ». Le second verbe reste à l’infinitif.'],
  243:['Préciser le travail','Reliez chaque début de phrase au travail qui convient.',3,50,'Vérifiez que le travail annoncé résout le problème. Le nom du métier seul ne donne pas la réponse.'],
  244:['Annoncer la visite','Écrivez qui vient, à quelle heure et pour quel travail. Utilisez « venir » suivi d’un infinitif.',3,50,'Réponse possible. Accordez « venir » avec le sujet. Gardez le travail à l’infinitif. L’heure peut aussi commencer la phrase.'],
}
const pannes:Record<number,Etape>={
  251:['Trier les messages','Reliez chaque demande du concierge à une action.',3,50,'Pour fixer une visite, je prends rendez-vous. Pour écrire, je prends note. Pour envoyer une image, je prends une photo.'],
  252:['Reprendre la demande','Passez du concierge au locataire. Complétez avec « prendre » au présent.',3,50,'Le concierge dit « vous prenez ». Une personne répond « je prends ». Pour deux personnes, elle dit « nous prenons ».'],
  253:['Corriger le journal','Remplacez le sujet par celui du groupe. Réécrivez la phrase complète.',3,50,'Je → nous prenons. Tu → vous prenez. Il ou elle → ils ou elles prennent. Gardez la même démarche.'],
  254:['Confirmer au concierge','Répondez au concierge avec « nous » et « prendre ».',3,50,'Réponse possible. Un groupe répond « nous prenons » et précise ce qu’il fait.'],
}
const hall:Record<number,Etape>={
  261:['Reconnaître une consigne','Cochez la phrase à l’impératif.',3,50,'Avec « vous », on décrit une action. La consigne à l’impératif commence par le verbe.'],
  262:['Placer les affiches','Reliez chaque affiche au lieu concerné.',3,7,'La consigne doit correspondre à ce que montre la photo. Les deux phrases sont à l’impératif.'],
  263:['Raccourcir la note','Transformez la deuxième phrase en consigne pour les habitants. Gardez la même action.',4,50,'Retirez le sujet « vous ». Gardez le verbe et son complément. Acceptez le point ou le point d’exclamation.'],
  264:['Écrire aux locataires','Écrivez une affiche par problème. Utilisez le verbe proposé à l’impératif pour plusieurs personnes.',2,12,'Réponses possibles. Une consigne par problème, le verbe sans « vous » et le lieu ou l’objet utile. Acceptez les deux ponctuations.'],
}
const voisins:Record<number,Etape>={
  271:['Choisir un conseil','Vous parlez à un ami. Lisez le geste demandé et entourez le conseil le plus précis.',3,50,'Le geste indique la qualité. Pour un ami, dites « sois » avec l’adjectif au masculin singulier.'],
  272:['Distinguer tu et vous','Observez les deux destinataires. Écrivez « sois » ou « soyez ».',4,50,'Avec un ami que vous tutoyez, dites « sois ». Avec une personne que vous vouvoyez ou plusieurs personnes, dites « soyez ».'],
  273:['Accorder le conseil','Réécrivez le conseil pour les personnes indiquées. Accordez l’adjectif.',4,24,'Le titre indique le genre et le nombre. « Madame » est au singulier et « Mesdames » est au pluriel.'],
  274:['Apaiser une attente','Donnez un conseil avec « soyez » et l’adjectif proposé. Accordez-le.',3,12,'Réponse possible. Acceptez les conseils qui conviennent à la situation. Vérifiez « soyez » puis l’accord avec les deux personnes.'],
}
const buanderie:Record<number,Etape>={
  281:['Lire le règlement','Soulignez les deux mots de l’interdiction.',5,50,'La négation entoure le verbe. Devant une voyelle, « ne » devient « n’ ».'],
  282:['Vérifier un panneau','Lisez chaque panneau. Barrez la phrase qui dit le contraire.',3,50,'La phrase barrée demande de faire ce qui est interdit. Gardez la consigne négative.'],
  283:['Remettre les mots dans l’ordre','Remettez les mots dans l’ordre pour écrire chaque interdiction.',3,50,'Gardez le groupe avec « n’ » en un seul mot. Placez « pas » juste après le verbe.'],
  284:['Proposer une solution','Observez l’objet. Écrivez une interdiction avec « laisser », puis une solution avec « mettre ». Adressez-vous aux voisins.',2,8,'Réponse possible. Gardez les deux lieux et le même objet. Acceptez aussi une reprise par un pronom.'],
  285:['Expliquer la règle','Expliquez chaque interdiction à un voisin. Commencez par « Il ne faut pas » et utilisez l’infinitif indiqué.',4,50,'Placez « ne » et « pas » autour de « faut ». Le deuxième verbe reste à l’infinitif.'],
  286:['Vérifier les usages','Permission, obligation ou souhait ? Complétez avec « peux », « dois » ou « veux ».',3,51,'Je peux quand on me donne la permission. Je dois quand c’est obligatoire. Je veux quand c’est mon souhait.'],
}
const animaux:Record<number,Etape>={
  291:['Décoder le panneau','Cochez la phrase conforme au panneau.',3,50,'La barre signifie « vous ne pouvez pas ». Ici, c’est une règle du lieu.'],
  292:['Comparer les lieux','Complétez avec « pouvez » ou « ne pouvez pas » selon le lieu.',3,50,'L’action reste la même. Seule la règle du lieu change.'],
  293:['Répondre au locataire','Lisez la règle indiquée. Répondez au locataire par une phrase avec « vous pouvez » ou « vous ne pouvez pas ».',3,50,'Acceptez la réponse avec ou sans « oui » ou « non ». Gardez l’infinitif, l’animal et le lieu.'],
  294:['Annoncer un changement','Le règlement a changé. Écrivez la nouvelle règle pour le même lieu. Commencez par « Vous ».',2,50,'La nouvelle règle change seulement la permission. Gardez l’action, le lieu et les conditions, par exemple « en laisse ».'],
}
const classe:Record<number,Etape>={
  301:['Identifier le groupe','Qui agit ? Le professeur tutoie chaque élève. Écrivez la lettre de la scène A, B ou C.',3,50,'A pour une seule personne tutoyée. B pour plusieurs élèves. Avec C, la personne qui parle participe aussi.'],
  302:['Passer le relais','Vous parlez à toute la classe. Réécrivez chaque consigne pour plusieurs élèves.',4,50,'Gardez la même action. La forme pour plusieurs élèves correspond à « vous », sans écrire ce pronom.'],
  303:['Participer','Vous participez aussi. Proposez la même action avec la forme de « nous » à l’impératif.',4,50,'La personne qui parle fait partie du groupe. Écrivez le verbe sans « nous ».'],
  304:['Travailler en binôme','Vous tutoyez votre partenaire. Écrivez une consigne pour cette personne, puis une proposition pour vous deux.',2,50,'Réponse possible. La première action concerne une seule personne. À la seconde, les deux personnes participent.'],
}
const planning:Record<number,Etape>={
  311:['Lire l’horaire','Reliez chaque question à la bonne indication de l’emploi du temps.',2,50,'Le jour indique une date dans la semaine. Le début indique une heure. La durée mesure le temps de l’activité.'],
  312:['Interroger le secrétariat','Lisez la réponse du secrétariat. Complétez avec « Quel jour » ou « Combien de temps ».',4,50,'Pour une date, demandez « Quel jour ? ». Pour une durée en minutes ou en heures, demandez « Combien de temps ? ».'],
  313:['Changer la forme','Placez les mots de la question au début. Ajoutez « est-ce que » et écrivez toute la question.',3,50,'Gardez le sujet devant le verbe. Devant « un » ou « une », écrivez « est-ce qu’ ».'],
  314:['Remplir son agenda','Écrivez deux questions. Demandez le jour, puis l’heure de début de l’activité.',2,50,'Réponse possible. Acceptez aussi les questions avec « est-ce que ». Vérifiez le jour puis l’heure de début.'],
}
const campus:Record<number,Etape>={
  321:['Reconnaître la réponse','Cochez « Où ? » pour un lieu ou « Comment ? » pour un chemin.',4,50,'Un étage, un numéro de salle ou une position indiquent un lieu. Un geste à faire, comme « tournez », indique le chemin.'],
  322:['Choisir le bon accord','Entourez « quel » ou « quelle » dans chaque question.',4,50,'On dit « un étage » et « une salle ». Écrivez « À quel étage » et « Dans quelle salle ».'],
  323:['Rectifier la demande','La réponse donne une salle. Remplacez la question sur le chemin par une question avec « salle ».',3,50,'Réponse possible. Acceptez aussi « Dans quelle salle est-ce que… ? » si la question garde la même activité.'],
  324:['Trouver la bibliothèque','Vous partez de l’entrée. Le signe « ? » indique le lieu recherché. Demandez sa position avec « où », puis le chemin avec « comment ».',1,11,'Réponse possible. Précisez le lieu dans la première question et le départ dans la seconde. Le plan montre le chemin depuis l’entrée.'],
}
const materiel:Record<number,Etape>={
  331:['Lire une consigne','À quelle question répond la partie soulignée ? Cochez la bonne question.',3,50,'« Quoi » demande l’action. « Avec quoi » demande l’outil. « Combien de » demande le nombre.'],
  332:['Retrouver le mot interrogatif','Lisez la réponse. Complétez avec « quoi », « avec quoi », « combien de » ou « combien d’ ».',4,50,'« Avec » indique l’outil. Un nombre répond à « combien de ». Devant une voyelle, écrivez « combien d’ ».'],
  333:['Emprunter l’outil','Demandez l’objet qui manque à un ami, puis au professeur. Utilisez « pouvoir » et « prêter ».',1,10,'Réponse possible. Dites « tu peux » à un ami et « vous pouvez » au professeur. Ajoutez « me prêter » et le nom de l’objet.'],
  334:['Préparer un poste','Écrivez deux questions pour préparer l’atelier. Demandez le nombre d’objets, puis l’outil.',2,50,'Réponse possible. Acceptez les formulations qui précisent le nom après « combien de » et demandent l’outil avec « avec quoi ».'],
}
const devoirs:Record<number,Etape>={
  341:['Annoter le cahier','Lisez la note. Reliez chaque question à son information en écrivant la réponse sur le trait.',2,50,'« Qui » demande une personne, « quoi » une tâche et « pour quand » le jour où le travail doit être prêt.'],
  342:['Retrouver la question','Lisez la réponse puis complétez avec « qui » ou « quoi ».',4,50,'Au début de la question, « Qui » demande une personne. Après le verbe, « quoi » demande ce qu’il faut préparer.'],
  343:['Distinguer deux jours','Le jour annoncé est faux. Corrigez la réponse avec « pour » et le bon jour.',2,50,'Le premier jour est celui de la consigne. « Pour » indique le jour où le travail doit être prêt.'],
  344:['Aider un absent','Votre ami a manqué le cours. Écrivez ses deux questions sur le travail et la date. Répondez à chaque question.',1,50,'Réponse possible. Acceptez une question sur la tâche et une sur la date limite. Les réponses doivent reprendre les deux informations du cahier.'],
}
const inscription:Record<number,Etape>={
  351:['Classer les demandes','Cochez la question à laquelle le secrétariat peut répondre par « oui » ou « non ».',3,50,'« Est-ce que » en début de phrase demande une confirmation. « Où », « quand » et « combien » demandent un renseignement.'],
  352:['Compléter le formulaire','Il manque la date de retrait. Écrivez une question avec « quand » pour le secrétariat.',3,12,'Réponse possible. Acceptez une question avec « quand » qui mentionne le retrait et le bon document.'],
  353:['Vérifier une condition','Transformez chaque phrase en question. Commencez par « Est-ce que » ou « Est-ce qu’ ».',4,50,'Gardez le sujet devant le verbe. Devant une voyelle, écrivez « Est-ce qu’ ». Ajoutez le point d’interrogation.'],
  354:['Retirer sa carte','Au guichet, demandez poliment le prix puis le lieu de retrait. Vouvoyez la personne.',2,12,'Réponse possible. Vérifiez les deux demandes, le vouvoiement et la formule de politesse. Acceptez une reprise du nom par un pronom.'],
}
const tempsJournee:Record<number,Etape>={
  361:['Suivre la frise','Reliez « d’abord » à la première action et « enfin » à la dernière.',2,50,'Lisez les heures de gauche à droite. Le premier geste ouvre le récit. Le dernier le termine.'],
  362:['Relier deux scènes','Complétez avec « d’abord », « puis » ou « enfin ».',2,50,'Au début, écrivez « D’abord ». Au milieu, « Puis » relie deux actions. À la fin, écrivez « Enfin ».'],
  363:['Changer le jour','Lisez les deux entrées. Pour aujourd’hui, choisissez « le matin » ou « ce matin ». Écrivez la phrase complète.',3,50,'« Le matin » indique ici une habitude. « Ce matin » situe une action le jour où je parle.'],
  364:['Raconter un parcours','Racontez les trois actions dans l’ordre avec « je ». Commencez par « D’abord ».',2,50,'Réponse possible. Vérifiez les trois gestes, leur ordre et les verbes avec « je ». Acceptez aussi « ensuite » à la place de « puis ».'],
}
const rituels:Record<number,Etape>={
  371:['Reconnaître le groupe','Reliez les bulles aux personnes qui parlent.',2,50,'« Je me » désigne une personne qui parle. Avec « nous nous », plusieurs personnes parlent ensemble.'],
  372:['Rétablir les pronoms','Ajoutez « me », « te » ou « se » dans chaque phrase.',3,50,'Avec « je », écrivez « me ». Avec « tu », écrivez « te ». Avec « il », « elle », « ils » ou « elles », écrivez « se ».'],
  373:['Parler à deux','Commencez par « Nous ». Écrivez toute la phrase.',3,50,'Le premier « nous » est le sujet. Le deuxième fait partie du verbe. Le verbe se termine ici par « ons ».'],
  374:['Comparer les routines','Décrivez les deux scènes avec le verbe indiqué. Donnez les heures.',2,50,'Le pronom « se » reste le même avec une ou plusieurs personnes. Pour un groupe, le verbe prend « ent ».'],
}
const toilette:Record<number,Etape>={
  381:['Comparer deux gestes','Soulignez les deux formes du pronom devant les verbes.',3,50,'« Me », « te » et « se » perdent le e devant une voyelle ou un h muet. Soulignez aussi l’apostrophe.'],
  382:['Réparer les apostrophes','Réécrivez les légendes. Corrigez les espaces et les apostrophes si nécessaire.',3,50,'Aucun espace autour de l’apostrophe. Écrivez « tu t’habilles » et « tu te laves ». Gardez les légendes déjà correctes.'],
  383:['Changer de geste','Remplacez le premier geste par le second. Gardez le sujet et le reste de la phrase.',3,50,'Gardez la même personne. Vérifiez si le nouveau verbe commence par une voyelle ou un h muet.'],
  384:['Dicter les légendes','Écrivez les deux étapes avec « je ». Une phrase sous chaque image.',2,50,'Les phrases commencent par « Je me » ou « Je m’ ». L’apostrophe est collée au verbe.'],
}
const troisRepas:Record<number,Etape>={
  391:['Lire le menu romand','Reliez les repas aux heures du menu. Répondez à la question avec « on ».',2,50,'Dans ce foyer suisse romand, le déjeuner est le matin, le dîner à midi et le souper le soir. Retrouvez l’heure précise dans le menu.'],
  392:['Ajouter le repère','Complétez avec « le » ou « à ».',3,50,'On dit « le matin » et « le soir ». On dit « à midi » et « à » devant une heure.'],
  393:['Passer à on','Remplacez « nous » par « on ». Écrivez la phrase complète.',3,50,'Avec « on », le verbe est au singulier, comme avec « il » ou « elle ».'],
  394:['Préciser l’invitation','Vous hésitez entre midi et le soir. Demandez l’heure, puis confirmez avec « on ».',2,50,'Réponse possible. Acceptez toute demande d’heure claire. La confirmation doit reprendre l’heure donnée par votre hôte avec « on » et un verbe au singulier.'],
}
const quotidien:Record<number,Etape>={
  401:['Lire une semaine','Lisez les cinq jours. Complétez avec « toujours » ou « jamais ».',2,50,'« Toujours » correspond ici aux cinq jours. S’il n’y a aucune activité de ce type, écrivez « jamais » avec « ne » ou « n’ ».'],
  402:['Comparer les fréquences','Reliez chaque activité du relevé à « souvent » ou « parfois ».',3,50,'Pour ce relevé, une ou deux fois correspondent à « parfois ». Quatre ou cinq fois correspondent à « souvent ».'],
  403:['Rectifier une activité','Le relevé indique zéro. Corrigez la phrase avec « ne… jamais ».',3,50,'Placez « ne » ou « n’ » avant le verbe et « jamais » après. « Du vélo » devient « de vélo ».'],
  404:['Expliquer un changement','Comparez les deux semaines avec « parfois » et « toujours ». Écrivez une phrase par semaine.',1,50,'Réponse possible. Vérifiez l’activité et le nombre de jours de chaque semaine. L’adverbe se place après le verbe.'],
}
const collections:Record<string,Record<number,Etape>>={...parcoursCahier,...parcoursDeterminants,descriptionLieu:lieux,portrait,caractere,dateInvitation:calendrier,mois,saisons:prepositionsSaisons,heureInvitation:heure,'a1-l03':invitations,buffet,adresse,logements,'a1-l04':pieces,'a1-l05':appareils,reparateurs,pannes,'a1-l06':hall,qualites:voisins,voisinage:buanderie,animaux,vieClasse:classe,'a1-l07':planning,campus,materiel,devoirs,inscription,
  tempsJournee,rituels,'a1-l08':toilette,troisRepas,quotidien}
const archives:Record<string,Record<number,Etape>>={descriptionLieu:{...prepositionsLieu,...anciensLieux},portrait:anciensPortraits,saisons}
export function anciensAteliers(unit:string){ return archives[unit] }
export const quantites = new Map(Object.values({...collections,...rencontres}).flatMap(t=>
  Object.entries(t).map(([code,e])=>[Number(code),e[2]] as const)))
export function debutAtelier(unit:string,id:number) {
  // Les scènes illustrées gardent leur propre ordre, y compris pour les tirages enregistrés.
  const parcours=unit==='descriptionLieu' && parcoursObjets[id] ? parcoursObjets : ateliers(unit,[id])
  return Object.entries(parcours).reduce((n,[code,e])=>Number(code)<id?n+e[2]:n,0)
}
export function ateliers(unit:string,ids?:number[]) {
  // Les fiches enregistrées conservent leur ancien parcours et ses banques.
  if(unit==='descriptionLieu' && ids?.some(id=>prepositionsLieu[id]))return prepositionsLieu
  if(unit==='descriptionLieu' && ids?.some(id=>anciensLieux[id]))return parcoursObjets
  if(ids?.some(id=>archives[unit]?.[id]))return archives[unit]
  if(parcoursDeterminants[unit] && ids?.some(id=>parcoursCahier[unit]?.[id]))return parcoursCahier[unit]
  return collections[unit]
}
export function etape(unit:string,id:number):Etape|undefined { return collections[unit]?.[id] ?? archives[unit]?.[id] ?? parcoursCahier[unit]?.[id] ?? rencontres[unit]?.[id] }
