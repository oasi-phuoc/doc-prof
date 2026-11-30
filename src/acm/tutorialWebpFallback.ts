import encode, { init } from '@jsquash/webp/encode.js'
import encoder from '@jsquash/webp/codec/enc/webp_enc.wasm?url'
import simdEncoder from '@jsquash/webp/codec/enc/webp_enc_simd.wasm?url'

const ready = init({ locateFile: (name: string) => name.includes('_simd') ? simdEncoder : encoder })

export async function encodeTutorialSlide(context: CanvasRenderingContext2D): Promise<Blob> {
  await ready
  const { width, height } = context.canvas
  const data = await encode(context.getImageData(0, 0, width, height), { quality: 87, method: 2 })
  return new Blob([data], { type: 'image/webp' })
}
