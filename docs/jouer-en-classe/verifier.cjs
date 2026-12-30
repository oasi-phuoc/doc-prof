// Depuis la racine du dépôt : node docs/jouer-en-classe/verifier.cjs [--captures]
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const path = require('node:path')
const { chromium } = require(require.resolve('playwright', { paths: [process.cwd()] }))

const dossier = 'docs/jouer-en-classe'
const origine = 'http://localhost'
const maquette = `${origine}/${dossier}/maquette.html`
const fichiers = new Map(
  [
    `${dossier}/maquette.html`,
    'public/lib/images/interactive/owl-mascot-transparent.png',
    'public/lib/images/interactive/dragon-mascot-transparent.png',
  ].map((nom) => [`${origine}/${nom}`, path.resolve(nom)]),
)
const captures = process.argv.includes('--captures')
const tailles = [
  [1200, 720],
  [390, 844],
  [360, 800],
  [768, 1024],
  [1366, 768],
]

async function verifier(page, largeur) {
  const bouton = (id) => page.locator(id === 'home' ? '#home' : `button[data-do="${id}"]:visible`)
  const texte = () => page.locator('main').innerText()
  const combat = () => page.evaluate(() => [game.hp, game.enemy, game.energy])
  async function cadrage(etape) {
    const depassement = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    assert.ok(depassement <= 0, `${largeur} px · ${etape} · débordement horizontal de ${depassement} px`)
  }
  async function clic(id) {
    await bouton(id).click()
    await cadrage(id)
  }
  async function capture(nom, cible) {
    if (!captures || largeur !== cible) return
    await page.mouse.move(0, 0)
    await page.screenshot({ path: path.resolve(dossier, `${nom}.png`), fullPage: true })
  }

  await page.goto(maquette)
  await cadrage('Accueil')
  assert.equal(await bouton('class').getAttribute('aria-pressed'), 'true')
  await capture('accueil', 1200)
  await clic('saved')
  await clic('bank:0')
  assert.match(await texte(), /6 questions à choix/)
  assert.equal(await bouton('quiz').getAttribute('aria-pressed'), 'true')
  await capture('preparer', 1200)
  await clic('guided')
  assert.ok(await page.locator('dialog').isVisible())
  await clic('close')

  // Au tableau, le professeur révèle la réponse sans simuler de vote.
  await clic('launch')
  assert.equal(await page.locator('main [data-do^="answer:"]').count(), 0)
  await clic('pause')
  await clic('resume')
  await clic('reveal')
  await clic('toggle-review')
  await clic('next')
  assert.match(await texte(), /Tu quittes le cours/)

  // Une copie enrichie reste disponible en changeant de mode.
  await page.reload()
  await clic('saved')
  await clic('bank:0')
  await clic('edit:-1')
  const formulaire = page.locator('form')
  const champ = (nom) => formulaire.locator(`input[name="${nom}"]`)
  await champ('prompt').fill('Tu rencontres une amie à midi. Comment la salues-tu ?')
  for (const [i, choix] of ['Bonne nuit !', 'Salut !', 'Au revoir !', 'À demain !'].entries()) {
    await champ('choice').nth(i).fill(choix)
  }
  await champ('right').nth(1).check()
  await champ('hint').fill('Tu viens de la voir arriver.')
  await champ('why').fill('« Salut » convient entre amis.')
  await clic('preview-edit')
  assert.equal(await page.locator('dialog .answer').count(), 4)
  await clic('close')
  await formulaire.getByRole('button', { name: 'Ajouter', exact: true }).click()
  await cadrage('Ajout de la septième question')
  assert.match(await texte(), /7 questions à choix/)
  await clic('solo')
  await clic('fight')
  assert.match(await texte(), /4\s*\+\s*3 questions/)
  await clic('class')
  assert.match(await texte(), /4\s*\+\s*3 questions/)
  await clic('home')
  await clic('prep')
  assert.match(await texte(), /7 questions à choix/)
  await clic('undo')
  assert.match(await texte(), /6 questions à choix/)

  // L’essai autonome reproduit la partie de référence A, B, C, D, B, A.
  await page.reload()
  await clic('solo')
  await clic('demo')
  await capture('figaro', 1200)
  await clic('answer:0')
  assert.ok(await bouton('special').isDisabled())
  await clic('hit')
  await clic('next')
  await clic('answer:1')
  await clic('guard')
  await clic('next')
  await clic('answer:2')
  assert.deepEqual(await combat(), [90, 70, 2])
  await capture('action-mobile', 390)
  await clic('special')
  assert.deepEqual(await combat(), [90, 30, 0])
  await clic('next')
  await clic('answer:3')
  await clic('hit')
  await clic('next')
  await clic('answer:1')
  await clic('hit')
  const victoire = await combat()
  assert.deepEqual(victoire, [70, 0, 2])
  await clic('next')
  await clic('answer:0')
  assert.deepEqual(await combat(), victoire, 'Aucun effet de combat pendant la révision finale')
  await clic('next')
  assert.match(await texte(), /Bilan/i)
  await clic('home')
  assert.equal(await bouton('solo').getAttribute('aria-pressed'), 'true')
}

