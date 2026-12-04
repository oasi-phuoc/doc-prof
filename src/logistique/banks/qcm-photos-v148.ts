import { photoChoice } from './qcm-photos-v047'
import type { LogistiqueWording } from '../wording'

type Photo = readonly [path: string, alt: string]

const transpalette: Photo = ['400/409/commun/log-409-transpalette-photo-v002', 'Un appareil à timon porte deux fourches basses et n’a pas de mât.']
const gerbeur: Photo = ['400/409/commun/log-409-gerbeur-photo-v002', 'Un appareil à timon porte un mât vertical et deux bras bas.']
const telescopique: Photo = ['400/409/commun/log-409-telescopique-photo-v002', 'Un engin à quatre roues porte des fourches au bout d’un long bras incliné.']
const retractable: Photo = ['400/409/commun/log-409-mat-retractable-photo-v002', 'Un chariot de rayonnage a un mât et deux bras porteurs avec des roues sous la charge.']
const contrepoids: Photo = ['400/409/commun/log-409-contrepoids-photo-v002', 'Un chariot a un mât et des fourches à l’avant, ainsi qu’un bloc massif derrière le siège.']
const lateral: Photo = ['400/409/commun/log-409-lateral-photo-v002', 'Le mât et les fourches sont au milieu du côté long de la plateforme, à côté de la cabine.']
const agv: Photo = ['400/409/commun/log-409-agv-photo-v002', 'Une plateforme motorisée basse possède des capteurs et n’a ni cabine ni timon.']
const tracteur: Photo = ['400/409/commun/log-409-tracteur-photo-v003', 'Un petit engin avec siège tire plusieurs chariots à roulettes.']

const vertical: Photo = ['400/410/commun/log-410-vertical-photo-v003', 'Une plateforme portant un carton se trouve dans une installation haute et grillagée.']
const table: Photo = ['400/410/glossaire/log-410-table-elevatrice-photo-v009', 'Un plateau jaune est soutenu par des bras articulés qui se croisent en X.']
const convoyeurS: Photo = ['400/410/glossaire/log-410-convoyeur-en-s-photo-v009', 'Un convoyeur suit une courbe inclinée entre deux niveaux.']
const billes: Photo = ['400/410/commun/log-410-table-billes-photo-v007', 'De petites sphères en métal affleurent à la surface d’une table.']
const rouleaux: Photo = ['400/407/commun/log-407-convoyeur-photo-v002', 'Des cartons reposent sur une rangée de rouleaux parallèles.']
const chaines: Photo = ['400/410/glossaire/log-410-chaine-porteuse-photo-v009', 'Deux chaînes parallèles passent sous une palette.']
const protectionArete: Photo = ['400/410/commun/log-410-protection-aretes-photo-v014', 'Un profilé orange sépare la sangle verte du coin du bloc métallique.']
const inspectionElingue: Photo = ['400/410/commun/log-410-controle-elingue-photo-v014', 'Sur un établi, une personne compare deux élingues, dont une est effilochée.']
const crochet: Photo = ['400/410/commun/log-410-crochet-linguet-photo-v014', 'La sangle repose dans la partie courbe du crochet. Un petit volet ferme l’ouverture.']

const robot: Photo = ['600/601/commun/log-601-prelevement-automatique-photo-v014', 'Un bras articulé transfère un carton derrière des protections.']
const manuel: Photo = ['100/103/commun/log-103-preparation-photo-v002', 'Une préparatrice consulte son bon et contrôle les articles sur le chariot.']
const depotAllee: Photo = ['600/601/commun/log-601-transfert-decentralise-photo-v014', 'Une personne dépose une commande à l’extrémité d’une allée.']
const consolidation: Photo = ['600/601/glossaire/log-601-consolidation-photo-v010', 'Une personne regroupe dans un carton les articles de deux bacs.']
const plusieursBacs: Photo = ['600/611/commun/log-611-batch-picking-photo-v014', 'Un chariot de prélèvement porte plusieurs bacs de couleurs différentes.']
const signalLumineux: Photo = ['600/601/commun/log-601-lumiere-photo-v003', 'Une préparatrice tend la main vers un bac signalé par un indicateur lumineux.']
const bon: Photo = ['600/601/commun/log-601-ligne-de-commande-photo-v010', 'Un bon de préparation avec une référence et une quantité est posé près de quatre colis.']
const cartonDepart: Photo = ['600/601/commun/log-601-pick-photo-v002', 'Une préparatrice place un article dans un carton d’expédition près du rayonnage.']

