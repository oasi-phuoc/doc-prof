import { LIBRE_IMAGE_MAX_CHARS, validLibreRaster } from '@/fiches/libre-metadata'

const TYPES = ['image/jpeg', 'image/png', 'image/webp']
export const LIBRE_IMAGE_ACCEPT = TYPES.join(',')
const MAX_SOURCE_BYTES = 2_500_000
const MAX_SIDE = 640

export type LibreImageCrop = { left: number; top: number; right: number; bottom: number }

export const FULL_LIBRE_IMAGE: LibreImageCrop = { left: 0, top: 0, right: 0, bottom: 0 }

function encodeLibreImage(source: CanvasImageSource, sourceWidth: number, sourceHeight: number, crop: LibreImageCrop) {
  if (!sourceWidth || !sourceHeight || sourceWidth * sourceHeight > 20_000_000) {
    throw new Error('Les dimensions de cette image sont trop grandes.')
  }
  const { left, top, right, bottom } = crop
  if (![left, top, right, bottom].every((edge) => Number.isFinite(edge) && edge >= 0) ||
    left + right > 90 || top + bottom > 90) throw new Error('Le cadre doit conserver une partie de l’image.')
  const x = Math.floor(sourceWidth * left / 100)
  const y = Math.floor(sourceHeight * top / 100)
  const width = Math.max(1, Math.ceil(sourceWidth * (100 - right) / 100) - x)
  const height = Math.max(1, Math.ceil(sourceHeight * (100 - bottom) / 100) - y)
  const fit = Math.min(1, MAX_SIDE / Math.max(width, height))
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) throw new Error('La préparation de l’image est indisponible.')
  for (const scale of [fit, 0.7 * fit, 0.5 * fit]) {
    canvas.width = Math.max(1, Math.round(width * scale))
    canvas.height = Math.max(1, Math.round(height * scale))
    context.drawImage(source, x, y, width, height, 0, 0, canvas.width, canvas.height)
    const url = canvas.toDataURL('image/webp', 0.82)
    if (url.length <= LIBRE_IMAGE_MAX_CHARS && validLibreRaster(url)) return url
  }
  throw new Error('Cette image reste trop volumineuse après redimensionnement.')
}

export function cropLibreImage(image: HTMLImageElement, crop: LibreImageCrop): string {
  try {
    return encodeLibreImage(image, image.naturalWidth, image.naturalHeight, crop)
  } catch (error) {
    if (error instanceof DOMException && error.name === 'SecurityError') {
      throw new Error('Importez cette image depuis un fichier pour la recadrer.')
    }
    throw error
  }
}

export async function readLibreImage(file: File): Promise<string> {
  if (!TYPES.includes(file.type)) throw new Error('Choisissez une image JPG, PNG ou WebP.')
  if (file.size > MAX_SOURCE_BYTES) throw new Error('Choisissez une image de moins de 2,5 Mo.')
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error('Ce fichier ne contient pas une image lisible.')
  }
  try {
    return encodeLibreImage(bitmap, bitmap.width, bitmap.height, FULL_LIBRE_IMAGE)
  } finally {
    bitmap.close()
  }
}
