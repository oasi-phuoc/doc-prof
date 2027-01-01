import { cap, lines } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// Chaque fait du bilan précède la réaction. L’action à venir se rédige
// séparément, dans le message destiné aux bénévoles de mercredi.
const bilan=lines(`
les bénévoles/ont/planté/douze arbres
la commune/a/obtenu/des pelles
les voisins/sont/venus/au bord de la rivière
le groupe/a/protégé/les jeunes pousses du vent avec un abri
les jardinières/sont/arrivées/avant la chaleur
les enfants/ont/ramassé/les bouteilles vides
la pépinière/a/offert/des cerisiers
la pluie/est/tombée/pendant la nuit
nos amis/ont/partagé/les outils
le camion/est/passé/à l’heure prévue
les écoles/ont/financé/un jardin partagé
le garde forestier/a/montré/les arbres à conserver
la classe/est/venue/avec des gants
les associations/ont/organisé/un repas pour les bénévoles
le jardinier/a/expliqué/le rôle des racines
le quartier/a/choisi/des espèces locales
les castors/sont/revenus/dans la rivière
la régie/a/ouvert/un nouveau sentier
la responsable/est/restée/jusqu’au rangement
les pêcheurs/ont/signalé/des déchets dans le ruisseau
notre équipe/a/installé/un banc près du pont
le niveau de la rivière/est/remonté/après la pluie
les familles/ont/apporté/des arrosoirs
les promeneuses/sont/rentrées/avant la nuit
le club/a/fabriqué/des nichoirs
les apprentis/ont/restauré/la clôture du potager
la spécialiste/est/retournée/sur le site de plantation
le centre communal/a/prêté/une remorque
plusieurs insectes/sont/réapparus/dans le pré
les volontaires/ont/réparé/le tuyau
le vieux pommier/a/survécu/à la sécheresse
les agriculteurs/ont/accepté/le plan de reboisement
les deux chèvres/sont/sorties/du terrain protégé
la ville/a/réservé/un espace pour les vélos
la camionnette/est/repartie/avec les sacs de déchets
les guides/ont/posé/un panneau près du lac
le responsable/a/trouvé/un local pour les outils
les scouts/sont/descendus/au village chercher des seaux
la forêt/a/retrouvé/ses couleurs
les ouvriers/ont/dégagé/le chemin du refuge
la fontaine/est/redevenue/accessible
les commerçants/ont/livré/le pique-nique à vélo
le héron/est/revenu/dans la réserve
les techniciens/ont/remplacé/le robinet du parc
les élèves/ont/construit/un abri pour les hérissons
le cultivateur/a/laissé/une bande de fleurs
les hirondelles/sont/arrivées/au printemps
la rivière/est/restée/propre après la fête
les habitants/ont/voté/pour la protection du marais
le journal local/a/publié/la date du prochain chantier
`).map((row,i):ExerciseCase=>{
  const [subject,aux,participle,end]=row.split('/')
  const reaction=['Je suis contente','Nous sommes heureux','Je suis ravi','La mairie se réjouit','Le comité est satisfait'][i%5]
  const form:Record<string,[string,string]>={a:['ait','aient'],ont:['aient','ait'],est:['soit','soient'],sont:['soient','soit']}
  const [correct,badNumber]=form[aux]
  const action=aux+' '+participle
  const source=cap(subject)+' '+action+' '+end+'.'
  const answer=correct+' '+participle
  const marked=reaction+' que '+subject+' ['+answer+'] '+end+'.'
  return [source+' Comment réagir à cette bonne nouvelle ?',marked,action,badNumber+' '+participle,
    source,'Commencez par « '+reaction+' que ». Réagissez au fait terminé.',undefined,
    'Le fait est terminé. Après cette réaction, l’auxiliaire passe au subjonctif. Avec « '+subject+' », « '+aux+' » devient « '+correct+' ».']
})
const volontaires=makeBank('b1-l14-1','Fait terminé avant la réaction → avoir ou être au subjonctif et participe passé.',
  'Exprimez votre satisfaction après le chantier.',bilan,2)
export const riviere={
  ...volontaires,
  cases:volontaires.cases.map(c=>({...c,production:c.source+' Exprimez votre satisfaction au subjonctif passé.'})),
}
