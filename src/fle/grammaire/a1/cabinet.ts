import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// Le nom a son article sur la carte du patient. Le groupe qui suit mal
// peut dépendre du genre, du nombre ou de la voyelle initiale.
const localisation=lines(`
le genou/J’ai/droit après la course
la tête/Tu as/depuis ce matin
la cheville/Luc a/gauche après le match
le ventre/Ma fille a/en sortant de l’école
l’estomac/Il a/après les repas
les muscles/Nous avons/après la randonnée
le cœur/Elle a/dans les virages
la gorge/Vous avez/quand vous parlez
les talons/Les danseurs ont/avec ces chaussures
la poitrine/La patiente a/depuis son réveil
la nuque/Mon frère a/devant son écran
les pieds/J’ai/après une journée debout
l’épaule/Tu as/droite quand tu portes ton sac
les oreilles/Le bébé a/cette nuit
le dos/Le livreur a/depuis mardi
les genoux/Les joueurs ont/en montant les escaliers
l’oreille/Ma mère a/gauche pendant le vol
le pied/Vous avez/droit après la chute
la jambe/J’ai/gauche
les chevilles/La marcheuse a/après dix kilomètres
le bras/Le jardinier a/gauche en fin de journée
la main/Salma a/droite quand elle écrit
l’œil/Mon voisin a/gauche depuis hier soir
les épaules/Nous avons/avec nos sacs à dos
le talon/Tu as/quand tu cours
la dent/J’ai/du fond depuis lundi
les jambes/Elles ont/à la fin du voyage
le muscle/Il a/de la cuisse gauche
l’orteil/Mon fils a/depuis le choc
le genou/La gardienne a/gauche quand elle saute
la tête/Nous avons/dans cette pièce bruyante
les bras/Les déménageurs ont/depuis le week-end
l’oreille/J’ai/droite quand je nage
le ventre/Tu as/avant ton examen
la cheville/Vous avez/droite depuis votre promenade
les yeux/L’élève a/après la lecture
la gorge/Les chanteuses ont/depuis le concert
l’épaule/Le nageur a/gauche au réveil
le coude/Ma sœur a/droit en jouant au tennis
les doigts/Tu as/quand tu joues du piano
la poitrine/J’ai/depuis une heure
le dos/Nous avons/après le déménagement
l’estomac/Le patient a/le soir
les dents/Mon neveu a/quand il mange froid
la nuque/Vous avez/après ce long trajet
le poignet/Emma a/gauche depuis samedi
les mains/Les mécaniciens ont/par temps froid
l’œil/Le photographe a/droit le soir
la jambe/Le cycliste a/droite après la montée
les pieds/Les enfants ont/dans leurs nouvelles bottes`)

export const douleur=makeBank('a1-l13',
  'Après « avoir mal », choisissez au, à la, à l’ ou aux selon le nom.',
  'Écrivez toute la phrase avec avoir mal en gardant les précisions.',
  localisation.map((row,i)=>{
    const [carte,sujet,fin]=row.split('/')
    const nom=carte.replace(/^(les? |la |l’)/,'')
    const n=carte.startsWith('les ')?3:carte.startsWith('le ')?0:carte.startsWith('la ')?1:2
    const groupe=['au','à la','à l’','aux'][n]
    const regle=['À et le donnent au.','À la devant un nom féminin singulier.','Avant la voyelle, gardez l’apostrophe sans espace.','À et les donnent aux au pluriel.'][n]
    const source=sujet+' mal ('+carte+') '+fin+'.'
    const autres=['au','à la','à l’','aux'].filter(t=>t!==groupe)
    return task(sujet+' mal ['+groupe+']'+(n===2?'':' ')+nom+' '+fin+'.',
      [autres[i%3],autres[(i+1)%3]],source,'Reliez « mal » à « '+carte+' ».',
      '« '+source+' » Comment préciser où se situe la douleur ?',carte,regle)
  }),2)

