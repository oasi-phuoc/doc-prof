import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

const side = 40
const ivory = [254, 244, 228, 255]

function raster(pixelAt) {
  const pixels = new Uint8ClampedArray(side * side * 4)
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) pixels.set(pixelAt(x, y), (y * side + x) * 4)
  }
  return pixels
}

test('TCF mattes isolated objects and their openings while preserving scenes and existing transparency', async () => {
  const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const { revealTcfObjectBackground } = await vite.ssrLoadModule('/src/tcf/object-transparency.ts')
    const { isTcfObjectImage } = await vite.ssrLoadModule('/src/tcf/worksheet-object-images.ts')
    const foreground = [62, 102, 164, 255]
    const object = raster((x, y) => {
      const inside = x >= 8 && x <= 31 && y >= 8 && y <= 31
      const opening = x >= 16 && x <= 24 && y >= 16 && y <= 24
      return inside && !opening ? foreground : ivory
    })
    assert.equal(revealTcfObjectBackground(object, side, side), 'cutout')
    assert.equal(object[3], 0)
    assert.equal(object[(20 * side + 20) * 4 + 3], 0)
    assert.deepEqual([...object.slice((12 * side + 12) * 4, (12 * side + 12) * 4 + 4)], foreground)

    const scene = raster((_x, y) => y < 20 ? [70, 140, 211, 255] : [75, 114, 55, 255])
    const before = scene.slice()
    assert.equal(revealTcfObjectBackground(scene, side, side), 'opaque')
    assert.deepEqual(scene, before)

    const transparent = raster((x, y) => x > 8 && y > 8 ? foreground : [0, 0, 0, 0])
    assert.equal(revealTcfObjectBackground(transparent, side, side), 'native')
    assert(isTcfObjectImage('/lib/images/tcf/qcm-audit/co834-parapluie-dessine.webp'))
    assert(!isTcfObjectImage('/lib/images/tcf/po/a1/a-l-hotel-1.webp'))
  } finally {
    await vite.close()
  }
})