async function extras(page) {
  const texte = () => page.locator('main').innerText()
  const combat = () => page.evaluate(() => [game.hp, game.enemy, game.energy])
  const clics = async (...ids) => {
    for (const id of ids) {
      const zone = (await page.locator('dialog').isVisible()) ? 'dialog' : 'main'
      await page.locator(`${zone} [data-do="${id}"]`).click()
    }
  }
  const reponses = [0, 1, 2, 3, 1, 0]
  const doubleErreur = (i) => clics(`answer:${(i + 1) % 4}`, `answer:${(i + 2) % 4}`)
  await page.goto(maquette)
  await clics('join')
  assert.match(await page.locator('dialog').innerText(), /code à six chiffres/i)
  await clics('close')
  await page.emulateMedia({ media: 'print' })
  try {
    assert.ok(await page.locator('main').isHidden())
    assert.deepEqual(await page.locator('#paper div:visible').allInnerTexts(), [
      'A ●',
      'B ■',
      'C ▲',
      'D ◆',
      'E ★',
      'F ✚',
    ])
  } finally {
    await page.emulateMedia({ media: 'screen' })
  }

  // En solo, la première erreur clôt la question du quiz.
  await clics('solo', 'saved', 'bank:0', 'launch', 'answer:1')
  assert.match(await texte(), /À revoir/)
  assert.doesNotMatch(await texte(), /indice|réessaie/i)
  await clics('next', 'pause', 'leave', 'exit:prep')
  assert.match(await texte(), /6 questions à choix/)

  // Le KO de la classe au tour 5 laisse la sixième question jouable.
  await page.reload()
  await clics('demo', 'answer:1')
  assert.match(await texte(), /La classe/)
  assert.match(await texte(), /Un indice/)
  assert.deepEqual(await combat(), [100, 100, 0])
  await clics('answer:0', 'hit')
  assert.deepEqual(await combat(), [90, 90, 0])
  for (let i = 1; i < reponses.length; i++) {
    await clics('next')
    await doubleErreur(reponses[i])
    if (i === 4) assert.deepEqual(await combat(), [0, 90, 0])
  }
  assert.equal(await page.evaluate(() => game.history.length), 6)
  await clics('next')
  const initial = await texte()
  assert.match(initial, /Le dragon gagne/)
  assert.deepEqual(await page.locator('main .result').allInnerTexts(), ['0', '1', '5'])
  await clics('review')
  for (const bonne of reponses) await clics(`answer:${bonne}`, 'next')
  assert.match(await texte(), /Bilan de révision/)
  await clics('original')
  assert.equal(await texte(), initial)

  // Deux tours ratés, puis le bouclier absorbe les 60 dégâts du tour 5.
  await clics('replay')
  await doubleErreur(0)
  await clics('next')
  await doubleErreur(1)
  await clics('next', 'answer:2', 'hit', 'next', 'answer:3', 'special')
  assert.deepEqual(await combat(), [60, 40, 0])
  await clics('next', 'answer:1', 'guard')
  assert.deepEqual(await combat(), [60, 30, 1])
  await clics('next', 'answer:0', 'special')
  assert.deepEqual(await combat(), [60, 0, 0])
  await clics('next')
  assert.match(await texte(), /Victoire/)
}