const symptomes=lines(`
J’/ai/de la fièvre depuis hier
Ma fille/est/malade ce matin
Les élèves/ont/un mal de tête après le trajet
Tu/as/froid sous cette couverture
Nous/sommes/fatigués après la nuit blanche
Vous/avez/une douleur dans le dos
Je/suis/enroué depuis le concert
Les enfants/sont/pâles en sortant du bus
Mon père/a/un rhume depuis lundi
Tu/es/allergique au pollen
Nous/avons/chaud dans cette salle
Les sportives/ont/des frissons après la course
La patiente/est/faible au réveil
J’/ai/le nez bouché le soir
Le bébé/a/une toux sèche la nuit
Mes collègues/sont/absents pour cause de grippe
Vous/êtes/malade depuis plusieurs jours
Tu/as/la nausée en voiture
Le patient/a/du mal à respirer
Ma sœur et moi/avons/mal au ventre depuis le repas
La danseuse/est/pâle après le spectacle
Les joueuses/sont/épuisées à la fin du match
J’/ai/des douleurs dans les jambes
Tu/es/fatiguée après ton travail
Notre fils/a/les yeux rouges ce matin
Vous/avez/la bouche sèche au réveil
Je/suis/absente à cause de mon rhume
Les jumelles/ont/la gorge irritée
Nous/sommes/malades depuis le week-end
Le cuisinier/est/allergique aux noix
Tu/as/une forte fièvre cette nuit
Mon voisin/a/une douleur au bras gauche en bougeant
Vos parents/sont/fatigués après le voyage
J’/ai/des frissons dans la soirée
Vous/êtes/pâle aujourd’hui
Les voisins/ont/le nez qui coule
Je/suis/malade dans le train
Ma mère/a/un mal de tête au bureau
Tu/es/enrouée ce soir
Nous/avons/du mal à dormir avec cette toux
Les enfants/sont/allergiques aux chats
L’apprentie/est/absente à cause de la grippe
Vous/avez/froid dans la salle d’attente
J’/ai/une allergie aux arachides
Le gardien/a/la tête qui tourne
Nous/sommes/enrhumés depuis jeudi
Tu/as/les mains très froides
Le petit/est/chaud au toucher
Mes amis/ont/mal à la gorge après la fête
Je/suis/très fatigué depuis mon retour`)

const etat=makeBank('symptomes',
  'Je suis malade, j’ai un rhume. Distinguez être pour un état et avoir pour un symptôme ou une sensation.',
  'Donnez la phrase du patient avec être ou avoir au présent.',
  symptomes.map((row,i)=>{
    const [sujet,verbe,fin]=row.split('/')
    const avoir=['ai','as','a','avons','avez','ont']
    const etre=['suis','es','est','sommes','êtes','sont']
    const sensation=avoir.includes(verbe)
    const liste=sensation?avoir:etre
    const n=liste.indexOf(verbe)
    const personne=sujet==='J’'?'J’':sujet+' '
    const source=(sujet==='J’'?'Je':sujet)+' (être ou avoir) '+fin+'.'
    const inf=sensation?'avoir':'être'
    const erreurs=[(sensation?etre:avoir)[n],liste[(n+2+i%3)%6]]
    return task(personne+'['+verbe+'] '+fin+'.',erreurs,source,
      'Choisissez le verbe et conjuguez-le au présent.',
      '« '+source+' » Comment décrire ce que ressent la personne ?',
      sensation?'Symptôme ou sensation':'État de la personne',
      'Ici, choisissez « '+inf+' ». Avec ce sujet, écrivez « '+verbe+' ».')
  }),2)

