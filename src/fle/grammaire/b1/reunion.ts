import { cap, lines } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// L’intention est explicitement donnée. Le sujet peut être différent de
// la personne qui annonce la décision. Les autres formes changent le mode
// ou la personne, en gardant le verbe de la situation.
const meeting = lines(`
nous/réservions/réservons/réservez/la salle de vingt places avant mardi/réserver
tu/prennes/prends/preniez/le dossier des inscriptions/prendre
vous/fassiez/faites/fassions/le point sur le budget/faire
nous/soyons/sommes/soyez/quinze à la réunion/être
Milan/confirme/confirmera/confirment/le montant de la location/confirmer
les bénévoles/apportent/apporteront/apporte/les affiches du quartier/apporter
je/prépare/préparerai/préparions/la feuille de présence/préparer
vous/veniez/venez/venions/à quatorze heures/venir
chaque équipe/ait/a/ayons/un responsable/avoir
les invités/sachent/savent/sache/où trouver la salle/savoir
nous/notions/notons/notiez/le numéro de réservation/noter
tu/sois/es/soyez/à la porte pour accueillir le groupe/être
la secrétaire/envoie/enverra/envoient/le compte rendu avant vendredi/envoyer
vous/puissiez/pouvez/puissions/ouvrir les fenêtres/pouvoir
nous/finissions/finissons/finissiez/à temps pour rendre les clés/finir
les responsables/vérifient/vérifieront/vérifie/le nombre de chaises/vérifier
le trésorier/paie/paiera/paient/la réservation cette semaine/payer
nous/recevions/recevons/receviez/le programme à l’avance/recevoir
les groupes/désignent/désigneront/désigne/une personne pour prendre des notes/désigner
tu/aies/as/ayez/une copie du plan/avoir
la présidente/lise/lit/lisent/le courrier de la commune/lire
vous/laissiez/laissez/laissions/le passage libre/laisser
je/retire/retirerai/retirions/la clé à l’accueil/retirer
nos collègues/écrivent/écriront/écrive/le nom de chacun sur les badges/écrire
nous/choisissions/choisissons/choisissiez/une date de remplacement/choisir
chacun/prenne/prend/prennent/une chaise en entrant/prendre
nous/ayons/avons/ayez/du temps pour les questions/avoir
ma collègue/présente/présentera/présentent/le projet au groupe/présenter
vous/proposiez/proposez/proposions/une idée pour la fête/proposer
les bénévoles/puissent/peuvent/puisse/participer à distance/pouvoir
le groupe/fasse/fait/fassent/une pause après le vote/faire
tu/viennes/viens/veniez/avec une personne du quartier/venir
la réunion/commence/commencera/commencent/par un tour de table/commencer
nous/discutions/discutons/discutiez/des activités du samedi/discuter
les participants/soient/sont/soit/assis en cercle/être
la coordinatrice/lance/lancera/lancent/la discussion sur les dépenses/lancer
vous/preniez/prenez/prenions/la parole en premier/prendre
nos partenaires/donnent/donneront/donne/leur avis sur les horaires/donner
le groupe/utilise/utilisera/utilisent/le tableau blanc pour les idées/utiliser
tu/puisses/peux/puissiez/animer un petit groupe/pouvoir
le responsable/voie/voit/voient/le plan de salle avant la séance/voir
vous/acceptiez/acceptez/acceptions/de relire les notes/accepter
les familles/soient/sont/soit/invitées à la prochaine rencontre/être
nous/partagions/partageons/partagiez/les tâches entre les équipes/partager
le comité/obtienne/obtient/obtiennent/une réduction sur la location/obtenir
les nouveaux membres/fassent/font/fasse/connaissance pendant la pause/faire
tu/proposes/proposeras/proposent/une façon de ranger les tables/proposer
nous/gardions/gardons/gardiez/le dernier quart d’heure pour le bilan/garder
la salle/reste/restera/restent/ouverte après la réunion/rester
vous/répondiez/répondez/répondions/aux questions sur la réservation/répondre
`).map((line,i):ExerciseCase=>{
  const [agent,answer,wrong,other,end,verb]=line.split('/')
  const required=i<25
  const stem=required?'Il faut que':'Je souhaite que'
  const label=required?'Obligation':'Souhait'
  const source=label+' · '+agent+' / '+verb+' '+end+'.'
  return ['« '+cap(verb)+' '+end+' » · '+(required?'Quelle obligation':'Quel souhait')+' pour « '+agent+' » ?',
    stem+' '+agent+' ['+answer+'] '+end+'.',
    wrong,other,source,
    'Commencez par « '+stem+' ». Conjuguez « '+verb+' » pour « '+agent+' ».',verb,
    '« '+stem+' » demande le subjonctif. Avec « '+agent+' », écrivez « '+answer+' ».']
})

const agenda=makeBank('b1-l08-1',
  'Après « il faut que » et « je souhaite que », utilisez le subjonctif. Vérifiez qui agit.',
  'Rédigez une phrase du compte rendu.',meeting,2)
export const reunion={
  ...agenda,
  cases:agenda.cases.map(c=>({...c,production:c.source+' Rédigez une phrase du compte rendu avec le subjonctif.'})),
}