async function banques(page) {
  const cliquer = async (...actions) => {
    for (const action of actions) await page.locator('main [data-do="' + action + '"]').click()
  }
  for (let n = 0; n < 7; n++) {
    const mobile = n === 6
    await page.setViewportSize(mobile ? { width: 390, height: 844 } : { width: 1200, height: 768 })
    await page.goto(maquette)
    await cliquer('new', 'bank:' + n, 'fight')
    if (n >= 5) {
      await page.locator('summary').click()
      assert.equal(
        await page.locator('[data-do^="up:"], [data-do^="remove:"], [data-do="append"]').count(),
        0,
      )
      await page.locator('summary').click()
    }
    await cliquer('launch')
    if (n === 5) assert.match(await page.locator('main').innerText(), /8 cartons de 12/)
    if (n === 6) {
      assert.match(await page.locator('main').innerText(), /quai 2/)
      assert.equal(
        await page.locator('main .dragon').evaluate((e) => getComputedStyle(e).transform),
        'matrix(-1, 0, 0, 1, 0, 0)',
      )
      for (const [width, height, image] of [
        [390, 844, 'mobile'],
        [1366, 768, 'face-a-face'],
      ]) {
        await page.setViewportSize({ width, height })
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        if (captures) {
          await page.mouse.move(0, 0)
          await page.screenshot({
            path: path.resolve(dossier, 'figaro', 'Figaro-' + image + '.png'),
            fullPage: true,
          })
        }
      }
    }
    const solutions = await page.evaluate(() => game.questions.map((q) => q[2]))
    assert.ok(solutions.length >= 3)
    for (const answer of solutions) {
      await cliquer('answer:' + answer)
      if (await page.locator('[data-do=hit]').count()) await cliquer('hit')
      await cliquer('next')
    }
    assert.equal(await page.evaluate(() => game.history.length), solutions.length)
    assert.match(await page.locator('main').innerText(), /Victoire/)
  }
  // Série de neuf questions indépendantes. Le combat finit avant les questions.
  await page.goto(maquette)
  await cliquer('saved', 'bank:0', 'append', 'bank:1', 'fight', 'launch')
  assert.deepEqual(await page.evaluate(() => game.sizes), [5, 4])
  for (const answer of await page.evaluate(() => game.questions.map((q) => q[2]))) {
    await cliquer('answer:' + answer)
    if (await page.locator('[data-do=hit]').count()) await cliquer('hit')
    await cliquer('next')
  }
  assert.deepEqual(await page.evaluate(() => [game.history.length, game.results.length]), [9, 2])
  // L’éditeur exige la mission d’un parcours PQ.
  await page.goto(maquette)
  await cliquer('new', 'blank')
  await page.selectOption('[name=area]', '6')
  assert.equal(await page.locator('[name=case]').evaluate((e) => e.required && !e.validity.valid), true)
  assert.match(await page.locator('main').innerText(), /Décision à prendre/)
}

async function verifierThemes(page) {
  const bouton = (id) => page.locator('main [data-do="' + id + '"]')
  const cliquer = (id) => bouton(id).click()
  const choisir = (id, option) => page.selectOption('#' + id, String(option))
  const cases = page.locator('input[name=unit]')
  const caseDe = (id) => page.locator('input[name=unit][value="' + id + '"]')
  const selection = () => cases.evaluateAll((els) => els.filter((el) => el.checked).map((el) => el.value))
  const cadrage = async (nom) => {
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), nom)
  }
  async function capture(nom) {
    if (!captures || page.viewportSize().width !== 1200) return
    await page.mouse.move(0, 0)
    await page.screenshot({ path: path.resolve(dossier, nom + '.png'), fullPage: true })
  }
  async function preparer(nombre) {
    assert.ok(await bouton('prepare-topics').isEnabled())
    await cadrage('Sélecteur de thèmes')
    // Reconstituer indépendamment le contenu attendu à partir des filtres visibles.
    const attendues = await page.evaluate(() => {
      const matiere = curricula[document.querySelector('#subject').value]
      const niveau = document.querySelector('#level')?.value ?? Object.keys(matiere.levels)[0]
      const theme = matiere.levels[niveau][document.querySelector('#chapter')?.value ?? 0]
      const ids = [...document.querySelectorAll('input[name=unit]:checked')].map((el) => el.value)
      return theme.units
        .filter((u) => !ids.length || ids.includes(String(u.id)))
        .flatMap((u) => u.items.map((q) => q[0]))
    })
    if (nombre !== undefined) assert.equal(attendues.length, nombre)
    assert.ok(attendues.length > 0)
    await cliquer('prepare-topics')
    const [titre, questions] = await page.evaluate(() => [draft.title, draft.questions.map((q) => q[0])])
    assert.ok(titre.trim())
    assert.deepEqual(questions.slice().sort(), attendues.slice().sort(), 'Sélection exacte pour ' + titre)
    await cadrage(titre)
    return questions
  }
  for (const width of [1200, 360]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto(maquette)
    if (width === 360) await cliquer('solo')
    await cliquer('topics')
    const a1 = ['salutations', 'identite', 'nationalites', 'metiers']
    assert.equal(await page.inputValue('#subject'), '0')
    assert.equal(await page.inputValue('#level'), 'A1')
    assert.deepEqual(await selection(), a1)
    await capture('themes-fle')
    await preparer(15)
    await cliquer('refine')
    await cliquer('none-units')
    assert.ok(await bouton('prepare-topics').isDisabled())
    await cliquer('all-units')
    assert.deepEqual(await selection(), a1)
    await cliquer('none-units')
    await caseDe('identite').click()
    await preparer(3)
    await cliquer('refine')
    assert.deepEqual(await selection(), ['identite'])
    await choisir('chapter', 1)
    await preparer(9)
    await cliquer('refine')
    await choisir('subject', 1)
    assert.equal(await page.inputValue('#level'), 'EVA')
    assert.deepEqual(await selection(), ['304', '307', '308'])
    await caseDe('304').click()
    await capture('modules-eva')
    await preparer(12)
    await cliquer('refine')
    assert.deepEqual(await selection(), ['307', '308'])
    await caseDe('307').click()
    const module308 = await preparer(6)
    await cliquer('refine')
    assert.deepEqual(await selection(), ['308'])
    await choisir('level', 'PQ')
    assert.equal(await cases.count(), 0)
    await choisir('chapter', 1)
    const mission = await preparer()
    assert.ok(!mission.some((s) => module308.includes(s)))
    await cliquer('fight')
    await cliquer('launch')
    assert.equal(await page.evaluate(() => game.solo), width === 360)
    assert.deepEqual(await page.evaluate(() => game.questions.map((q) => q[0])), mission)
    await cadrage('Mission pratique PQ')
  }
  await page.setViewportSize({ width: 1200, height: 800 })
  await page.goto(maquette)
  await cliquer('topics')
  await choisir('level', 'A2')
  await preparer(9)
  await cliquer('refine')
  await choisir('level', 'B1')
  await preparer(3)
  await cliquer('refine')
  for (const domaine of [2, 3, 4, 5]) {
    await choisir('subject', domaine)
    if (domaine < 4) {
      assert.equal(await page.locator('#level').count(), 0)
      await choisir('chapter', 1)
    } else {
      await choisir('level', 'CFR')
    }
    await preparer(3)
    await cliquer('refine')
  }
  console.log('OK · thèmes FLE, modules EVA, cas PQ, maths et tests, classe et solo')
}

