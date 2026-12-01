import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import activities from '../../src/acm/activities.json' with { type: 'json' }

const samples = [
  { id: 'acm-illusions-optiques-longueurs', motion: [2.32, 2.88, 3.37], cues: 9 },
  { id: 'acm-illusions-optiques-main-relief', motion: [3.11, 3.54, 4.21], cues: 13 },
  { id: 'acm-symetrie-a-completer-renard-quadrillage', motion: [5.19, 5.42, 5.88], cues: 6 },
  { id: 'acm-symetrie-a-completer-pont-axe-oblique', motion: [5.08, 5.44, 5.97], cues: 7 },
  { id: 'acm-arts-anciens-frise-vases-grecs', motion: [2.64, 3.10, 3.53], cues: 6 },
  { id: 'acm-arts-anciens-frise-sur-cylindre', motion: [2.12, 2.56, 3.01], cues: 6 },
  { id: 'acm-origami-chien', motion: [3.42, 4.07, 4.71], cues: 7 },
  { id: 'acm-sculpture-en-papier-mache-coupelle-moulee', motion: [6.23, 6.81, 7.23], cues: 6 },
  { id: 'acm-peinture-branche-fleurie', motion: [3.14, 4.05, 4.97], cues: 7 },
]
const fixtureIds = [...samples.map(({ id }) => id), 'acm-origami-chat']
const server = await createServer({
  server: { host: '127.0.0.1', port: 0, hmr: false, watch: null },
  define: { 'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('/__libre_fiches') },
})
let browser
try {
  await server.listen()
  const baseURL = 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  const context = await browser.newContext({ baseURL, acceptDownloads: true })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  page.setDefaultTimeout(60_000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.addInitScript((entries) => {
    localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
    const id = new URL(location.href).searchParams.get('test-activity')
    const activity = entries.find(entry => entry.id === id)
    if (!activity || history.state?.clairfleFiche?.id === id) return
    history.replaceState({ ...history.state, clairfleFiche: {
      id, name: activity.title,
      recipe: { version: 1, seed: 91, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null, printCorrections: false,
        pages: [{ domain: 'acm', topic: 'acm-' + activity.theme, exerciseType: id,
          difficulty: 'facile', count: 1, columns: 1 }] },
    } }, '')
  }, activities.filter(({ id }) => fixtureIds.includes(id)).map(({ id, title, theme }) => ({ id, title, theme })))
  const open = page.getByRole('button', { name: 'Voir le geste en vidéo', exact: true })

  for (const { id, motion, cues } of samples) {
    const activity = activities.find(entry => entry.id === id)
    assert(activity?.tutorialVideo)
    const { src, captions } = activity.tutorialVideo
    const mobile = activity.theme === 'sculpture-en-papier-mache'
    await page.setViewportSize({ width: mobile ? 390 : 1280, height: mobile ? 820 : 900 })
    await page.goto('/generateur?test-activity=' + id, { waitUntil: 'domcontentloaded', timeout: 180_000 })
    await open.waitFor()
    await open.focus()
    await page.keyboard.press('Enter')
    const dialog = page.getByRole('dialog', { name: activity.title, exact: true })
    const player = dialog.locator('video')
    await player.waitFor()
    if (mobile) assert((await dialog.boundingBox()).width < 390)
    await page.waitForFunction(() => document.querySelector('.acm-tutorial video')?.readyState >= 1)
    assert.equal(await player.getAttribute('src'), src)
    assert.equal(await player.locator('track').getAttribute('src'), captions)
    assert.equal(await player.evaluate(video => video.paused && video.duration > 20 && video.videoWidth > 750), true)
    await player.evaluate(video => video.play())
    await page.waitForFunction(() => document.querySelector('.acm-tutorial video')?.currentTime > 0)
    await player.evaluate(video => video.pause())
    await page.waitForFunction(cues => document.querySelector('.acm-tutorial track')?.track.cues?.length === cues, cues)
    const frames = await player.evaluate(async (video, timestamps) => {
      const canvas = document.createElement('canvas')
      canvas.width = 220
      canvas.height = 165
      const context = canvas.getContext('2d')
      const frames = []
      for (const time of timestamps) {
        const done = new Promise(resolve => video.addEventListener('seeked', resolve, { once: true }))
        video.currentTime = time
        await done
        context.drawImage(video, 0, 0, 220, 165)
        frames.push(canvas.toDataURL())
      }
      return frames
    }, motion)
    assert.equal(new Set(frames).size, motion.length)

    const downloading = page.waitForEvent('download')
    await dialog.getByRole('link', { name: 'Télécharger la vidéo', exact: true }).click()
    assert.equal((await downloading).suggestedFilename(), activity.title + '.mp4')
    await page.emulateMedia({ media: 'print' })
    assert.equal(await player.isVisible(), false)
    assert.deepEqual(await page.locator('.print-only-sheets .acm-step-text').allTextContents(), activity.steps)
    await page.emulateMedia({ media: 'screen' })
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'detached' })
    assert.equal(await open.evaluate(button => button === document.activeElement), true)
  }

  await page.getByRole('button', { name: 'Mode libre', exact: true }).click()
  const editor = page.locator('#activity-editor')
  await editor.getByRole('textbox', { name: 'Titre de l’activité', exact: true }).fill('Ma branche en fleurs')
  await editor.getByRole('button', { name: 'Voir le geste de la fiche d’origine en vidéo', exact: true }).click()
  const original = page.getByRole('dialog', { name: 'Branche en fleurs au coton-tige', exact: true })
  await original.waitFor()
  await original.getByRole('button', { name: 'Fermer', exact: true }).click()
  await original.waitFor({ state: 'detached' })

  const id = 'acm-origami-chat'
  await page.goto('/generateur?test-activity=' + id, { waitUntil: 'domcontentloaded', timeout: 180_000 })
  await page.getByRole('button', { name: 'Activité · Tête de chat en origami', exact: true }).waitFor()
  assert.equal(await open.count(), 0)
  assert.equal(await page.getByRole('button', { name: 'Voir la vidéo', exact: true }).count(), 0)
  assert.equal(await page.locator('.acm-tutorial video').count(), 0)
  assert.deepEqual(errors, [])
  console.log(`ACM · Lecture et mouvement vérifiés sur ${samples.length} démonstrations. Sous-titres, impression et fiche d’origine vérifiés.`)
} finally {
  await browser?.close()
  await server.close()
}
