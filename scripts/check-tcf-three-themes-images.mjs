import {parseEditorialJson} from '../src/tcf/editorial-json.mjs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'vite'

// Les références historiques peuvent être hors du périmètre d’un checkout sparse.
const repositoryFile = path => existsSync(path) ? readFileSync(path) : execFileSync('git', ['show', 'HEAD:' + path])
const review = parseEditorialJson(repositoryFile('docs/tcf/po-trois-themes-images-20261107.json').toString('utf8'))
const cfr = parseEditorialJson(readFileSync('src/tcf/content/po-cfr-theme-replacements.json', 'utf8'))
const aliases = parseEditorialJson(readFileSync('src/tcf/scenario-image-replacements.json', 'utf8'))
const retired = new Map(Object.entries(cfr).filter(([old, { path }]) => aliases[old] === path))
const approved = new Set(review.images.map(({ after }) => retired.get(after)?.path ?? after))
const po = parseEditorialJson(readFileSync('public/lib/images/tcf/po/illustrations-manifest.json', 'utf8'))
const renewedSeries = new Map(po.images
  .filter(({ style_revision }) => style_revision === '20261209-tcf-tpf')
  .map(({ path, sha256 }) => [path, sha256]))
const cfrPaths = new Set(Object.values(cfr).map(({ path }) => path))
const checksum = bytes => createHash('sha256').update(bytes).digest('hex')
// Empreintes des visuels partagés repris après la revue de novembre.
const sharedUpdates = new Map([
  ['/lib/images/tcf/qcm-audit/co834-seance-cinema-dessinee.webp', 'cfe13379e9ffbc9a4b124afd93f9ecfef3c437e715b15d78d75ccc1e9adfc196'],
  ['/lib/images/tcf/qcm-audit/co57-fete-musique.webp', 'fc9b5bee30fe9989be10b8435ef0014f943ad198e59a49e6dc4ad1e9aad89818'],
  ['/lib/images/tcf/qcm-audit/co306-terrasse-dessine.webp', 'b18c69f6442ae5a0a9813d0cdac82c11bd024ad1b1e1fed18e4f7ccbe517a70f'],
])
for (const row of review.images) {
  assert.equal(row.status, 'visually_reviewed_for_theme')
  assert.ok(!row.after.includes('/vocabulaire/'))
  if (!retired.has(row.after)) {
    assert.equal(checksum(repositoryFile(`public${row.after}`)), renewedSeries.get(row.after) ?? sharedUpdates.get(row.after) ?? row.sha256, row.after)
  }
}
assert.equal(cfrPaths.size, Object.keys(cfr).length)
for (const [previous, { path, sha256, width, height }] of Object.entries(cfr)) {
  assert.match(path, /^\/lib\/images\/tcf\/po\/cfr-themes\/[a-z0-9-]+\.webp$/)
  assert(width >= 1200 && width * 3 === height * 4, path)
  assert.equal(checksum(readFileSync('public' + path)), sha256)
  if (retired.has(previous)) {
    assert.ok(!existsSync('public' + previous), previous)
  } else {
    assert.notEqual(checksum(repositoryFile('public' + previous)), sha256)
  }
}
const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
try {
  const { threeThemeImageSrc } = await vite.ssrLoadModule('/src/tcf/three-themes-images.ts')
  const { tcfExerciseItems } = await vite.ssrLoadModule('/src/tcf/generate.ts')
  const { createRng } = await vite.ssrLoadModule('/src/math/rng.ts')
  for (const row of review.images) {
    const current = retired.get(row.after)?.path ?? row.after
    assert.equal(threeThemeImageSrc(row.before), current)
    assert.equal(threeThemeImageSrc(row.before.slice('/lib/images/'.length)), current)
    assert.equal(threeThemeImageSrc(row.before + '?v=1'), current + '?v=1')
    assert.equal(threeThemeImageSrc(row.after), current)
  }
  for (const [previous, { path }] of Object.entries(cfr)) {
    assert.equal(threeThemeImageSrc(previous + '?v=1#image', 'A1-A2'), path + '?v=1#image')
    assert.equal(threeThemeImageSrc(path, 'A1-A2'), path)
    assert.equal(threeThemeImageSrc(previous, 'A0-A1'), threeThemeImageSrc(previous))
  }
  const draws = new Set()
  for (const level of ['a0-a1', 'a1-a2']) {
    const exercise = parseEditorialJson(readFileSync(`src/tcf/content/${level}/po.json`, 'utf8')).find((e) => e.type_exercice === 'trois_themes')
    assert.equal(exercise.support.themes.length, 15)
    for (const theme of exercise.support.themes) {
      assert.ok(theme.images.length >= 4)
      assert.equal(new Set(theme.images).size, theme.images.length)
      assert.ok(theme.images.every((p) => approved.has(p) || level === 'a1-a2' && cfrPaths.has(p)))
    }
    if (level === 'a1-a2') {
      const current = new Set(exercise.support.themes.flatMap(theme => theme.images))
      for (const [previous, { path }] of Object.entries(cfr)) {
        assert.ok(current.has(path), path)
        assert.ok(!current.has(previous), previous)
      }
    }
    for (let seed = 1; seed <= 32; seed++) {
      const items = tcfExerciseItems(exercise, createRng(seed))
      const themes = items[0].tcf.exercise.support.themes
      assert.equal(themes.length, 3)
      assert.equal(new Set(themes.map((t) => t.theme)).size, 3)
      for (const theme of themes) {
        assert.equal(theme.images.length, 4)
        const pool = exercise.support.themes.find((t) => t.theme === theme.theme).images
        assert.ok(theme.images.every((p) => pool.includes(p) && !p.includes('/vocabulaire/')))
      }
      draws.add(JSON.stringify(themes.map((t) => [t.theme, t.images])))
    }
    // A saved sheet containing legacy URLs must also migrate on regeneration.
    const legacy = structuredClone(exercise)
    for (const theme of legacy.support.themes) theme.images = review.images.filter((r) => r.theme === theme.theme).map((r) => r.before)
    const migrated = tcfExerciseItems(legacy, createRng(123))[0].tcf.exercise.support.themes
    assert.ok(migrated.every((t) => t.images.every((p) => approved.has(p) || level === 'a1-a2' && cfrPaths.has(p))))
  }
  assert.ok(draws.size > 20, 'theme selection and image selection vary with refresh seed')
  console.log(`PO trois thèmes : 15 thèmes, ${cfrPaths.size} illustrations CFR recréées, 64 tirages et anciens supports vérifiés.`)
} finally { await vite.close() }
