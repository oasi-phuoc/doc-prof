import trades from '../fle/vocabulaire/metiers.json'
import data from './catalog.generated.json'
import { galleryAssetUrls } from './assets.generated'

export type GalleryImage = {
  id: string
  src: string
  label: string
  themes: string[]
  types: string[]
  collection: string
  keywords: string
  bytes: number
}
export const normalizeSearch = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/œ/g, 'oe').replace(/[’‘]/g, "'").trim()
// Deux fichiers indépendants par métier. Les anciennes images des fiches
// enregistrées restent dans le catalogue généré.
const jobImages: GalleryImage[] = trades.flatMap(job => job.pictures.map(({src,bytes},index) => ({
  id:src.slice(1), src, bytes,
  label:index ? 'une '+job.female : 'un '+job.male,
  themes:['Les métiers'], types:['Illustration'], collection:'FLE',
  keywords:[job.male,job.female,job.object,'métier',index?'féminin':'masculin'].join(' '),
})))
const jobPaths = new Set(jobImages.map(item=>item.src))
export const galleryImages: GalleryImage[] = [...jobImages,...data.filter(image=>!jobPaths.has('/'+image.src.replace(/^\//,'')))].map(image => ({
  ...image,
  src: galleryAssetUrls[image.id] ?? `${import.meta.env.BASE_URL}${image.src.replace(/^\//, '')}`,
}))
// Les entrées du catalogue sont immuables. Une seule normalisation par image consultée.
const searchIndex = new WeakMap<GalleryImage, string>()
function searchText(image: GalleryImage) {
  let value = searchIndex.get(image)
  if (value === undefined) {
    const filename = image.id.split('/').pop()?.replace(/\.[^.]+$/, '') ?? ''
    value = normalizeSearch([image.label, filename, image.keywords, ...image.types, ...image.themes].join(' '))
    searchIndex.set(image, value)
  }
  return value
}
export function filterGallery(images: GalleryImage[], query: string, theme: string, type: string, collection: string) {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean)
  if (!terms.length && !theme && !type && !collection) return images
  return images.filter(image =>
    (!theme || image.themes.includes(theme)) && (!type || image.types.includes(type)) &&
    (!collection || image.collection === collection) &&
    (!terms.length || terms.every(term => searchText(image).includes(term))))
}
export function formatBytes(bytes: number) {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toLocaleString('fr', { maximumFractionDigits: 1 })} Mo` : `${Math.max(1, Math.round(bytes / 1024))} Ko`
}
