import { photoChoice } from './qcm-photos-v047'
import type { LogistiqueWording } from '../wording'

type Photo = readonly [path: string, alt: string]

const cadre: Photo = ['300/306/commun/log-306-cadre-grillage-photo-v011', 'Une palette en bois porte des parois grillagées. Une paroi est rabattue.']
const box: Photo = ['300/306/commun/log-306-pal-box-photo-v011', 'Une grande caisse en carton est posée sur des pieds. Elle contient des boîtes.']
const cuve: Photo = ['300/306/commun/log-306-cuve-inox-photo-v011', 'Une cuve métallique cylindrique est protégée par un cadre. Une vanne est visible en bas.']
const inka: Photo = ['300/306/commun/log-306-inka-photo-v011', 'Deux plateaux bruns moulés à pieds creux sont emboîtés.']
const varitainer: Photo = ['300/306/commun/log-306-varitainer-photo-v011', 'Une cage métallique protège une cuve translucide à robinet, posée sur un socle à fourches.']
const demiPalette: Photo = ['300/306/commun/log-306-demi-palette-photo-v011', 'Une personne mesure le bord d’une petite palette en bois.']
const vertical: Photo = ['400/403/commun/log-403-ratelier-vertical-photo-v011', 'Des panneaux sont rangés debout dans des séparations métalliques.']
const cantilever: Photo = ['400/403/commun/log-403-bras-porte-a-faux-photo-v099', 'Des profilés longs reposent horizontalement sur des bras fixés aux montants arrière.']
const palettes: Photo = ['400/403/commun/log-403-rayonnage-palettes-photo-v011', 'Des palettes chargées reposent à plusieurs niveaux entre les montants d’un rayonnage.']
const bloc: Photo = ['400/403/commun/log-403-bloc-plat-photo-v011', 'Des palettes chargées sont serrées en un bloc au sol, sur une seule hauteur.']
const rangees: Photo = ['400/403/commun/log-403-rangees-photo-v011', 'De longues rangées droites de palettes reposent au sol avec une allée entre elles.']
const compartiments: Photo = ['400/403/commun/log-403-compartiments-photo-v011', 'Un rayonnage fixe est divisé en cases contenant des bacs et des cartons.']
const archives: Photo = ['400/403/commun/log-403-archives-mobiles-photo-v014', 'Des rayonnages d’archives sur rails sont rapprochés. Des volants permettent de les déplacer.']

const questions: ReadonlyArray<readonly [module: '306' | '403', slug: string, section: string, wording: LogistiqueWording,
  correct: Photo, first: Photo, second: Photo, objective: string, criteria: string]> = [
  ['306', 'cadre-grillage', '6.6 Supports de charge spéciaux', {
    normal: 'Identifiez le cadre grillagé monté sur une palette en bois.',
    falc: 'Cochez la photo du cadre grillagé. Cherchez les parois en treillis qui entourent une palette en bois.',
  }, cadre, box, varitainer, '306 — Reconnaître un cadre grillagé', 'Choix du cadre à parois en treillis fixé sur une palette.'],
  ['306', 'pal-box', '6.6 Supports de charge spéciaux', {
    normal: 'Quel support combine ici une caisse en carton et un accès par-dessous pour les fourches ?',
    falc: 'Vous cherchez une grande caisse en carton. Elle a des pieds pour laisser passer les fourches. Cochez sa photo.',
  }, box, demiPalette, cadre, '306 — Reconnaître un pal-box en carton', 'Choix de la caisse en carton surélevée sur son support à fourches.'],
  ['306', 'cuve-inox', '6.6 Supports de charge spéciaux', {
    normal: 'Identifiez la cuve en acier inoxydable équipée d’une vanne basse.',
    falc: 'Cochez la photo de la cuve en inox. Cherchez le réservoir métallique et la vanne en bas.',
  }, cuve, varitainer, box, '306 — Reconnaître une cuve en inox', 'Choix du réservoir métallique à vanne basse.'],
  ['306', 'palette-moulee', '6.6 Supports de charge spéciaux', {
    normal: 'Quelle photo montre des palettes moulées de type INKA emboîtées à vide ?',
    falc: 'Cochez la photo des palettes de type INKA. Le plateau et ses pieds sont moulés d’une seule pièce. Deux palettes vides s’emboîtent.',
  }, inka, demiPalette, cadre, '306 — Reconnaître une palette moulée INKA', 'Choix des deux palettes moulées emboîtées.'],
  ['306', 'varitainer', '6.6 Supports de charge spéciaux', {
    normal: 'Identifiez le Varitainer avec réservoir translucide protégé par une cage métallique.',
    falc: 'Cochez la photo du Varitainer. Cherchez la cuve translucide, sa cage métallique et son robinet.',
  }, varitainer, cuve, cadre, '306 — Reconnaître un Varitainer', 'Choix du réservoir translucide grillagé muni d’un robinet.'],
  ['403', 'bloc-au-sol', '3.1.1 Bloc à plat', {
    normal: 'Quelle photo montre un stockage au sol en bloc à plat ?',
    falc: 'Cochez la photo du bloc à plat. Les palettes sont regroupées au sol sur une seule hauteur.',
  }, bloc, rangees, palettes, '403 — Identifier un bloc à plat', 'Choix du bloc de palettes au sol et sur une seule hauteur.'],
  ['403', 'ratelier-panneaux', '3.1.6 Produits longs et panneaux', {
    normal: 'Quel râtelier permet de maintenir des panneaux debout dans des séparations ?',
    falc: 'Vous devez ranger les panneaux debout. Cochez le support qui les sépare et les maintient.',
  }, vertical, cantilever, compartiments, '403 — Choisir un râtelier vertical', 'Choix de la structure qui maintient les panneaux debout.'],
  ['403', 'cantilever', '3.7 Rayonnage cantilever (porte-à-faux)', {
    normal: 'Quelle installation porte les profilés à l’horizontale sur des bras, sans montants devant la charge ?',
    falc: 'Cochez le rayonnage cantilever. Les profilés sont couchés sur des bras. Il n’y a pas de montants devant eux.',
  }, cantilever, vertical, palettes, '403 — Reconnaître un rayonnage cantilever', 'Choix du rayonnage à bras sans montants à l’avant.'],
  ['403', 'rayonnage-mobile', '3.9 Rayonnage mobile', {
    normal: 'Quelles étagères d’archives se rapprochent sur rails pour ouvrir une seule allée de travail ?',
    falc: 'Vous voulez ouvrir une allée seulement là où vous travaillez. Cochez les étagères d’archives qui se déplacent sur des rails.',
  }, archives, compartiments, palettes, '403 — Identifier un rayonnage mobile', 'Choix des étagères d’archives montées sur rails.'],
]

export const logistiqueSupportAndStoragePhotoChoices = questions.map(([module, slug, section, wording, correct, first, second, objective, criteria]) => ({
  ...photoChoice(module, slug, section, wording, correct, first, second, 'v115'),
  assessment: { bloom: 'comprendre' as const, difficulty: 'facile' as const, minutes: 1, points: 1, objective, criteria },
}))
