import type { ReviewBlock } from './revue-pdf-100-200-v143'

const details: Readonly<Record<string, string>> = {
  '17.2': 'Le casier suit l’ordre de la tournée. Les sangles tiennent les liasses. Préparez les conteneurs de dépôt et les avis à l’office.',
  '17.3': 'Contrôlez la charge admise et la fermeture. Signalez un défaut dangereux avant de partir et attendez la décision du responsable.',
  '17.6': 'Relevez les faits et joignez les pièces demandées. Le responsable décide de la suite pour le véhicule.',
  '18.3': 'Une glissade peut venir du sol humide et d’une distraction. Arrêtez-vous sur une zone stable avant d’utiliser le terminal.',
  '18.4': 'Adaptez la hauteur de chargement. Respectez les consignes du site sur la circulation, la fermeture, les animaux et les incidents.',
  '18.5': 'Références du cours : art. 30 et 31 LCR et art. 58 OCR. Avant de partir, contrôlez la charge, l’arrimage, la visibilité et les fermetures.',
  '18.7': 'Pour un trois-roues ou une remorque, vérifiez les limites du véhicule et votre visibilité. Utilisez les points d’ancrage prévus.',
  '19.1': 'Comparez la consommation, l’entretien et les dommages sur des trajets de même charge, distance, météo et fréquence d’arrêt.',
  '19.4': 'Vérifiez la pression des pneus et retirez le poids inutile. Utilisez les auxiliaires, les modes et la récupération selon les besoins et la notice.',
  '19.7': 'Sur 2 000 km, 7,0 L/100 km donnent 140 L et 6,5 L/100 km donnent 130 L. À 1,85 CHF/L, les 10 L économisés valent {g}18,50 CHF{/g}. Pour un véhicule électrique, calculez en kWh.',
  '19.7.1': 'Une conduite souple limite l’usure. Interprétez l’évolution des dommages selon la distance, le parc et la tournée.',
  '20.1': 'Les offres de base et les compléments dépendent du catalogue en vigueur, notamment pour le délai, les horaires et le prix.',
  '20.4': 'Pour un acte judiciaire, tracez la remise ou l’avis. Pour un acte de poursuite, suivez les consignes sur l’identité, les deux exemplaires et l’opposition.',
  '20.7': 'Consultez les pièces admises par l’opérateur. En cas de doute sur l’identité ou la représentation, faites valider la remise.',
  '20.9': 'Un dépôt hors boîte exige une autorisation. Protégez l’envoi et informez le destinataire des suites par un avis ou le suivi.',
  '20.12': 'PickPost et My Post 24 illustrent les points de retrait. Les pièces et le délai de garde dépendent du service.',
  '21.4': 'Rapprochez le nom, le NPA, la rue et le numéro. Protégez les données et demandez une validation en cas de doute.',
  '21.5': 'Placez l’étiquette selon la consigne, gardez les données utiles lisibles et vérifiez le statut avant transmission.',
  '21.7': 'Utilisez l’adresse validée et le canal du produit. Contrôlez la fin de validité d’un mandat temporaire.',
  '21.8': 'En l’absence d’adresse de retour, utilisez la filière spécialisée et inscrivez la décision au dossier.',
  '22.1': 'Le bordereau relie l’expéditeur, les quantités, les formats et les prestations à la filière du lot.',
  '22.3.1': 'Reliez le justificatif au lot et signalez la panne. Après rétablissement, rapprochez les saisies et les dépôts en attente.',
  '22.4': 'Le scan peut alimenter la facturation du compte. Vérifiez les conditions pour les gros lots et les prestations spéciales.',
  '22.5': 'Remettez la preuve et placez l’étiquette prévue. Le contrôle du contenu suit les autorisations et les règles du transporteur.',
  '22.6': 'Tracez les écarts pour expliquer les décisions et éviter les retours, les retards et les erreurs de facturation.',
  '23.1': 'Les sigles {g}LVMMP{/g} (623) et {g}LPMVM{/g} (613) désignent les mêmes catégories dans deux ordres.',
  '23.3': 'Frais fixes de 4 000 CHF : 2 CHF par envoi pour 2 000 unités, contre 2,50 CHF pour 1 600 unités. Suivez séparément les frais variables et la marge.',
  '23.4': 'Vérifiez le justificatif et le tarif si le prix est contesté. Expliquez les opérations incluses et recherchez l’origine de l’écart.',
  '23.9': 'Comparez les coûts unitaires avec la même période, le même périmètre et la même définition d’un envoi.',
  '24.1': 'Les réseaux CEC assurent la prise en charge, le tri et la remise. DHL, UPS et FedEx en sont des exemples.',
  '24.3': 'Exemple Hong Kong–Madrid : le centre d’origine groupe les destinations. Le hub d’arrivée oriente le lot vers le réseau régional.',
  '24.5': 'Vérifiez les seuils et prélèvements du pays ainsi que le produit choisi avant le conseil.',
  '24.6': 'Précisez le contenu et les pièces manquantes. Vérifiez qui prend en charge les frais.',
  '24.7': 'Les compléments varient selon le pays et le prestataire. Classez les envois mixtes selon les règles du service.',
  '24.8': 'Confirmez les conditions, signalez les écarts avant le départ et vérifiez les corrections.',
  '25.1': 'Vérifiez l’empilage, le calage et la protection contre l’humidité. Suivez les consignes propres au produit et au transporteur.',
  '25.3': 'Limitez les espaces vides. Si vous réutilisez un emballage, vérifiez sa solidité et retirez les anciennes étiquettes.',
  '25.7.1': 'Écrivez l’adresse de la lettre dans le sens de la longueur, sans ligne vide. Écrivez le pays international en toutes lettres sur la dernière ligne.',
  '25.7.2': 'Pour le colis, utilisez la face plane ou désignée. Laissez libres les joints et les bords et gardez le code lisible.',
  '26.1': 'Divisez le volume total par le volume chargé à chaque trajet et arrondissez au-dessus. Ici, le volume est la limite.',
  '26.3': 'Regroupez les bacs en respectant le poids, le gerbage et l’ordre du courrier.',
  '26.4': 'Vérifiez les roues, la fermeture, la charge admise et l’étiquette. Gardez séparés les envois à traitement particulier.',
  '26.5': 'Réservez des emplacements au matériel vide. Laissez les passages libres et isolez les supports défectueux.',
  '26.6': 'Exemple : 4,5 m³ ÷ 0,03 m³ = 150 colis. 1 000 kg ÷ 4 kg = 250 colis. Retenez la limite de {g}150 colis{/g} puis vérifiez le chargement réel.',
  '26.7': 'Comparez les tournées semblables. Maintenez la stabilité et l’accès aux envois à chaque arrêt.',
  '27.3': 'Suivez les rotations, les pertes, le nettoyage, les trajets de retour et le volume d’envois.',
  '27.5': 'Exemples de circuits de restitution : Dispobox et boîte Planzer. Identifiez le contenant puis dirigez-le vers le point de reprise prévu.',
  '27.6': 'Contrôlez la palette EPAL 1 de 1 200 × 800 mm avant l’échange. Échangez à l’unité ou notez le solde au compte.',
  '27.7': 'Vérifiez l’identifiant, le retour et l’état. Orientez le support dès qu’un défaut apparaît.',
}

export function summarizeDistribution(blocks: readonly ReviewBlock[], priorSummary: readonly ReviewBlock[]): ReviewBlock[] {
  const retained = new Set(priorSummary)
  let section = ''
  return blocks.map((block) => {
    if (block.kind === 'heading') section = /^\d+(?:\.\d+)*/.exec(block.text)?.[0] ?? ''
    if (block.kind === 'paragraph' && !retained.has(block) && details[section]) {
      return { ...block, text: details[section] }
    }
    return block
  })
}