// L’accueil propose une réponse. Distinguer le renseignement attendu
// pour demander puis confirmer un autre créneau.
const accueil=lines(`
À quelle heure/commence la consultation de mardi/À neuf heures.
Quel jour/le dentiste peut me recevoir/Jeudi prochain.
Avec qui/ai-je rendez-vous demain/Avec la docteure Rossi.
Pouvez-vous/déplacer ma visite de contrôle/Oui, je vous propose vendredi matin.
Est-ce que/le cabinet ouvre samedi/Non, il est fermé le week-end.
Quand/dois-je rappeler le secrétariat/Après la pause de midi.
Où/se trouve le nouveau cabinet/Au premier étage.
À quelle heure/doit-on arriver jeudi pour le formulaire/À huit heures et quart.
Quel jour/les enfants viennent pour le contrôle/Mercredi.
Avec qui/est la visite du matin/Avec le médecin de famille.
Pouvez-vous/me confirmer la nouvelle date/Oui, votre rendez-vous est le 6 mai.
Est-ce que/je peux venir après le travail/Oui, il reste une place à dix-huit heures.
Quand/la secrétaire va-t-elle me rappeler/Dans dix minutes.
Où/attendre avant la consultation/Dans la salle près de la fenêtre.
À quelle heure/finit le dernier rendez-vous/À dix-sept heures trente.
Quel jour/le cabinet ferme plus tôt/Le vendredi.
Avec qui/passez-vous le prochain entretien/Avec la nouvelle infirmière.
Pouvez-vous/m’envoyer un message de confirmation/Oui, je vous écris maintenant.
Est-ce que/vous avez une place avant mon départ/Oui, lundi à onze heures.
Quand/mon médecin revient-il de vacances/La semaine prochaine.
Où/déposer la carte d’assurance/Sur le comptoir de l’accueil.
À quelle heure/le docteur reçoit-il ma fille/À quatorze heures.
Quel jour/ma consultation est possible cette semaine/Mardi.
Avec qui/faut-il fixer la date du contrôle/Avec la secrétaire médicale.
Pouvez-vous/avancer mon rendez-vous de vendredi/Oui, venez plutôt mercredi.
Est-ce que/mardi matin est possible/Non, je travaille le matin.
Quand/allez-vous prévenir les autres patients/Tout de suite après notre appel.
Où/est la salle pour le contrôle des yeux/Au bout du couloir.
À quelle heure/le secrétariat répond-il le matin/À huit heures et demie.
Quel jour/avez-vous une place libre l’après-midi/Jeudi.
Avec qui/peut-on parler de cette annulation/Avec le responsable du cabinet.
Pouvez-vous/répéter l’heure de mon prochain rendez-vous/Oui, c’est à quinze heures.
Est-ce que/le médecin est disponible cet après-midi/Non, il est en visite à domicile.
Quand/reprendre contact après le rendez-vous/Dans deux semaines.
Où/dois-je signer le formulaire d’inscription/Ici, en bas de la feuille.
À quelle heure/dois-je passer pour le carnet de santé/À midi.
Quel jour/le docteur travaille au centre médical/Le lundi.
Avec qui/avez-vous parlé au téléphone/Avec votre assistante.
Pouvez-vous/annuler la consultation de demain/Oui, je retire votre nom de la liste.
Est-ce que/je dois apporter mon carnet ce soir/Oui, apportez-le avec votre carte.
Quand/vais-je recevoir la nouvelle date/À la fin du mois.
Où/dois-je me présenter pour la visite de lundi/À l’accueil de la clinique.
À quelle heure/le cabinet ouvre de nouveau après la pause/À treize heures.
Quel jour/êtes-vous libre toute la matinée/Vendredi.
Avec qui/mon fils a-t-il son rendez-vous/Avec le pédiatre.
Pouvez-vous/noter mon nouveau numéro de téléphone/Oui, je vous écoute.
Est-ce que/je peux réserver deux places de suite/Non, il reste un seul rendez-vous.
Quand/dois-je prévenir le cabinet en cas d’absence/La veille de la consultation.
Où/a lieu le rendez-vous de demain/À la clinique du lac.
Pouvez-vous/proposer une date après le 15 juin/Oui, le 19 juin à dix heures.`)

const reponses:Record<string,[string,string,string]>={
  'À quelle heure':['Avec qui','Quel jour','La réponse donne une heure précise.'],
  'Quel jour':['Où','À quelle heure','La réponse donne un jour de la semaine.'],
  'Avec qui':['Quand','Où','La réponse nomme une personne.'],
  'Pouvez-vous':['Quel jour','Est-ce que','Pour demander un service, placez « pouvez-vous » devant l’infinitif.'],
  'Est-ce que':['Avec qui','Pourquoi','La réponse commence par oui ou non.'],
  Quand:['Où','Avec qui','La réponse indique un moment.'],
  Où:['Quand','Avec qui','La réponse indique un endroit.'],
}
const secretariat=makeBank('consultation',
  'Demandez le jour, l’heure, le lieu ou la personne. Pour déplacer un rendez-vous, dites « Pouvez-vous… ? ».',
  'Recopiez la question qui correspond à la réponse du cabinet.',
  accueil.map(row=>{
    const [mot,suite,reponse]=row.split('/')
    const [faux,autre,raison]=reponses[mot]
    const phrase=suite+' ?'
    const source='… '+phrase+' → '+reponse
    return task('['+mot+'] '+phrase,[faux,autre],source,
      'Trouvez le début de la question.',reponse+' Comment commencer la question « … '+phrase+' » ?',
      reponse,raison)
  }),2)

export const cabinet=[douleur,etat,secretariat]
