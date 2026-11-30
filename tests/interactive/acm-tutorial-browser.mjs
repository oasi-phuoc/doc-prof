import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import activities from '../../src/acm/activities.json' with { type: 'json' }

const activity = activities.find(({ id }) => id === 'acm-marionnettes-articulees-oiseau-bec-ouvrant')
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
  await page.addInitScript((activity) => {
    localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
    if (!history.state?.clairfleFiche) history.replaceState({ ...history.state, clairfleFiche: {
      id: 'acm-video-fixture', name: activity.title,
      recipe: { version: 1, seed: 91, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null, printCorrections: false,
        pages: [{ domain: 'acm', topic: 'acm-' + activity.theme, exerciseType: activity.id,
          difficulty: 'facile', count: 1, columns: 1 }] },
    } }, '')
    const toBlob = HTMLCanvasElement.prototype.toBlob
    HTMLCanvasElement.prototype.toBlob = function (callback, type, quality) {
      return toBlob.call(this, callback, type === 'image/webp' ? 'image/png' : type, quality)
    }
  }, activity)
  await page.goto('/generateur', { waitUntil: 'domcontentloaded', timeout: 180_000 })

  const open = page.getByRole('button', { name: 'Voir la vidéo', exact: true })
  const dialog = page.getByRole('dialog', { name: activity.title, exact: true })
  await open.waitFor()
  assert.equal(await page.locator('video').count(), 0)
  await open.focus()
  await page.keyboard.press('Enter')
  const player = dialog.locator('video')
  await player.waitFor()
  await page.waitForFunction(() => document.querySelector('.acm-tutorial video')?.readyState >= 2)
  assert.equal(await player.evaluate(video => video.paused && video.duration > 0 && video.videoWidth === 960), true)

  const chapters = dialog.getByRole('combobox', { name: 'Aller à', exact: true })
  assert.deepEqual(await chapters.getByRole('option').allTextContents(),
    ['Matériel', ...activity.steps.map((_, index) => `Étape ${index + 1}`)])
  await chapters.selectOption(String(activity.steps.length))
  await page.waitForFunction(() => {
    const video = document.querySelector('.acm-tutorial video')
    return video && !video.seeking && video.currentTime > 10
  })
  await dialog.getByText('Lire les consignes', { exact: true }).click()
  assert.equal(await dialog.locator('details li').count(), activity.steps.length)
  const downloading = page.waitForEvent('download')
  await dialog.getByRole('link', { name: 'Télécharger la vidéo', exact: true }).click()
  assert.equal((await downloading).suggestedFilename(), activity.title + '.webm')

  await page.emulateMedia({ media: 'print' })
  assert.equal(await player.isVisible(), false)
  assert.deepEqual(await page.locator('.print-only-sheets .acm-step-text').allTextContents(), activity.steps)
  await page.emulateMedia({ media: 'screen' })
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'detached' })
  assert.equal(await open.evaluate(button => button === document.activeElement), true)

  await page.getByRole('button', { name: 'Mode libre', exact: true }).click()
  const editor = page.locator('#activity-editor')
  await editor.getByRole('textbox', { name: 'Titre de l’activité', exact: true }).fill('Mon oiseau en carton')
  await editor.getByRole('textbox', { name: 'Nouvelle étape', exact: true }).fill('Compare les deux positions du bec.')
  await editor.getByRole('button', { name: 'Ajouter l’étape', exact: true }).click()
  await editor.getByRole('button', { name: 'Voir la vidéo', exact: true }).click()
  const custom = page.getByRole('dialog', { name: 'Mon oiseau en carton', exact: true })
  await custom.getByRole('combobox', { name: 'Aller à', exact: true }).waitFor()
  assert.equal(await custom.getByRole('option').last().textContent(), `Étape ${activity.steps.length + 1}`)
  assert.deepEqual(errors, [])
  console.log('ACM · Lecture, chapitres, téléchargement, impression, encodage de secours et mode Libre vérifiés.')
} finally {
  await browser?.close()
  await server.close()
}
