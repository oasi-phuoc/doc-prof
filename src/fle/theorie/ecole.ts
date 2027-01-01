import type {Notion} from './model'
import lexique from '../dossier/banques.json'

export const ecole:Record<string,Notion[]>={
  'a1-l07':[{
    id:'cours-planning',title:'Le jour, l’heure et la durée',
    image:lexique['a1-l07'][2].image,alt:'Un emploi du temps.',
    scene:['Le cours commence [quel jour] ?','Lundi, [à neuf heures].','Il dure [combien de temps] ?','[Une heure]. Il finit à dix heures.'],
    rule:'Je choisis les mots de la question selon ce qui manque dans mon agenda.',
    head:['Je demande','On me répond'],
    rows:[['Le cours commence [quel jour] ?','[Mardi].'],['Il commence [à quelle heure] ?','[À huit heures].'],['Il dure [combien de temps] ?','[Une heure].']],
    change:'Le début ou la fin ?',why:'Pour connaître une heure précise, je peux demander quand la pause commence ou quand elle finit.',
    pairs:[['La pause [commence] à quelle heure ?','À dix heures.'],['Elle [finit] à quelle heure ?','À dix heures et quart.']],
    remember:'L’heure indique un moment. La durée indique le temps entre le début et la fin. Ici, la pause dure quinze minutes.',
  }],
}
export const estCeQue:Notion={
  id:'cours-est-ce-que',title:'Poser une question avec « est-ce que »',
  image:lexique['a1-l07'][1].image,alt:'Un agenda.',
  scene:['Je regarde mon agenda. Il manque une heure.','[À quelle heure est-ce que] le cours finit ?','À onze heures et demie.'],
  rule:'Je place les mots de la question au début. J’ajoute « est-ce que », puis je garde le sujet et le verbe dans cet ordre.',
  head:['Je commence par','Je continue avec'],
  rows:[['[Quel jour]','[est-ce que] le cours commence ?'],['[À quelle heure]','[est-ce que] la pause finit ?'],['[Combien de temps]','[est-ce que] le cours dure ?']],
  change:'Deux façons de demander',why:'Devant une voyelle, « que » devient « qu’ ». Je dis « est-ce qu’on ».',
  pairs:[['On commence [quel jour] ?','[Quel jour est-ce qu’]on commence ?'],['On finit [à quelle heure] ?','[À quelle heure est-ce qu’]on finit ?']],
  remember:'Je peux garder les mots de la question à la fin ou les placer devant « est-ce que ». Je demande la même chose.',
}
