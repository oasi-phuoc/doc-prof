import type { LogistiqueUnit } from '../approved-banks'
import { distributionCurriculum } from '../distribution-curriculum'
import type { ReviewBlock } from './revue-pdf-100-200-v143'

export function table(headers: string[], rows: string[][]): ReviewBlock {
  return { kind: 'table', headers, rows }
}

type Section = { heading: ReviewBlock; summary: ReviewBlock; details: ReviewBlock[] }

export function section(title: string, summary: string, ...details: (ReviewBlock | string)[]): Section {
  return {
    heading: { kind: 'heading', sub: true, text: title },
    summary: { kind: 'paragraph', text: summary },
    details: details.map((detail) => typeof detail === 'string' ? { kind: 'paragraph', text: detail } : detail),
  }
}

export function figure(code: string, name: string, caption: string, alt: string): ReviewBlock {
  const theme = code[0] + '00'
  return { kind: 'image', src: `/assets/logistique/${theme}/${code}/commun/log-${code}-${name}-schema-v144.webp`, caption, alt }
}

export function course(code: string, ...sections: Section[]): LogistiqueUnit {
  const title = distributionCurriculum.find((module) => module.code === code)!.title
  const start: ReviewBlock[] = [
    { kind: 'heading', text: `${Number(code) % 100}. ${title}` },
    { kind: 'note', text: '{g}CFC · Option Distribution{/g}' },
  ]
  return {
    id: `log-${code}-theorie-source`, module: code, revision: `${code}-revue-pdf-v144`, kind: 'theorie', approvedFor: ['CFC'],
    blocks: [...start, ...sections.flatMap(({ heading, summary, details }) => [heading, summary, ...details])],
    summaryBlocks: [...start, ...sections.flatMap(({ heading, summary, details }) =>
      [heading, summary, ...details.filter(({ kind }) => kind === 'image')])],
  }
}