const calage: Photo = ['600/602/commun/log-602-protection-photo-v010', 'Dans un carton ouvert, des blocs de mousse séparent une pièce métallique des parois.']
const vente: Photo = ['300/307/glossaire/log-307-emballage-de-vente-photo-v009', 'Une personne tient une boîte individuelle portant l’image du produit.']
const suremballage: Photo = ['300/307/glossaire/log-307-suremballage-photo-v009', 'Un grand carton de transport contient plusieurs petits emballages entourés de protections.']
const reemploi: Photo = ['300/306/glossaire/log-306-bac-reutilisable-photo-v009', 'Des caisses rigides en plastique sont empilées et récupérées.']
const garderSec: Photo = ['600/602/commun/log-602-marque-sec-schema-v116', 'Un parapluie ouvert est représenté sous la pluie.']
const fragile: Photo = ['600/602/commun/log-602-marque-fragile-schema-v116', 'La silhouette d’un verre à pied est fendue.']
const verticalite: Photo = ['600/602/commun/log-602-marque-vertical-schema-v116', 'Deux flèches noires sont dirigées vers le haut.']

const qr: Photo = ['800/801/commun/log-801-code-qr-exemple-v001', 'Un symbole carré comporte trois grands carrés dans les coins.']
const dataMatrix: Photo = ['800/801/commun/log-801-data-matrix-exemple-v001', 'Deux bords contigus du symbole carré forment un angle noir continu.']
const gtin8: Photo = ['800/801/commun/log-801-gtin-8-exemple-v001', 'Un code à barres verticales est accompagné de huit chiffres.']
const gtin13: Photo = ['800/801/commun/log-801-gtin-13-exemple-v001', 'Un code à barres verticales est accompagné de treize chiffres.']
const gs1: Photo = ['800/801/commun/log-801-gs1-128-exemple-v001', 'Le texte sous les barres commence par (00), suivi de dix-huit chiffres.']
const rfid: Photo = ['800/801/commun/log-801-rfid-photo-v003', 'Un lecteur noir est posé près d’une étiquette rectangulaire dont on voit l’antenne.']

type Question = readonly [module: '409' | '410' | '601' | '602' | '801', slug: string, section: string, wording: LogistiqueWording,
  correct: Photo, first: Photo, second: Photo, objective: string, criteria: string]

