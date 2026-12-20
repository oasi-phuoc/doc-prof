import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const themes = [
  ['8. Respectons notre immeuble !', [
    ['a1-l06', 'L’immeuble', 'la boîte aux lettres', 'le couloir'],
    ['qualites', 'Les qualités des voisins', 'patient', 'timide'],
    ['voisinage', 'Les règles de voisinage', 'la machine à laver', 'la balayette'],
    ['animaux', 'Les animaux domestiques', 'le lapin', 'le chaton'],
    ['vieClasse', 'Les règles de la classe', 'lever la main', 'le cahier'],
  ]],
  ['9. Le cours commence à quelle heure ?', [
    ['a1-l07', 'Les cours et les horaires', 'l’emploi du temps', 'la semaine'],
    ['campus', 'Se repérer dans l’école', 'la cantine', 'l’escalier'],
    ['materiel', 'Le matériel et les consignes', 'la trousse', 'le compas'],
    ['devoirs', 'Les devoirs et les examens', 'l’examen', 'le surligneur'],
    ['inscription', 'L’inscription et la carte d’étudiant', 'un formulaire', 'le passeport'],
  ]],
  ['10. Je me couche tôt.', [
    ['tempsJournee','Les moments de la journée','le matin','la semaine'],
    ['rituels','Les habitudes du matin et du soir','le réveil','l’oreiller'],
    ['a1-l08','La toilette et les vêtements','la serviette','le pantalon'],
    ['troisRepas','Les trois repas','le poisson','le pain'],
    ['quotidien','Les activités du quotidien','téléphoner','manger'],
  ]],
  ['12. Ça me plaît !', [
    ["a1-l10", "Essayer un vêtement", "la veste", "le pull"],
    ["cadeaux", "Choisir un cadeau", "la montre", "la casquette"],
    ["couleurs", "Choisir une couleur", "rouge", "la robe"],
    ["accessoires", "Les accessoires", "le sac à main", "les chaussures"],
    ["matieres", "Les matières", "le coton", "le pull"],
  ]],
  ['13. Je suis végétarien !', [
    ["a1-l11", "Commander un plat sans viande", "le menu", "la quiche"],
    ["boissons", "Choisir une boisson", "l’eau gazeuse", "le sucre"],
    ["marche", "Les fruits et les légumes", "la carotte", "la salade composée"],
  ]],
  ['14. Une tarte pour combien ?', [
    ["a1-l12", "Le pain et les sandwichs", "le pain", "la salade composée"],
    ["recette", "Préparer un gâteau", "la farine", "le chocolat"],
    ["patisseries", "Les pâtisseries", "la tarte", "le croissant"],
    ["viennoiseries", "Les viennoiseries", "le croissant", "la boulangerie"],
  ]],
  ['16. Chez le médecin', [
    ["a1-l13", "Dire où on a mal", "le genou", "le ventre"],
    ["consultation", "Déplacer un rendez-vous médical", "le médecin", "l’infirmière"],
  ]],
  ['17. À la pharmacie', [
    ["a1-l14", "Retirer une commande", "l’ordonnance", "le sirop"],
    ["garde", "Trouver la pharmacie de garde", "la pharmacie", "la carte d’assurance"],
  ]],
  ['18. Quel bus va à la mairie ?', [
    ["a1-l15", "Prendre le bon bus", "le bus", "le marché"],
    ["itineraire", "Indiquer un chemin à pied", "la rue", "la place"],
    ['lieuxVille', 'Les lieux en ville', 'la mairie', 'le marché'],
  ]],
  ['19. Tu vas où ?', [
    ["a1-l16", "Lire un horaire de train", "le train", "le wagon"],
    ["billets", "Acheter un titre de transport", "le guichet de gare", "le tram"],
    ['voiture', 'Partager un trajet en voiture', 'la voiture', 'l’embouteillage'],
    ['autocar', 'Partir en car', 'l’autocar', 'le voyageur'],
  ]],
  ['20. J’ai un vol pour Bruxelles.', [
    ["a1-l17", "Vérifier un vol", "l’avion", "le visa"],
    ["bagages", "Enregistrer et retrouver ses bagages", "la valise", "la sécurité"],
    ['formalites', 'Préparer ses documents de voyage', 'le passeport', 'la carte d’embarquement'],
  ]],
  ['21. On voudrait réserver pour 2 nuits.', [
    ["a1-l18", "Réserver une chambre", "l’hôtel", "la valise"],
    ["pension", "Choisir une formule de séjour", "le camping", "le refuge"],
    ['chambre', 'Décrire la chambre', 'le lit', 'la couverture'],
    ['paysages', 'Explorer les paysages suisses', 'la montagne', 'le sentier'],
  ]],
  ['22. La météo', [
    ['meteo', 'Quel temps fait-il ?', 'la pluie', 'la température'],
  ]],
  ['23. Les activités sportives', [
    ["a1-l19", "Proposer une activité sportive", "le vélo", "le football"],
  ]],
  ['24. On va voir ce spectacle ?', [
    ["a1-l20", "Inviter à un spectacle", "le concert", "la danse"],
    ["musees", "Organiser une visite au musée", "le musée", "le dessin"],
    ['lieuxCulturels', 'Trouver le lieu de la sortie', 'le cinéma', 'le cinéma en plein air'],
    ['artistes', 'Rencontrer les artistes', 'la chanteuse', 'l’actrice'],
  ]],
]
const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] })
try {
  for (const [lesson, units] of themes) {
    if (process.env.FLE_LESSON && !lesson.startsWith(process.env.FLE_LESSON + '.')) continue
    const context = await browser.newContext({ viewport: { width: 1440, height: 1020 } })
    await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
    const page = await context.newPage()
    page.setDefaultTimeout(60000)
    const errors = []
    page.on('pageerror', err => errors.push(err.message))
    const click = name => page.getByRole('button', {name, exact:true}).first().click({timeout:30000})
    const pick = async (field, name) => {
      await generatorButton(page, field).click()
      await page.getByRole('option', {name, exact:true}).click({timeout:30000})
    }
    const sheets = page.locator('.fle-dossier:visible')
    const step = name => page.locator(`.fle-dossier[data-step="${name}"]:visible`)
    await page.goto(url + '/generateur', {waitUntil:'domcontentloaded'})
    await pick('Domaine','FLE A1')
    await page.locator('[data-identity="alphabetWords"]:visible').first().waitFor()
    await pick('Thème',lesson)
    await step('lexique').first().waitFor()
    await click('Guide et dossier de la leçon')
    const dialog = page.getByRole('dialog', {name:'Cours FLE'})
    await dialog.evaluate(el => {
      window.print = () => {
        window.flePrint = [...el.querySelectorAll('.fle-stack > article')].map(sheet => ({
          unit:sheet.dataset.unit, key:sheet.innerText.includes('Corrigé'),
          missing:[...sheet.querySelectorAll('img')].some(img => !img.naturalWidth),
          overflow:sheet.scrollHeight > sheet.clientWidth*297/210+3 || sheet.scrollWidth > sheet.clientWidth+1,
        }))
      }
    })
    for (const [action, count, key] of [
      ['Imprimer le dossier de vocabulaire', 3 * units.length, false],
      ['Imprimer les corrigés de vocabulaire', 2 * units.length, true],
    ]) {
      await page.evaluate(() => { window.flePrint = null })
      await dialog.getByRole('button', {name:action, exact:true}).click()
      await page.waitForFunction(() => window.flePrint, undefined, {timeout:30000})
      const printed = await page.evaluate(() => window.flePrint)
      assert.equal(printed.length,count)
      assert.deepEqual([...new Set(printed.map(p => p.unit))],units.map(([unit]) => unit))
      assert.deepEqual(printed.filter(p => p.missing || p.overflow || p.key !== key),[])
    }
    await dialog.getByRole('button', {name:'Fermer',exact:true}).click()
    for (const [i,[unit, title, word, extra]] of units.entries()) {
      if (i) await pick('Sous-thème', (i+1) + '. ' + title)
      await step('lexique').first().getByText(word, {exact:true}).waitFor()
      await pick('Rubrique','Fiches')
      await step('vocabulaire').first().getByText('Je retrouve les mots').waitFor()
      await pick('Rubrique','Exercices')
      await step('vocabulaire').first().getByText('Les mots en situation').waitFor()
      await click('Générer')
      await step('bilan').first().waitFor()
      const application = [8, 9, 10, 12, 13, 14, 18, 19, 20, 21, 22, 23, 24].includes(parseInt(lesson, 10))
      assert.equal(await sheets.count(), application ? 12 : 11)
      assert.equal(await step('vocabulaire').count(), application ? 3 : 2)
      await step('vocabulaire').locator('img').evaluateAll(imgs => Promise.all(imgs.map(img => img.decode())))
      assert.ok(await sheets.evaluateAll((els,key) => els.every(el => el.dataset.unit === key),unit))
      await step('lexique').locator('img').evaluateAll(imgs => Promise.all(imgs.map(img => img.decode())))
      assert.equal(await step('lexique').locator('.fle-listen a').count(),6)
      const listen = step('CO').locator('.fle-listen a')
      assert.equal(await listen.getAttribute('href'),await listen.locator('svg').getAttribute('data-audio-url'))
      await listen.click()
      await page.waitForFunction(() => [...document.querySelectorAll('.fle-dossier[data-step="CO"] audio')].some(a=>a.currentTime>0))
      const normal = await step('CE').locator('.fd-text').innerText()
      await pick('Niveau de l’écrit','A1 renforcé · fin A1')
      assert.notEqual(normal, await step('CE').locator('.fd-text').innerText())
      const overflow = await sheets.evaluateAll(els => els.filter(el =>
        el.scrollHeight > el.clientWidth*297/210+3 || el.scrollWidth > el.clientWidth+1).map(el => el.dataset.step))
      assert.deepEqual(overflow,[])
      await click('+ Ajouter un mot')
      await pick('Banque du sous-thème',extra)
      await click('Appliquer')
      await step('lexique').nth(1).getByText(extra,{exact:true}).waitFor()
      await click('Retirer ' + extra)
      assert.equal(await step('lexique').count(),1)
      await click('Activités individuelles')
      if (unit === 'inscription') {
        await pick('Partie','Communication')
        await click('Dossier du sous-thème')
        await step('bilan').first().waitFor()
        assert.equal(await step('guide').getAttribute('data-unit'),unit)
      }
      console.log(lesson,title,'OK')
    }
    assert.deepEqual(errors,[])
    await context.close()
  }
} finally {
  await browser.close()
}
