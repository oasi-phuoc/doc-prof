import { lines, series, task } from '../a1/support'

const depot = lines(`
Le portail est ouvert/le bureau est fermé|Le casque est fourni/les chaussures sont à apporter|On range les palettes ici/on laisse le passage libre|Le code ouvre la porte/il ne marche pas au garage|Je connais le quai/je cherche le vestiaire
Le chef donne les consignes/les collègues montrent les gestes|Tu peux lire le bon/tu ne peux pas le signer|Le camion est prêt/le chauffeur est absent|Nous avons les caisses/il manque les couvercles|La rampe est large/la porte est étroite
On prend les petits colis/on laisse les gros au sol|La pause est courte/le repas dure une heure|Vous pouvez marcher ici/les vélos sont interdits|Le quai est vide/la réserve est pleine|Le badge porte mon nom/la photo est ancienne
Les cartons sont secs/le bois est mouillé|La commande est urgente/le contrôle reste obligatoire|Les gants sont propres/le tablier est sale|Ce lot part ce matin/le reste part demain|Je vois la sortie/je ne trouve pas le plan
Le bureau prête un stylo/il faut son propre carnet|Le local est chauffé/le quai reste froid|Tu peux ouvrir le carton/tu dois garder le ruban|La balance fonctionne/le lecteur est en panne|Le sol semble propre/il glisse encore
Les bouteilles vont à gauche/les boîtes vont en face|Le chariot est disponible/je dois attendre la formation|Le tapis avance vite/le tri se fait lentement|Je porte la veste/je garde mon pull dessous|Les bacs bleus sont libres/les rouges sont réservés
La liste est longue/le travail est simple|Les clés restent au poste/le badge reste sur toi|On peut parler au chef/on évite de le déranger au téléphone|Le premier client paie ici/le second reçoit une facture|Je peux emballer les verres/je demande de l’aide pour le meuble
Les retours arrivent par le nord/les commandes partent par le sud|Il faut compter les sacs/on ne les ouvre pas|La machine coupe le film/le reste se fait à la main|La livraison est arrivée/la signature manque|Le vestiaire ferme à six heures/la sortie reste ouverte
Le ruban colle bien/il laisse une trace|Mon casier est petit/la salle de repos est grande|On accepte les dons/on refuse les produits ouverts|Le chef parle français/le conducteur parle italien|La table est solide/un pied bouge
Les casques vont dans le bac/les lunettes vont dans la boîte|La lumière est allumée/personne ne travaille ici|Les nouveaux observent/les anciens préparent le camion|La visite est finie/je reste pour le bilan|Les heures sont notées à la main/la paie est calculée sur ordinateur
`)
const shifts = lines(`
Je peux venir mardi/je dois partir à midi|Le matin est libre/le soir est pris|Je veux bien échanger/il faut prévenir la cheffe|Paul finit tôt/Nora ferme la boutique|Tu peux prendre ma place/je garde le samedi
Le train circule la semaine/le dimanche il faut le bus|Elle accepte le remplacement/elle demande une pause|Nous travaillons lundi/mardi nous avons congé|Je suis disponible demain/mon fils finit à seize heures|La caisse ouvre tôt/le bureau ouvre à dix heures
Le chef est d’accord/le planning reste à corriger|On échange les nuits/les pauses restent les mêmes|Vous pouvez arriver plus tard/il faudra finir le rangement|La semaine est chargée/le week-end est calme|Je peux rester une heure/je ne peux pas faire la nuit
La cuisine cherche un renfort/le service est complet|La date me convient/le lieu est loin|Le jeudi je suis en cours/le vendredi je suis libre|Je t’aide ce soir/tu me remplaces demain|La réunion est fixe/le repas peut changer
Mon collègue veut bien venir/son bus arrive à huit heures|Le matin je conduis/le soir je rentre à pied|Nous pouvons avancer la pause/le repas reste à midi|La garde du matin est payée en plus/la relève du soir est plus courte|Je connais le service/je dois apprendre la fermeture
La cheffe valide la demande/le secrétariat modifie la feuille|Je peux commencer à six heures/il me faut la clé|Les vacances sont fixes/les jours de repos sont flexibles|Je prends le poste du soir/je refuse de fermer sans aide|Le premier bus est annulé/le train circule
La collègue peut aider/elle quitte le poste à quinze heures|La sortie est prévue à cinq heures/le dernier départ est libre|Je peux décaler mon cours/le rendez-vous médical est fixe|Les heures changent/la durée reste identique|On a trouvé une solution/il manque un accord écrit
Les parents viennent le matin/les amis viennent le soir|Le poste me plaît/le travail du dimanche est difficile|La demande est en ligne/la réponse arrive par courrier|On peut déplacer la pause/il faut respecter sa durée|Le stage finit en juin/le contrat commence en août
Je travaille demain/je pars avant le dernier train|Une équipe commence à midi/la seconde arrive le soir|Tu peux appeler maintenant/il est trop tard pour écrire|Les horaires du dépôt changent/ceux du magasin restent fixes|Je propose dimanche/je souhaite garder mon lundi
La salle est libre à neuf heures/le bureau est occupé|Elle veut changer de jour/elle préfère garder son équipe|Le groupe du matin range/le groupe du soir nettoie|Je peux couvrir ton absence/je dois quitter la caisse à dix heures|Le changement est possible ici/il est interdit sur l’autre site
`)
function oppose(unit: string, items: string[]) {
  return series(
    unit,
    'Je peux venir, mais je partirai tôt. En deux phrases, écrivez « Je peux venir. En revanche, je partirai tôt. »',
    'Montrez la différence. Respectez le nombre de phrases.',
    items,
    (row, i) => {
      const [a, b] = row.split('/')
      const two = i % 2 === 1
      const source = a + ' • ' + b
      const hint = two ? 'Deux phrases' : 'Une phrase'
      return task(
        a + (two ? '. [En revanche], ' : ', [mais] ') + b + '.',
        two ? ['Donc', 'Ainsi'] : ['donc', 'car'],
        source,
        two ? 'Écrivez deux phrases avec « en revanche ».' : 'Reliez avec « mais » dans une phrase.',
        hint + ' • ' + source + '. Quelle différence vois-tu ?',
        hint,
        two
          ? 'Après le point, « En revanche » annonce le contraste.'
          : 'Les idées s’opposent. Utilisez « mais » après la virgule.',
      )
    },
  )
}
export const contrasts = [oppose('depotA2', depot), oppose('a2-l24', shifts)]