async function verifierBilanModules(page) {
  await page.goto(maquette)
  const click = (id) => page.locator('main [data-do="' + id + '"]').click()
  await click('solo')
  await click('topics')
  await page.selectOption('#subject', '1')
  await page.uncheck('[value="304"]')
  await click('prepare-topics')
  await page.locator('main summary').click()
  await click('remove:0')
  await click('refine')
  assert.match(await page.locator('#selected').innerText(), /11 questions/)
  await click('back-topics')
  await click('undo')
  assert.equal(await page.evaluate(() => draft.questions.length), 12)
  await click('launch')
  const answers = await page.evaluate(() => game.questions.map((q) => q[2]))
  for (const [index, answer] of answers.entries()) {
    await click('answer:' + (index === 7 ? (answer + 1) % 3 : answer))
    await click('next')
  }
  assert.deepEqual(await page.locator('.groups b').allTextContents(), ['6 · 0 à revoir', '6 · 1 à revoir'])
  await click('review')
  assert.deepEqual(await page.evaluate(() => game.questions.map((q) => q[5].unit)), ['308'])
  await click('answer:' + answers[7])
  await click('next')
  await click('original')
  assert.deepEqual(await page.locator('.groups b').allTextContents(), ['6 · 0 à revoir', '6 · 1 à revoir'])
  const verifications = await page.evaluate(() => {
    const units = curricula.flatMap((m) =>
      Object.values(m.levels)
        .flat()
        .flatMap((t) => t.units),
    )
    const qs = units.flatMap((u) => u.items)
    return [
      units.length,
      qs.length,
      new Set([...qs, ...Object.values(banks).flat()].map((q) => q[0])).size,
      qs.every(([q, c, k, why, hint]) => q && c[k] && why && hint && new Set(c).size === c.length),
    ]
  })
  assert.deepEqual(verifications, [24, 87, 93, true])
  console.log('OK · 87 questions par thème, bilan des modules 307 et 308, révision ciblée et annulation')
}

async function lancer() {
  const executablePath =
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
    (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
  const navigateur = await chromium.launch({ executablePath })
  try {
    const page = await navigateur.newPage()
    const erreurs = []
    page.setDefaultTimeout(4000)
    page.on('pageerror', (erreur) => erreurs.push(erreur.message))
    page.on('requestfailed', (requete) => erreurs.push(requete.url()))
    await page.route('**/*', (route) => {
      const fichier = fichiers.get(route.request().url())
      return fichier ? route.fulfill({ path: fichier }) : route.abort()
    })
    for (const [width, height] of tailles) {
      await page.setViewportSize({ width, height })
      await verifier(page, width)
      assert.deepEqual(erreurs, [])
      console.log(`OK · ${width} × ${height}`)
    }
    await extras(page)
    await banques(page)
    await verifierThemes(page)
    await verifierBilanModules(page)
    assert.deepEqual(erreurs, [])
    console.log('OK · révision, six matières, deux manches, EVA et PQ, cas tactique et cartes A–F')
  } finally {
    await navigateur.close()
  }
}

lancer().catch((erreur) => {
  console.error(erreur)
  process.exitCode = 1
})