const questions: readonly Question[] = [
  ['409', 'transpalette-timon', '9.2.1 Transpalette électrique à timon', {
    normal: 'Quel engin à timon soulève juste assez une palette pour la déplacer au sol ?',
    falc: 'Il faut déplacer la palette au sol. Cochez l’engin à timon avec des fourches basses et sans mât.',
  }, transpalette, gerbeur, lateral, 'Identifier le transpalette électrique', 'Choix de l’engin à timon et à faible levée, sans mât.'],
  ['409', 'gerbeur-s2', '9.2.2 Gerbeur électrique à timon (S2)', {
    normal: 'Quel appareil à timon possède un mât qui permet d’empiler des palettes ?',
    falc: 'Il faut poser une palette en hauteur. Cochez l’appareil qui a un timon et un mât vertical.',
  }, gerbeur, transpalette, contrepoids, 'Reconnaître le gerbeur à timon', 'Choix de l’appareil qui associe un timon à un mât de levage.'],
  ['409', 'bras-telescopique', '9.2.4 Chariot élévateur télescopique (R4)', {
    normal: 'Quel chariot porte ses fourches au bout d’un bras télescopique ?',
    falc: 'Cochez le chariot dont les fourches sont au bout d’un long bras extensible.',
  }, telescopique, contrepoids, lateral, 'Identifier le chariot télescopique', 'Choix du chariot doté d’un bras extensible incliné.'],
  ['409', 'mat-retractable', '9.2.8 Mât rétractable (R2)', {
    normal: 'Quel chariot de rayonnage peut ramener le mât et la charge entre ses bras porteurs ?',
    falc: 'Cochez le chariot à mât rétractable. Repérez les deux bras bas avec des roues sous les fourches.',
  }, retractable, contrepoids, telescopique, 'Distinguer le mât rétractable des autres chariots', 'Choix du chariot de rayonnage avec bras porteurs sous les fourches.'],
  ['409', 'prise-laterale', '9.2.13 Latéral (R3)', {
    normal: 'Quel chariot permet de prendre un profilé long par le côté et de le transporter sur sa plateforme ?',
    falc: 'Il faut prendre un profilé long par le côté. Cochez le chariot avec ses fourches sur le côté de la plateforme.',
  }, lateral, contrepoids, retractable, 'Reconnaître une prise latérale', 'Choix du chariot dont les fourches sont intégrées au côté long de la plateforme.'],
  ['409', 'agv', '9.6 FTS / AGV', {
    normal: 'Quelle plateforme automatisée transporte la charge sans conducteur à bord ?',
    falc: 'Cochez le véhicule guidé sans conducteur. Il est bas et n’a ni siège ni timon.',
  }, agv, tracteur, transpalette, 'Identifier un véhicule automatisé', 'Choix de la plateforme basse avec capteurs et sans poste de conduite.'],

  ['410', 'convoyeur-vertical', '10.1 Convoyeur vertical', {
    normal: 'Quelle installation déplace un colis entre deux niveaux par une plateforme dans une enceinte grillagée ?',
    falc: 'Le carton doit monter tout droit à un autre niveau. Cochez la plateforme qui monte dans une enceinte grillagée.',
  }, vertical, convoyeurS, rouleaux, 'Distinguer le convoyeur vertical des convoyeurs horizontaux ou inclinés', 'Choix de la plateforme dans l’installation verticale grillagée.'],
  ['410', 'table-elevatrice', '10.1.1 Plate-forme / table élévatrice (PEMP)', {
    normal: 'Quel équipement règle la hauteur de travail à l’aide d’un mécanisme à ciseaux ?',
    falc: 'Cochez la table élévatrice à ciseaux. Cherchez les bras qui se croisent sous le plateau.',
  }, table, vertical, billes, 'Reconnaître la table élévatrice à ciseaux', 'Choix du plateau porté par des bras articulés croisés.'],
  ['410', 'table-billes', '10.3.5 Table à billes', {
    normal: 'Sur quelle surface peut-on orienter un carton dans plusieurs directions grâce à des billes ?',
    falc: 'Il faut tourner le carton sur la table. Cochez la surface couverte de petites billes.',
  }, billes, rouleaux, table, 'Identifier une surface de transfert multidirectionnelle', 'Choix de la table avec des billes à sa surface.'],
  ['410', 'chaine-porteuse', '10.3.2 Convoyeur à chaîne porteuse', {
    normal: 'Quel convoyeur fait avancer la palette avec deux chaînes placées sous elle ?',
    falc: 'Cochez le convoyeur à chaînes. Les chaînes portent et entraînent la palette.',
  }, chaines, rouleaux, billes, 'Distinguer les chaînes porteuses des rouleaux et des billes', 'Choix des deux chaînes visibles sous la palette.'],
  ['410', 'protection-arete', '10.2.5 Règles de levage (grue / pont)', {
    normal: 'Quelle photo montre le dispositif qui sépare une élingue textile d’une arête vive ?',
    falc: 'Le coin du bloc peut abîmer la sangle. Cochez la photo qui montre une protection entre le coin et la sangle.',
  }, protectionArete, inspectionElingue, crochet, 'Repérer une protection d’arête', 'Choix de la pièce placée entre l’arête métallique et la sangle.'],
  ['410', 'linguet', '10.2.5 Règles de levage (grue / pont)', {
    normal: 'Quelle photo permet de contrôler à la fois la fermeture du linguet et la position de l’élingue dans le crochet ?',
    falc: 'Cochez le crochet fermé. La sangle repose au fond de sa partie courbe.',
  }, crochet, protectionArete, inspectionElingue, 'Repérer le linguet et le fond d’un crochet', 'Choix du crochet qui montre le linguet et la sangle placée au fond.'],

  ['601', 'prelevement-robotise', '1.1.3 Prélèvement', {
    normal: 'Quelle scène correspond à un prélèvement automatique par bras robotisé ?',
    falc: 'Cochez la photo où un robot déplace le carton.',
  }, robot, manuel, plusieursBacs, 'Distinguer prélèvement automatique et manuel', 'Choix du bras articulé qui manipule le carton.'],
  ['601', 'depot-bout-allee', '1.1.4 Transfert (dans l’entrepôt)', {
    normal: 'Quelle scène montre un transfert décentralisé, avec un dépôt au bout de l’allée avant regroupement ?',
    falc: 'La commande doit d’abord rester près de la zone de prélèvement. Cochez le dépôt au bout de l’allée.',
  }, depotAllee, consolidation, bon, 'Reconnaître un transfert décentralisé', 'Choix de la dépose au bout de l’allée.'],
  ['601', 'prelevement-par-article', '1.1.7 Une ou plusieurs commandes', {
    normal: 'Quelle organisation permet de prélever le même article pour plusieurs commandes et de les séparer dès la tournée ?',
    falc: 'Il faut préparer plusieurs commandes pendant le même trajet. Cochez le chariot avec plusieurs bacs séparés.',
  }, plusieursBacs, bon, robot, 'Identifier le prélèvement groupé avec bacs séparés', 'Choix du chariot portant plusieurs bacs de préparation distincts.'],
  ['601', 'pick-by-light', '1.2 Techniques spéciales (sans papier)', {
    normal: 'Quelle photo montre un emplacement de prélèvement indiqué par un signal Pick-by-Light ?',
    falc: 'Une lumière indique le bac à prendre. Cochez cette méthode de prélèvement.',
  }, signalLumineux, manuel, robot, 'Reconnaître le Pick-by-Light', 'Choix d’un bac repéré par un indicateur lumineux au rayon.'],
  ['601', 'pick-and-pack', '1.3 Pick-and-Pack', {
    normal: 'Dans quelle scène la préparatrice place-t-elle l’article directement dans son carton d’expédition, au rayonnage ?',
    falc: 'Le produit va directement du rayon au carton de départ. Cochez la scène qui montre ce geste.',
  }, cartonDepart, manuel, plusieursBacs, 'Distinguer le Pick-and-Pack d’un prélèvement en bacs', 'Choix de l’article placé directement dans le carton de départ.'],

  ['602', 'calage-mousse', '2.3.2 Accessoires de rembourrage', {
    normal: 'Quel conditionnement maintient une pièce métallique à distance des parois avec des cales de mousse ?',
    falc: 'Cochez le carton où la mousse empêche la pièce métallique de toucher les parois.',
  }, calage, vente, reemploi, 'Reconnaître un calage protecteur', 'Choix de la pièce immobilisée par des cales de mousse.'],
  ['602', 'emballage-vente', '2.2.1 Autres termes (hors DIN)', {
    normal: 'Quel emballage présente un produit individuel au client et porte l’image de ce produit ?',
    falc: 'Cochez la boîte de vente. Elle montre le produit qui sera remis au client.',
  }, vente, suremballage, calage, 'Distinguer emballage de vente et emballage de transport', 'Choix de la boîte individuelle illustrée destinée au client.'],
  ['602', 'bac-reemploi', '2.3.3 Durabilité', {
    normal: 'Quel moyen d’emballage à parois rigides peut être récupéré, contrôlé et remis en circulation après livraison ?',
    falc: 'Cochez les bacs rigides qu’on récupère pour les utiliser à nouveau.',
  }, reemploi, suremballage, vente, 'Reconnaître les bacs réutilisables', 'Choix des bacs rigides récupérés après usage.'],
  ['602', 'marquage-sec', '2.5.2 Marques', {
    normal: 'Quel symbole de manutention demande de garder le colis au sec ?',
    falc: 'Le colis doit rester à l’abri de la pluie. Cochez le signe qui donne cette consigne.',
  }, garderSec, fragile, verticalite, 'Interpréter un marquage contre l’humidité', 'Choix du parapluie qui indique de garder le colis au sec.'],
  ['602', 'marquage-orientation', '2.5.2 Marques', {
    normal: 'Quel symbole indique le haut du colis à respecter pendant la manutention ?',
    falc: 'Le colis doit rester dans le bon sens. Cochez le signe qui montre son haut.',
  }, verticalite, garderSec, fragile, 'Interpréter le sens de manutention', 'Choix des deux flèches qui indiquent le haut.'],

  ['801', 'trois-carres', '1.5 Code QR (Quick Response)', {
    normal: 'Quel symbole utilise trois grands repères carrés pour son orientation ?',
    falc: 'Cochez le code qui a trois grands carrés dans ses coins.',
  }, qr, dataMatrix, gtin13, 'Identifier les repères du QR code', 'Choix du symbole à trois repères carrés.'],
  ['801', 'bords-data-matrix', '1.6 Code Data Matrix', {
    normal: 'Quel symbole se reconnaît à ses deux bords pleins et contigus en angle droit ?',
    falc: 'Cochez le code dont deux côtés noirs pleins se touchent en forme de L.',
  }, dataMatrix, qr, gtin8, 'Reconnaître le motif de repérage du Data Matrix', 'Choix du symbole avec deux bords pleins en angle droit.'],
  ['801', 'sscc-ai-00', '1.4 GS1-128', {
    normal: 'Quel exemple affiche l’identifiant d’application (00) suivi du SSCC de l’unité logistique ?',
    falc: 'Cherchez (00) sous les barres du code. Il est suivi des 18 chiffres du SSCC. Cochez cet exemple.',
  }, gs1, gtin13, gtin8, 'Repérer le SSCC dans une étiquette GS1', 'Choix du code qui associe (00) à un identifiant de dix-huit chiffres.'],
  ['801', 'lecture-radio', '1.8.1 Composants', {
    normal: 'Quelle image associe une étiquette à antenne et un lecteur qui communique par radio ?',
    falc: 'Il faut lire une étiquette RFID. Cochez l’image qui montre l’antenne sur l’étiquette et le lecteur à côté.',
  }, rfid, qr, gs1, 'Identifier les deux éléments de lecture RFID', 'Choix de l’image qui montre l’étiquette à antenne et le lecteur.'],
]

export const logistiqueOperationsPhotoChoices = questions.map(([module, slug, section, wording, correct, first, second, objective, criteria]) => ({
  ...photoChoice(module, slug, section, wording, correct, first, second, 'v148'),
  assessment: {
    bloom: 'comprendre' as const, difficulty: 'facile' as const, minutes: 1, points: 1,
    objective: `${module} — ${objective}`, criteria,
  },
}))
