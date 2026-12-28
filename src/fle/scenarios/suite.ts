import type { Scene } from './scenes'

// Chaque piste d’un même sous-thème débouche sur une tâche différente.
export function apresEcoute(index:number,event:string,action:string):Scene {
  const task = action.charAt(0).toUpperCase()+action.slice(1)
  const titles = ['Une demande d’aide','Le rendez-vous décalé','Un rappel au groupe','Une démonstration',
    'Une photo à légender','Une consigne à vérifier','La fin de la séance']
  const title = titles[index]
  switch (index) {
    case 0: return [title,'Salut ! '+event+' Je dois '+action+'. Peux-tu m’aider cet après-midi ?',
      'Je suis libre de 14 h à 16 h. Ensuite je travaille. Si tu ne peux pas venir, envoie-moi ton idée par message.',
      ['Que faut-il faire ?',task+'.'],['À quel moment la personne demande-t-elle de l’aide ?','Cet après-midi.'],
      ['Comment aider si on ne peut pas venir ?','Envoyer une idée par message.'],
      'Répondez à cette demande. Proposez un moment pour aider et précisez ce que vous allez faire.',
      'Bonjour ! Je peux t’aider à 15 h. On va '+action+' ensemble.',
      'Prévoyez une autre solution si la rencontre est impossible.','Si on ne peut pas se voir, je t’enverrai un message.']
    case 1: return [title,'Message de Nadia. '+event+' Il faut '+action+'. Notre rendez-vous passe de 10 h à 11 h.',
      'La salle sera libre à 10 h 45. Préviens aussi les deux personnes qui ont reçu la première invitation sur papier.',
      ['Qui écrit ?','Nadia.'],['Quelle est la nouvelle heure ?','11 h.'],
      ['Qui risque de se tromper d’heure ?','Les deux personnes qui ont seulement la première invitation.'],
      'Prévenez le groupe. Indiquez la nouvelle heure et l’action à préparer.',
      'Bonjour, le rendez-vous est à 11 h. Nous allons '+action+'.',
      'Expliquez le changement et indiquez à qui transmettre le message.','La salle est occupée à 10 h. Prévenez aussi les personnes inscrites sur papier.']
    case 2: return [title,'Note pour le groupe. '+event+' Le groupe A doit '+action+'. Le groupe B prépare deux questions pour vendredi.',
      'Les deux équipes se retrouvent jeudi pour relire leurs notes. Chacune choisit une personne pour présenter le travail.',
      ['Que doit faire le groupe A ?',task+'.'],['Combien de questions le groupe B prépare-t-il ?','Deux.'],
      ['Que faut-il prévoir avant vendredi ?','Une relecture jeudi et le choix des porte-parole.'],
      'Vous êtes dans le groupe A. Écrivez une note pour rappeler votre mission et demandez une question au groupe B.',
      'Notre groupe va '+action+'. Pouvez-vous nous envoyer une de vos questions ?',
      'Proposez de présenter le résultat et rappelez le jour de la relecture.','On relit les notes jeudi. Je peux présenter le résultat.']
    case 3: return [title,'Invitation de Lina. '+event+' Pour la démonstration, je vais '+action+'. Venez à deux, à 9 h.',
      'Chaque équipe montre un exemple en une minute. La seconde personne explique une différence avec sa propre expérience.',
      ['Qui organise la démonstration ?','Lina.'],['Combien de personnes composent une équipe ?','Deux.'],
      ['Que fait la deuxième personne ?','Elle explique une différence avec son expérience.'],
      'Invitez un camarade à la démonstration. Présentez l’action prévue et indiquez l’heure.',
      'Tu viens avec moi à 9 h ? Lina va '+action+'.',
      'Proposez un partage des rôles.','Je montre un exemple et tu expliques la différence.']
    case 4: return [title,'Photo du cours. '+event+' La classe veut '+action+'. Il manque une légende sous la photo.',
      'La classe voisine utilisera la photo sans entendre le son. La légende doit donc préciser le côté du corps.',
      ['Que cherche la classe à faire ?',task+'.'],['Que manque-t-il ?','Une légende.'],
      ['Pourquoi nommer le côté ?','La classe voisine ne pourra pas écouter la consigne.'],
      'Écrivez la légende de cette photo en nommant la partie du corps et le geste.',event+' Le groupe va '+action+'.',
      'Ajoutez une indication pour faire le geste de l’autre côté.','Refais le même geste de l’autre côté.']
    case 5: return [title,'Jeu du miroir. '+event+' Il faut '+action+'. Ton partenaire fait le geste devant toi.',
      'Si les deux gestes sont différents, arrêtez le jeu et vérifiez la consigne avant de recommencer.',
      ['Quel est le nom du jeu ?','Le jeu du miroir.'],['Où est le partenaire ?','Devant toi.'],
      ['Quand faut-il arrêter le jeu ?','Quand les gestes sont différents.'],
      'Écrivez la règle du jeu pour une autre équipe. Nommez le geste à reproduire.',
      'Regarde ton partenaire. '+event+' Il faut '+action+'.',
      'Expliquez comment corriger une erreur.','Arrête le jeu et vérifie la consigne avant de recommencer.']
    default: return [title,'Fin de séance. '+event+' Pense à '+action+'. Repose-toi deux minutes.',
      'Pour la prochaine séance, note le côté utilisé en premier. Le groupe commencera par le côté opposé.',
      ['Que fait le pied ?','Il revient au sol.'],['Combien de temps dure le repos ?','Deux minutes.'],
      ['Pourquoi noter le côté ?','Pour commencer de l’autre côté à la prochaine séance.'],
      'Décrivez la fin de la séance et la durée de la pause.',event+' Je me repose deux minutes.',
      'Précisez le côté choisi pour la prochaine fois.','Aujourd’hui, je termine à droite. Je commencerai à gauche.']
  }
}