export const distribution617To621 = [
  course('617',
    section('17.1 Préparer une tournée', 'Vérifiez les secteurs, les envois, les documents, le matériel et le véhicule avant le départ. Préparez les avis de retrait des secteurs attribués.'),
    section('17.2 Matériels et moyens', 'À l’office, le matériel sert à trier, regrouper et charger. En tournée, il sert à distribuer, enregistrer les remises et se protéger.',
      table(['Moment', 'Matériels', 'Usage'], [
        ['Tri et regroupement', 'Casier de circonscription, tapis, conteneurs à lettres (BB), conteneurs collectifs (SB), rollbox (RX)', 'Séparer secteurs, formats et destinations.'],
        ['Chargement', 'Table, remorque autorisée, scanner annulaire, bloc de serrage, sangles et filet', 'Rapprocher les envois de la tournée et immobiliser la charge.'],
        ['Tournée', 'Vêtements, casque et protections prescrites, sacoche et scanner, avis de retrait', 'Distribuer, enregistrer une remise ou laisser l’avis prévu.'],
      ]),
      'Le casier ordonne les adresses selon le parcours. Les sangles rassemblent les liasses. Les sacs et conteneurs de dépôt servent aux étapes intermédiaires prévues. L’impression des avis peut être préparée à l’office.'),
    section('17.3–17.4 État du véhicule et prescriptions', 'Le véhicule et la remorque doivent être en état de circuler. Le conducteur garde la maîtrise du véhicule et vérifie le chargement. Suivez les prescriptions LCR/OCR et la procédure du site.',
      'Vérifiez la charge admise, la répartition et les fermetures. Si un défaut compromet la sécurité, signalez-le avant de partir et attendez la décision de la personne responsable.'),
    section('17.5 Six contrôles avant le départ', 'Vérifiez l’énergie, les feux, les pneus, les freins, l’état apparent du véhicule et le chargement.',
      figure('617', 'controle-depart', 'Six contrôles du véhicule avant la tournée',
        'Contrôler l’énergie, l’éclairage, les pneus, les freins, l’état apparent du véhicule et l’arrimage avant la tournée.'),
      { kind: 'list', items: ['Batterie chargée ou carburant suffisant pour la tournée.', 'Feux et signalisation fonctionnels.', 'Pneus en état, contrôle selon les prescriptions du véhicule.', 'Freins vérifiés dans les conditions prévues par le site.', 'Véhicule et remorque examinés pour détecter un dommage apparent.', 'Charge stable, arrimée, accès et fermetures vérifiés.'] }),
    section('17.6 Dommage ou incident', 'Sécurisez la situation, signalez l’incident et constituez le constat. Identifiez le lieu, l’heure, le véhicule et les dommages.',
      'Consignez les faits observés et l’étendue du dommage. Ajoutez les photos ou les pièces demandées par la procédure. La personne responsable décide de l’immobilisation, du remplacement du véhicule ou de la suite à donner.'),
  ),
  course('618',
    section('18.1–18.2 Dangers et conséquences', 'Les risques de tournée comprennent les chutes, les chocs, les accidents de circulation, les animaux, les vols et les contraintes physiques.',
      table(['Danger', 'Situation de travail', 'Mesure de prévention'], [
        ['Chute ou glissade', 'Escaliers mouillés, sol inégal ou attention portée au scanner', 'Observer le chemin et s’arrêter pour utiliser le scanner.'],
        ['Chocs et coincements', 'Porte, rollbox ou charge qui se déplace', 'Utiliser le matériel prévu et garder les mains hors des zones de pincement.'],
        ['Circulation', 'Manœuvre ou distance trop courte', 'Adapter sa vitesse, ses distances et sa visibilité.'],
        ['Animaux', 'Chien, insectes ou tiques', 'Éviter le contact et appliquer la procédure du site.'],
        ['Vol ou agression', 'Véhicule non surveillé ou lieu isolé', 'Protéger les envois et signaler la situation par le canal prévu.'],
        ['Effort et posture', 'Port répétitif ou charge encombrante', 'Utiliser l’aide prescrite et rapprocher la charge du poste.'],
      ])),
    section('18.3 Études de cas', 'Reliez la situation, le danger et la prévention. Un même incident peut avoir plusieurs causes.',
      'Une livreuse glisse sur une rampe pendant qu’elle consulte son terminal. Repérez le sol humide et l’attention portée à l’écran. Prévoyez un arrêt stable pour consulter le terminal.'),
    section('18.4 Mesures de prévention', 'Organisez la tournée, repérez les lieux à risque et utilisez les protections adaptées. Signalez les accidents et les situations qui auraient pu en provoquer un.',
      'Préparez le chargement à hauteur adaptée. Respectez les règles du site pour la circulation, les animaux, la fermeture des véhicules et l’intervention en cas d’incident.'),
    section('18.5–18.6 Rôle de l’arrimage et responsabilités', 'L’arrimage empêche la charge de se déplacer au freinage, dans un virage ou sur un sol irrégulier. Respectez les limites et les règles du véhicule.',
      'Le cours relie la responsabilité du conducteur et le chargement aux art. 30 et 31 LCR et à l’art. 58 OCR. La charge, la visibilité, les fermetures et l’arrimage se vérifient avant le départ.'),
    section('18.7–18.8 Moyens d’arrimage et contrôles', 'Choisissez parmi les dispositifs prévus pour le véhicule et la charge. Vérifiez la répartition, la stabilité et la fermeture.',
      table(['Dispositif', 'Effet recherché'], [['Paroi, cale ou barre', 'Limiter le déplacement par blocage.'], ['Sangle ou filet homologué selon l’usage', 'Maintenir les unités ou retenir le chargement.'], ['Tapis antidérapant adapté', 'Augmenter l’adhérence entre les surfaces.']]),
      'Pour une remorque ou un trois-roues, vérifiez également les limites du fabricant et le champ de vision. Utilisez les points d’ancrage et les accessoires prévus.'),
  ),
  course('619',
    section('19.1–19.3 EcoDrive et ses effets', 'Une conduite souple et anticipative réduit les besoins en énergie, l’usure et le risque de freinage brusque. Le gain dépend du véhicule et du parcours.',
      'Suivez la consommation, les frais d’entretien et les dommages sur des trajets comparables. Tenez compte de la charge, de la distance, de la météo et des arrêts.'),
    section('19.4 Règles EcoDrive', 'Regardez loin, gardez une distance suffisante, accélérez avec souplesse et profitez de l’élan dans les conditions sûres.',
      'Respectez les pressions de pneus, adaptez les équipements auxiliaires au besoin et retirez le poids inutile. Le moteur, les modes de conduite et la récupération d’énergie s’utilisent selon la notice du véhicule.'),
    section('19.5–19.6 Appliquer et observer', 'Adaptez les gestes au véhicule manuel, automatique ou électrique. Comparez vos trajets et choisissez un geste précis à améliorer.',
      table(['Véhicule', 'Point d’attention'], [['Manuel', 'Utiliser un rapport adapté sans faire peiner le moteur.'], ['Automatique', 'Laisser la boîte choisir le rapport et utiliser le mode adapté.'], ['Électrique ou trois-roues', 'Gérer l’accélération, la récupération d’énergie et la charge selon le véhicule.']]),
    ),
    section('19.7 Calculer les économies d’énergie', 'Calculez l’énergie sur la même distance. Multipliez la quantité économisée par le prix de la même unité.',
      figure('619', 'economies-energie', 'Du relevé de consommation à l’économie',
        'Comparer la consommation avant et après sur la même distance. Convertir en litres ou kilowattheures, puis multiplier l’écart par le prix unitaire.'),
      'Exemple sur 2 000 km. Avant, 7,0 L/100 km donnent 140 L. Après, 6,5 L/100 km donnent 130 L. À 1,85 CHF/L, l’écart de 10 L représente {g}18,50 CHF{/g}. Pour un véhicule électrique, utilisez les kWh et le prix par kWh.'),
    section('19.7.1–19.8 Usure, accidents et dommages', 'Suivez séparément l’énergie, les pneus, les freins et les coûts d’incident. Comparez des périodes de même périmètre.',
      'Des freinages et accélérations plus réguliers peuvent limiter l’usure. Une baisse des dommages sur une période doit être examinée avec la distance, le parc de véhicules et le type de tournée.'),
  ),
  course('620',
    section('20.1–20.3 Prestations et qualité du service', 'Les prestations de base, les options et les solutions d’entreprise déterminent la priorité, le délai, la traçabilité et la preuve de remise.',
      table(['Famille', 'Exemple de besoin', 'Contrôle au départ'], [
        ['Lettre ou colis standard', 'Envoyer au tarif et au délai convenus', 'Format, poids, destination et produit.'],
        ['Express ou prioritaire', 'Acheminer dans un délai court', 'Heure limite et engagement du prestataire.'],
        ['Remise documentée', 'Obtenir une signature ou une preuve', 'Étiquette, statut et condition de remise.'],
        ['Solution pour entreprises', 'Enlèvements réguliers, regroupement ou facturation', 'Volume, contrat et données de suivi.'],
      ]),
      'La Poste et DHL proposent des combinaisons de base et de prestations complémentaires. Les noms, horaires, suppléments et conditions se lisent dans le catalogue en vigueur.'),
    section('20.4–20.6 Envois spéciaux et actes', 'Les actes judiciaires et les actes de poursuite suivent leur procédure propre. À chaque étape, vérifiez l’identité ou la qualité de la personne admise, la date, les signatures et le retour des justificatifs.',
      'Pour un acte judiciaire, suivez le statut et la preuve de remise ou d’avis. Pour un acte de poursuite, suivez les instructions de l’office compétent et de l’opérateur sur l’identité du réceptionnaire, les deux exemplaires et l’inscription d’une éventuelle opposition.'),
    section('20.7–20.8 Remise et pièces admises', 'La remise en main propre et la remise contre signature répondent à des conditions différentes. Vérifiez la prestation et les documents d’identité ou de représentation admis.',
      'Consultez la liste actuelle de l’opérateur. En cas de doute sur l’identité, l’état d’un document ou le droit de la personne à retirer l’envoi, demandez la validation prévue avant de remettre l’envoi.'),
    section('20.9–20.11 Distribution à domicile et courrier numérique', 'La prestation définit une remise en boîte, en main propre, à un lieu de dépôt convenu ou une nouvelle tentative. Avec le courrier numérique, le service reçoit ou met à disposition des documents dans un espace prévu.',
      'Un dépôt hors boîte exige les autorisations et conditions du service. L’emplacement doit protéger l’envoi, rester accessible et limiter la visibilité. Un avis ou un statut de suivi informe le destinataire des suites possibles.'),
    section('20.12–20.14 Guichet et points de retrait', 'Le guichet, le point partenaire et l’automate ont leurs propres conditions de remise. Vérifiez l’avis, l’identification, la preuve de retrait et le délai.',
      figure('620', 'remise-envoi', 'Choisir le canal de remise selon la prestation',
        'Selon le service, un envoi peut être remis au domicile, au guichet ou au point de retrait. Vérifier l’autorisation, tracer la remise ou enregistrer l’exception.'),
      'PickPost et My Post 24 sont des exemples de points ou d’automates de retrait. Les justificatifs et le délai de garde dépendent du produit, de la prestation et de l’opérateur.'),
  ),
  course('621',
    section('21.1–21.3 Reconnaître un envoi non distribuable', 'Distinguez une adresse erronée, un destinataire introuvable, un refus, un délai de retrait expiré et une erreur d’acheminement.',
      table(['Terme', 'Sens'], [['Réexpédition', 'Acheminement vers une nouvelle adresse selon un mandat valable.'], ['Renvoi', 'Retour à l’expéditeur après constat et traitement du motif.'], ['Erreur d’acheminement', 'Envoi dirigé vers un mauvais office ou secteur. Corriger la destination dans le réseau.']]),
    ),
    section('21.4 Vérifier l’adresse et le destinataire', 'Recherchez l’adresse uniquement avec les sources autorisées et vérifiez l’existence d’un mandat de réexpédition.',
      'Rapprochez le nom, le numéro postal, la rue et le numéro. En cas de doute, sollicitez la personne responsable. Conservez la confidentialité des données du destinataire.'),
    section('21.5–21.6 Traiter le colis ou la lettre', 'Enregistrez le motif et le statut dans l’outil prévu. Orientez l’envoi vers le circuit approprié de lettres ou de colis.',
      figure('621', 'envoi-non-distribuable', 'Du constat au bon circuit',
        'Vérifier le destinataire, le motif et le mandat. Corriger l’acheminement si nécessaire, réexpédier avec mandat admissible ou traiter le renvoi selon la prestation.'),
      'Apposez l’étiquette prévue sans masquer les informations nécessaires au suivi. Le code initial et les codes de service se traitent selon la consigne propre à l’envoi. Contrôlez le statut enregistré avant la remise au centre.'),
    section('21.7 Réexpédier sous mandat', 'Vérifiez la période, la nouvelle adresse et les produits couverts. Certains envois, comme les actes ou les envois militaires, ont des restrictions propres.',
      'Inscrivez l’adresse validée et utilisez le canal prévu pour ce produit. Pour un mandat temporaire, vérifiez la fin de validité avant la réexpédition.'),
    section('21.8 Renvoyer à l’expéditeur', 'Indiquez le motif, identifiez l’expéditeur, enregistrez le renvoi et dirigez l’envoi vers la filière de retours.',
      'Si l’adresse de l’expéditeur manque, suivez la procédure spécialisée pour les envois sans adresse de retour. Inscrivez la décision dans le dossier.'),
  ),
]
