import type {Notion} from './model'
import lexique from '../dossier/banques.json'

export const depannage:Record<string,Notion[]>={
  'a1-l05':[{
    id:'appareil-pouvoir',title:'Ce que je peux faire',
    image:lexique['a1-l05'][0].image,alt:'Un lave-linge.',
    scene:['Je [peux laver] mes draps ici ?','Non, le lave-linge est en panne.','Je [ne peux plus laver] mon linge ?','Si, la machine du fond fonctionne.'],
    rule:'Je change la forme de [pouvoir] avec le sujet. L’action qui suit reste à l’infinitif.',
    head:['Une personne','Plusieurs personnes'],
    rows:[['Je [peux] laver.','Nous [pouvons] laver.'],['Tu [peux] allumer le four.','Vous [pouvez] allumer le four.'],['Elle [peut] aspirer.','Elles [peuvent] aspirer.']],
    change:'Avant et maintenant',why:'« Pas » dit que c’est impossible. « Plus » ajoute que c’était possible avant.',
    pairs:[['Je n’ai pas de four.','Je [ne peux pas] cuire le pain.'],['Mon four marchait hier. Il est en panne.','Je [ne peux plus] cuire le pain.']],
    remember:'Pour demander de l’aide, je peux dire « Vous [pouvez regarder] le four ? ».',
  }],
  reparateurs:[{
    id:'intervention-venir',title:'Qui vient faire la réparation ?',
    image:lexique.reparateurs[0].image,alt:'Une plombière.',
    scene:['Qui [vient] demain ?','La plombière [vient réparer] le robinet.','Et pour la prise ?','Deux électriciens [viennent] vendredi.'],
    rule:'Pour annoncer une visite, je conjugue [venir]. Pour préciser le travail, j’ajoute un verbe à l’infinitif.',
    head:['Une personne','Plusieurs personnes'],
    rows:[['Je [viens] contrôler la porte.','Nous [venons] demain.'],['Tu [viens] ce matin ?','Vous [venez] à 8 h ?'],['Il [vient] installer le four.','Ils [viennent] à midi.']],
    change:'Une équipe ou deux personnes ?',why:'Le mot « équipe » est au singulier. Avec « les techniciens », le verbe est au pluriel.',
    pairs:[['[L’équipe] de deux personnes','L’équipe [vient réparer] le four.'],['[Deux personnes]','Deux personnes [viennent réparer] le four.']],
    remember:'Le travail annoncé reste à l’infinitif. « La serrurière [vient changer] la serrure à 9 h. »',
  }],
  pannes:[{
    id:'probleme-prendre',title:'Prendre rendez-vous, prendre note ou prendre une photo',
    image:lexique.pannes[1].image,alt:'Une fuite d’eau.',
    scene:['Le robinet fuit.','Vous [prenez une photo] de la fuite ?','Oui, et je [prends rendez-vous] ?','Oui, pour demain. Je [prends note] de votre adresse.'],
    rule:'Je choisis une expression complète. Je [prends rendez-vous] pour fixer une visite. Je [prends note] pour garder une information écrite. Je [prends une photo] pour montrer le problème.',
    head:['Seul','À plusieurs'],
    rows:[['Je [prends] note.','Nous [prenons] note.'],['Tu [prends] une photo.','Vous [prenez] une photo.'],['Elle [prend] rendez-vous.','Elles [prennent] rendez-vous.']],
    change:'Je réponds au concierge',why:'Si je réponds pour moi, je dis « je ». Si je réponds pour deux personnes, je dis « nous ».',
    pairs:[['Vous prenez note du prix ?','Oui, je [prends] note du prix.'],['Vous prenez une photo ?','Oui, nous [prenons] une photo.']],
    remember:'Avec « ils » ou « elles », j’écris deux n dans [prennent].',
  }],
}
