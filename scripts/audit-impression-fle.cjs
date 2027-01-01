/** Contrôle A4 hors ligne. Exemples dans docs/grammaire/impression-fle.md. */
const fs = require('node:fs')
const { execFileSync } = require('node:child_process')
const path = require('node:path')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load, styles } = require('./gattegno-loader.cjs')
const source = name => load(path.join(root, 'src', name))
const { WorksheetSheet } = source('components/generator/WorksheetSheet')
const { DEFAULT_INSTITUTIONAL } = source('components/math/PrintDocumentChrome')
const { selectionFor, selectedFlePages, comprehensionPicks } = source('components/generator/fle-selection')
const { isFleGuide } = source('fle/folio')
const { fitFleSheet } = source('fle/pagination')
const { fitFleContent } = source('fle/fit-content')
const { currentGrammarImageSupport } = source('grammaire/curriculum/image-support')
const { defaultPage } = source('math/catalog')
const { buildWorksheets } = source('math/generate')
const { courses } = source('grammaire/theory/fle/course')
const { fleTypes } = source('fle/catalog')
const { fleResources } = source('fle/generate')
const { lessonBank, exerciseOf } = source('fle/enchante/bank')
const { lessonActivities, fleTypeDefaults } = source('fle/curriculum')
const { SOCIETE_EXERCISE_TYPES } = source('societe/catalog')
const { unitFor, unitTitles } = source('fle/dossier/parcours')
const { dossierPages } = source('fle/dossier/worksheet')
const { supports } = source('fle/co/banque')
const { formats, readingBank } = source('fle/lectures/bank')
const { programme } = source('fle/b1/programme')
const { lessonSupplements, supplementDefaults } = source('fle/grammar')
const { situationBanks } = source('fle/grammaire/banks')

const full = process.argv.includes('--complet')
const pdf = process.argv.includes('--pdf')
const contextes = process.argv.includes('--contextes')
const grammarOnly = contextes || process.argv.includes('--situations')
const seed = Number(process.env.FLE_SEED ?? 27)
// Les témoins sont choisis dans les menus réels, en conservant les deux
// faces et les coupures qu'impose la fiche. Leur export est facultatif.
const temoin = process.argv.includes('--temoins')
const parcoursA2 = process.argv.includes('--parcours-a2')
const parcours = process.argv.includes('--parcours')
const { ateliers } = source('fle/grammaire/a1/parcours')
const { rencontres } = source('fle/grammaire/a1/rencontres/modeles')
const couverture=unit=>ateliers(unit) || rencontres[unit] || unit==='a1-l02'
const { grammarRange } = source('fle/grammaire/questions')
if (parcours || parcoursA2) assert.ok(grammarOnly && !temoin,'Utiliser --parcours avec --situations, sans --temoins.')
if (contextes) assert.ok(!parcours && !parcoursA2 && !temoin, 'Utiliser --contextes séparément des parcours et des témoins.')
const destination = process.env.FLE_DOSSIER_PDF
const monochrome = process.argv.includes('--monochrome')
if (temoin) assert.ok(grammarOnly && pdf, 'Utiliser --temoins avec --situations et --pdf.')
if (monochrome || destination) assert.ok(pdf, 'Ajouter --pdf pour imprimer les épreuves.')
const epreuves = new Map([
  ['a1-l01',[['salutations','fle-a1-l01-salutations-completer'],['identite','grammaire-4'],
    ['nationalites','origine-pays'],['nationalites','origine-portrait'],['metiers','accord-image']]],
  ['a1-l02',[['a1-l02','possessif-classer'],['etatCivil','famille-calendrier'],['parente','famille-observer']]],
  ['a1-l10',[['couleurs','grammaire-461'],['tenue','grammaire-491']]],
  ['a1-l11',[['boissons','grammaire-511']]],
  ['a1-l12',[['recette','grammaire-561']]],
  ['a1-l13',[['soignants','grammaire-652']]],
  ['a1-l17',[['formalites','grammaire-813']]],
  ['a1-l19',[['a1-l19','grammaire-872']]],
  ['a1-l22',[['heureInvitation','grammaire-161']]],
  ['a1-l24',[['meteo','grammaire-861']]],
  ['a2-l07',[['a2-l07','grammaire-11']]],
  ['a2-l18',[['a2-l18','grammaire-4']]],
  ['a2-l20',[['a2-l20','grammaire-13']]],
  ['b1-l04',[['','fle-b1-l04-point-1']]],
])
const institutional = { ...DEFAULT_INSTITUTIONAL, course: 'Français' }

// Les fiches G001 à G191 s’ouvrent soit dans le menu, soit par leur clé
// enregistrée. Un renvoi dans la bibliothèque B1 n’ajoute pas un objectif.
const objectifs = contextes ? source('fle/grammaire/contextes/objectifs.json') : []
const controles = new Map()
function* grammarExercises(lesson) {
  const topic = 'fle-' + lesson.id
  const domain = 'fle-' + lesson.level.toLowerCase()
  const types = fleTypes.filter(t => t.topic === topic)
  const base = { ...defaultPage(domain), topic, contentSeed:seed }
  if (contextes) {
    const {contextsFor,contextItems,contextPractice}=source('fle/grammaire/contextes')
    for (const [unit] of unitTitles(topic)??[['']]) {
      const page={...base,exerciseType:types.find(t=>unitFor(t)===unit).id}
      const menu=selectionFor(domain,page)
      for(const {id} of contextsFor(unit || topic)) {
        const option=menu.items.find(i=>i.options?.context===id)
        const quantity=contextPractice(id).pool.questions.length
        const config=option ? selectedFlePages(domain,page,[{id:option.id,quantity}],()=>({}))[0] :
          {...page,fleDossier:{part:'grammaire',context:id,practiceQuantity:quantity}}
        const current=selectionFor(domain,config).current
        assert.equal(current.options.context,id,'Réouverture '+id)
        const cas=contextItems(config.fleDossier).map(c=>c.id)
        assert.equal(cas.length,quantity,id)
        assert.ok(!controles.has(id),'Double passage '+id)
        controles.set(id,{cas,archive:!option})
        yield [id,[config]]
      }
    }
    return
  }
  // Dans le menu réel, imprimer chaque théorie et chaque atelier séparément.
  // Sans PDF, pousser les quantités jusqu’à la capacité de la banque.
  if (parcours || parcoursA2) {
    for (const [unit] of unitTitles(topic)) {
      if (!parcoursA2 && !couverture(unit)) continue
      const page={...base,exerciseType:types.find(t=>unitFor(t)===unit).id}
      const menu=selectionFor(domain,page)
      const picks=parcoursA2 ? menu.items.filter(i=>i.options?.training?.ids?.[0]>=2000) :
        [...menu.items,...menu.complements].filter(i=>i.category==='Grammaire')
      for(const {id,options} of picks){
        const code=options?.training?.ids?.[0]
        if(!code && !options?.possessive && !pdf)continue
        const max=code ? grammarRange(unit,code).max : 1
        const essais=pdf ? [[parcoursA2 && full ? max : undefined,undefined]] : !code ? [[undefined,50]] : [[1,0],[undefined,50],[max,50],[max,25]]
        for(const [quantity,questionPaddingPx] of essais) {
          const configs=selectedFlePages(domain,page,[{id,quantity}],()=>({}))
          assert.ok(configs.length,unit+'/'+id)
          for(const {fleDossier} of configs) {
            if(fleDossier)fleDossier.draw=seed
            if(quantity)assert.equal(fleDossier.training.quantity,quantity)
          }
          const support=[unit,id,quantity ?? 'initial',questionPaddingPx].join('/')
          yield [support,configs.map(config=>({...config,questionPaddingPx}))]
        }
      }
    }
    return
  }
  if (temoin) {
    for(const [unit,id] of epreuves.get(lesson.id)) {
      const type=unit ? types.find(t=>unitFor(t)===unit) : types.find(t=>t.id===id)
      assert.ok(type,lesson.id+' · '+unit+' · '+id)
      const page={...base,exerciseType:type.id}
      if (lesson.level==='A1') {
        const active=selectionFor(domain,page).items.some(i=>i.id===id && i.category==='Grammaire' && i.section!=='Fiche enregistrée')
        assert.ok(active,lesson.id+' · '+unit+' · témoin absent du menu · '+id)
      }
      const configs=selectedFlePages(domain,page,[{id}],()=>({}))
      assert.ok(configs.length && configs.every(c=>c.fleDossier?.part==='grammaire'),id)
      for(const c of configs) c.fleDossier.draw=seed
      yield [[unit,id].filter(Boolean).join('/'),configs]
    }
    return
  }
  if (lesson.level === 'B1') {
    for (const t of types.filter(t => t.part === 'point')) {
      const configs = selectedFlePages(domain, {...base, exerciseType:t.id}, [{id:t.id}], () => ({}))
      const unit = topic.slice(4)+'-'+(t.index+1)
      assert.equal(configs[0].fleDossier.grammarRevision,situationBanks.get(unit).revision)
      configs[0].fleDossier.draw=seed
      yield [t.id, configs]
    }
    for (const entry of lessonSupplements(topic)) {
      if (!entry.bank) continue
      for (const grammarPresentation of entry.bank.presentations) {
        yield [entry.type.id + '/' + grammarPresentation, [{
          ...base, ...supplementDefaults(entry), exerciseType:entry.type.id, grammarPresentation,
        }]]
      }
    }
    return
  }
  for (const t of types.filter(t => ['text','write'].includes(t.page) && situationBanks.has(unitFor(t)))) {
    yield [t.id, [{...base, exerciseType:t.id}]]
  }
  // Inclure les banques de leçon, dont les activités illustrées du catalogue.
  if (lesson.level === 'A1' || lesson.level === 'A2') {
    for (const type of types.filter(t => t.kind === 'drill')) {
      for (const choice of fleResources(type)) {
        if (choice.kind !== 'grammar' || choice.bank.level !== lesson.level) continue
        yield [choice.key, [{...base,exerciseType:type.id,fleResourceKey:choice.key,count:4,columns:1}]]
      }
    }
  }
  for (const [unit] of unitTitles(topic)) {
    if (!situationBanks.has(unit) && unit !== 'salutations') continue
    const page = {...base, exerciseType:types.find(t => unitFor(t) === unit).id}
    const picks = selectionFor(domain,page).items.filter(i => i.options?.part === 'grammaire')
    if (unit === 'salutations') {
      // Les salutations ont leurs propres banques. Contrôler les accès
      // directs, les deux contextes et les grilles de quatre et six choix.
      for (const {id,options} of picks) {
        for (const quantity of options.greeting === 'completer' ? [2,3] : [undefined]) {
          const [config] = selectedFlePages(domain,page,[{id,quantity}],() => ({}))
          yield [unit + '/' + id + (quantity ? '/' + quantity : ''),
            [{...config, fleDossier:{...config.fleDossier, draw:seed}}]]
        }
      }
      continue
    }
    const selected = selectedFlePages(domain,page,picks.map(({id}) => ({id})), () => ({}))
    const sessions = dossierPages(page, lesson, unit, {training:{subject:'grammaire'}})
    for (const config of [...selected, ...sessions]) {
      const d = config.fleDossier
      if (d.part !== 'grammaire') continue
      if (!d.context && !d.origin && !d.etre && !d.step?.verb && !d.familyMode && !d.possessive && !d.accordA1) assert.equal(d.grammarRevision,situationBanks.get(unit).revision)
      const ids = d.context ?? d.origin ?? d.etre ?? d.familyMode ?? d.possessive ?? d.accordA1 ?? d.step?.session?.tasks.map(t => t.id).join('-') ?? 'fiche'
      yield [unit + '/' + ids, [{...config, fleDossier:{...d, draw:seed}}]]
    }
  }
}

// Un exercice seul réserve l’en-tête. Dans un dossier, seule la première page le porte.
function* exercises(lesson) {
  const domain = 'fle-' + lesson.level.toLowerCase()
  const topic = 'fle-' + lesson.id
  const base = { ...defaultPage(domain), topic }
  const config = type => ({ ...base, exerciseType: type.id, count: type.preferredCount ?? 1,
    columns: type.preferredColumns ?? 1, ...fleTypeDefaults(domain, type.id) })
  const types = fleTypes.filter(t => t.topic === topic)
  for (const t of types) {
    const page = config(t)
    yield [t.id, [page]]
    if (!full) continue
    for (const { key } of fleResources(t)) yield [t.id + '/' + key, [{ ...page, fleResourceKey: key }]]
    const exercise = exerciseOf(t)
    if (exercise) {
      const bank = lessonBank(topic, t.accord, t.sheet?.id)
      for (const { id } of bank.supports(exercise)) yield [t.id + '/' + id, [{ ...page, fleSelection: { id } }]]
    }
  }
  for (const { type } of lessonActivities(topic)) yield [type.id, [config(type)]]
  if (lesson.level === 'A2' && lesson.n === 24) {
    for (const t of SOCIETE_EXERCISE_TYPES) yield [t.id, [{ ...config(t), topic: t.topic }]]
  }
  for (const [unit] of unitTitles(topic)) {
    const page = config(types.find(t => unitFor(t) === unit))
    const menu = selectionFor(domain, page)
    assert.equal(menu.unit, unit)
    yield [unit + '/dossier', dossierPages(page, lesson, unit)]
    for (const item of menu.items) {
      if (types.some(t => t.id === item.id)) continue
      const picks = full && item.skill ? comprehensionPicks(menu, page, item.skill) : [{ id: item.id }]
      for (const pick of picks) {
        if (pick.key) continue // Ressources déjà vérifiées par fleResources.
        for (const advanced of full && ['CE','PE'].includes(item.skill) ? [false,true] : [false]) {
          const modes = full && item.skill === 'CE' && readingBank(unit) ? [undefined, ...formats] : [undefined]
          for (const format of modes) {
            yield [[unit, item.id, pick.scenario, advanced, format].join('/'),
              selectedFlePages(domain, page, [{ ...pick, advanced, format }], () => ({}))]
          }
        }
      }
    }
    if (!full) continue
    for (const subject of ['grammaire','vocabulaire']) {
      yield [unit + '/' + subject, dossierPages(page, lesson, unit, { training: { subject } })]
    }
    const parts = (options, wanted) => dossierPages(page, lesson, unit, options)
      .filter(p => wanted.includes(p.fleDossier.step.part))
    yield [unit + '/renforce', parts({ advanced: true }, ['CE','PE'])]
    for (let track = 1; track < supports[unit].length; track++) {
      yield [unit + '/ecoute/' + track, parts({ track }, ['CO'])]
    }
  }
}

function* sheets(lesson) {
  for (const [name, configs] of grammarOnly ? grammarExercises(lesson) : exercises(lesson)) {
    const pages = buildWorksheets(configs, seed)
    assert.ok(pages.length, 'Fiche vide ' + name)
    const total = pages.filter(p => !isFleGuide(p)).length
    let number = 0
    for (const page of pages) {
      const guide = isFleGuide(page)
      const pageNumber = guide ? 0 : ++number
      const faces=(candidate,offset=0)=> (guide ? ['student'] : ['student','answers']).map(mode=>{
        const props = { page:candidate, mode, institutional, evalMode: false, total, pageNumber:pageNumber+offset,
          sheetIndex:pageNumber+offset, documentTotalPoints: 0 }
        const html = renderToStaticMarkup(React.createElement(WorksheetSheet, props))
          .replace(/<link [^>]*>/g, '').replace(/src="([^"]+)"/g, (attr, src) =>
            src.startsWith(root + path.sep) ? 'src="/' + path.relative(root,src).split(path.sep).join('/') + '"' : attr)
        const media = candidate.items.flatMap(item => item.grammar?.unit?.imageSupports ?? [])
          .map(currentGrammarImageSupport).map(({ id, src }) => [id, src])
        return { id: [lesson.id, name, pageNumber, offset, mode].join('/'), html, media, padding:candidate.questionPaddingPx }
      })
      if(contextes) {
        const pair=faces(page)
        assert.equal(pages.length,1,name+' · répartition avant mesure')
        assert.deepEqual(casSurFeuille(pair),controles.get(name).cas,name+' · tirage initial')
        assert.doesNotMatch(pair[0].html,/class="fc-note"/,name+' · critères visibles sur la fiche élève')
        assert.equal((pair[1].html.match(/class="fc-note"/g)??[]).length,controles.get(name).cas.length,name+' · corrigé')
      }
      yield {page,faces}
    }
  }
}

function cssText() {
  const read = file => fs.readFileSync(file, 'utf8')
  const files = ['src/index.css', 'src/App.css'].map(f => path.join(root, f)).concat(styles())
  return files.map(file => read(file)
    .replace('@import "tailwindcss";', '@layer base {' + read(path.join(root, 'node_modules/tailwindcss/preflight.css')) + '}')
    .replace(/@import ['"](.+?)['"];/g, (_, name) => read(path.resolve(path.dirname(file), name)))
  ).join('\n')
}

// Fonction exécutée dans Chromium. Les masques circulaires des portraits de rôles
// coupent intentionnellement la photo, jamais les consignes ni le bord des cartes.
async function inspect(group) {
  const stage = document.querySelector('.print-only-sheets')
  stage.innerHTML = group.map(g => g.html).join('')
  const panels = Array.from(stage.children)
  if (panels.length !== group.length) throw Error('Nombre de pages incorrect')
  for (const [i, panel] of panels.entries()) {
    const media = new Map(group[i].media)
    for (const img of panel.querySelectorAll('img[loading="lazy"]')) img.loading = 'eager'
    for (const status of panel.querySelectorAll('.grammar-media-status')) {
      const figure = status.closest('[data-support-id]')
      const image = new Image()
      image.src = media.get(figure.dataset.supportId)
      if (figure.querySelector('.grammar-support-step')) {
        const button = document.createElement('button')
        button.className = 'ci-image-zoom'
        button.append(image)
        status.replaceWith(button)
      } else status.replaceWith(image)
    }
  }
  await Promise.all(Array.from(document.images, image => image.decode().catch(() => {})))
  await document.fonts.ready
  // Les tâches en contexte se répartissent sur plusieurs pages comme dans
  // fleMeasure. Un zoom avant cette mesure masquerait le débordement.
  stage.querySelectorAll('.fle-sheet-content').forEach(box=>{
    if (!box.querySelector('.fc-sheet')) window.fitFleContent(box)
  })
  const failures = []
  for (const [index, sheet] of panels.entries()) {
    const bounds = sheet.getBoundingClientRect()
    const fail = reason => failures.push([group[index].id, reason])
    for (const article of sheet.querySelectorAll('article[data-step="grammaire"]:is(.fle-training,[data-unit]),article[data-b1-workshop]')) {
      const zoom=Number(getComputedStyle(article).zoom)
      for (const t of article.querySelectorAll('.fc-task > p:not(.fc-note),.fc-clock .fc-prompt,.fc-task h3,.ft-album td,.ft-line,.ft-model,.ft-pair p,.fle-instruction,.fd-verb-choices,.phrase-bubble,.b1-situation p,.b1-situation li')) {
        if (parseFloat(getComputedStyle(t).fontSize)*zoom < 18.62) {
          fail('Texte de grammaire inférieur à 14 pt')
          break
        }
      }
    }
    for (const article of sheet.querySelectorAll('article[data-greeting][data-step="grammaire"]')) {
      if (article.dataset.greeting === 'ordre') {
        const list = article.querySelector('.gs-order')
        const intro = article.querySelector('.fle-instruction')
        const space=group[index].padding ?? 22
        if (!list || !intro || parseFloat(getComputedStyle(intro).paddingBottom) !== space ||
            parseFloat(getComputedStyle(list).rowGap) !== space) fail('Espacement des phrases à ordonner')
        if (list && [...list.querySelectorAll('.phrase-bubble')].some(t => /^[,;:.!?…]+$/.test(t.textContent.trim())))
          fail('Ponctuation séparée de son mot')
      }
      for (const text of article.querySelectorAll('.gs-choices span,.fle-dialogue-line,.fle-instruction,.fd-verb-choices,.phrase-bubble')) {
        if (parseFloat(getComputedStyle(text).fontSize) * Number(getComputedStyle(article).zoom) < 18.62) {
          fail('Texte inférieur à 14 pt')
          break
        }
      }
    }
    for (const block of sheet.querySelectorAll('[data-greeting="completer"]')) {
      const grid = block.querySelector('.gs-choices')
      const panels = [...block.querySelectorAll('.gs-fill')]
      if (!grid || !panels.length || grid.children.length !== panels.length * 2) {
        fail('Deux propositions par dialogue sur la même page')
        continue
      }
      const rows = new Map()
      for (const item of grid.children) rows.set(item.offsetTop, (rows.get(item.offsetTop) ?? 0) + 1)
      if (panels.length <= 3 && [...rows.values()].join() !== ['','2','2,2','3,3'][panels.length]) fail('Grille de propositions déséquilibrée')
      let last = grid
      for (const panel of panels) {
        const gap = panel.getBoundingClientRect().top - last.getBoundingClientRect().bottom
        if (Math.abs(gap - 25) > .75) fail('Espacement du dialogue ' + gap.toFixed(1) + ' px au lieu de 25 px')
        if (!parseFloat(getComputedStyle(panel).borderTopWidth)) fail('Cadre du dialogue absent')
        last = panel
      }
    }
    for (const box of sheet.querySelectorAll('.gs-subjects .fd-verb-choices')) {
      const {x,y,width,height} = box.getBoundingClientRect()
      const first = box.firstElementChild.getBoundingClientRect(), last = box.lastElementChild.getBoundingClientRect()
      if (Math.abs(first.left + last.right - 2*x - width) > 2 || Math.abs(first.top + last.bottom - 2*y - height) > 2)
        fail('Pronoms sujets décentrés')
    }
    const body = sheet.querySelector(':scope > .sheet-body, :scope > .fle-sheet-content, :scope > article')
    if (!body || !body.textContent.trim()) { fail('Page vide'); continue }
    if (Math.abs(bounds.height - 297 * 96 / 25.4) > 1 || Math.abs(bounds.width - 210 * 96 / 25.4) > 1) fail('Format A4')
    const missing = Array.from(sheet.querySelectorAll('img')).find(img => !img.naturalWidth)
    if (missing) fail('Image manquante · ' + missing.getAttribute('src'))
    if (body.matches('.rc-page')) {
      const [a, b] = ['A', 'B'].map(letter => body.querySelector('.rc-grid > [data-letter="' + letter + '"]').getBoundingClientRect())
      if ((a.x < b.x) !== (body.dataset.side === 'recto') || Math.abs(a.width - b.width) > 1) fail('Alignement recto verso')
    }
    const maxY = Math.min(body.getBoundingClientRect().bottom, bounds.bottom)
    if (body.scrollHeight > body.clientHeight + 2 || sheet.scrollHeight > sheet.clientHeight + 2) fail('Hauteur utile')
    for (const el of body.querySelectorAll('*')) {
      if (!(el instanceof HTMLElement) || !el.offsetWidth || el.closest('.rc-portrait')) continue
      const box = el.getBoundingClientRect()
      if (box.left < bounds.left - 2 || box.right > bounds.right + 2 || box.bottom > maxY + 2 ||
        (el.clientWidth && el.scrollWidth > el.clientWidth + 2)) {
        fail('Débordement ' + el.tagName + '.' + el.className)
        break
      }
    }
  }
  return failures
}

// Une coupure réussie doit conserver les activités de la fiche, dans le
// même ordre et sur les mêmes pages du corrigé. Les ateliers spécialisés
// identifient les questions dans le HTML avec l’identifiant stable du cas.
function casSurFeuille(faces) {
  const cas = faces.map(({html})=>Array.from(html.matchAll(/\bdata-case="([^"]+)"/g), m=>m[1]))
  if (faces.length===2) assert.deepEqual(cas[1],cas[0],faces[0].id+' · questions et corrigé désynchronisés')
  return cas[0]
}

async function main() {
  const lessons = grammarOnly ? [...courses.filter(c => unitTitles('fle-' + c.id)?.some(([unit]) => situationBanks.has(unit))),
    ...Object.entries(programme).map(([topic,l],i)=>({id:topic.slice(4),level:'B1',n:i+1,title:l.title}))] : courses
  const selected = lessons.filter(c => (!parcoursA2 || c.level==='A2') && (!parcours || c.level==='A1' && unitTitles('fle-'+c.id)?.some(([u])=>couverture(u))) &&
    (!temoin || epreuves.has(c.id)) && (!process.env.FLE_LEVEL || c.level === process.env.FLE_LEVEL) &&
    (!process.env.FLE_LESSON || c.id === process.env.FLE_LESSON))
  assert.ok(selected.length, 'Identifiant de leçon inconnu')
  if (temoin && !process.env.FLE_LEVEL && !process.env.FLE_LESSON) {
    assert.equal(selected.length, epreuves.size, 'Une leçon témoin a disparu')
  }
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  let count = 0, failures = 0
  try {
    const page = await browser.newPage()
    const style = cssText()
    await page.emulateMedia({ media: 'print' })
    await page.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.origin !== 'http://fle.test') return route.abort()
      if (url.pathname === '/') return route.fulfill({ contentType: 'text/html',
        body: '<!doctype html><html lang="fr"><meta charset="utf-8"><style>' + style +
          '</style><body><main id="root"><div class="sheet-stage print-only-sheets"></div></main></body></html>' })
      const file = decodeURIComponent(url.pathname)
      if (!/^\/(fonts|lib\/images|src\/assets|assets\/logistique\/pq)\//.test(file) || file.includes('..')) return route.abort()
      const target = path.join(root, file.startsWith('/src/') ? '' : 'public', file)
      return fs.existsSync(target) ? route.fulfill({ path: target }) : route.abort()
    })
    await page.goto('http://fle.test/')
    if (destination) fs.mkdirSync(destination,{recursive:true})
    await page.addScriptTag({ content: 'window.fitFleContent = ' + fitFleContent.toString() })
    async function check(group, knownErrors) {
      const errors = knownErrors ?? await page.evaluate(inspect, group)
      for (const [id, reason] of errors) console.error(id, reason)
      failures += errors.length
      if (pdf) {
        const original = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: false })
        // Un filtre CSS sur chaque page aplatirait son texte en image.
        const bytes = monochrome ? execFileSync('gs', [
          '-dSAFER', '-dNOPAUSE', '-dBATCH', '-dQUIET', '-sDEVICE=pdfwrite',
          '-dAutoRotatePages=/None', '-sColorConversionStrategy=Gray', '-dProcessColorModel=/DeviceGray',
          '-sOutputFile=-', '-',
        ], { input: original, maxBuffer: 256 * 1024 * 1024 }) : original
        const n = bytes.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
        assert.equal(n, group.length, 'Pages PDF inattendues à partir de ' + group[0].id)
        if (destination) {
          const nom = [group[0].id.split('/')[0], seed, monochrome ? 'gris' : 'couleur', count + 1].join('-')
          const chemin = path.join(destination, nom)
          fs.writeFileSync(chemin + '.pdf', bytes, { flag: 'wx' })
          fs.writeFileSync(chemin + '.txt', group.map((p, i) => [i+1, p.id].join(' · ')).join('\n')+'\n', { flag: 'wx' })
        }
      }
      count += group.length
    }
    // La génération hors ligne ne monte pas la prévisualisation React. Rejouer
    // la même pagination pour les groupes trop grands avec les mesures des
    // deux faces. Chaque page finale repasse les contrôles géométriques et PDF.
    async function paginate(group) {
      const initial=group.flatMap(({page,faces})=>faces(page))
      const errors=await page.evaluate(inspect,initial)
      const grammar = group.some(({page})=>page.items[0]?.flePage?.dossier?.part==='grammaire')
      if (!errors.length || (!grammarOnly && !grammar)) return check(initial,errors)
      const failed=new Set(errors.map(([id])=>id))
      const final=[]
      for(const {page:sheet,faces} of group) {
        const pair=faces(sheet)
        if (!pair.some(p=>failed.has(p.id))) { final.push(...pair); continue }
        // Le moteur de pagination est synchrone. Mémoriser chaque mesure
        // demandée et relancer sa recherche jusqu’à la dernière coupure.
        const cache=new Map()
        const measure=Symbol('measure')
        let pages
        while (!pages) {
          let request
          try {
            pages=fitFleSheet(sheet,(candidate,offset)=>{
              if(candidate===sheet)return false
              const pair=faces(candidate,offset)
              const key=pair.map(p=>p.html).join('')
              if (cache.has(key))return cache.get(key)
              request={key,pair}
              throw measure
            })
          } catch(error) {
            if(error!==measure)throw error
            const issues=await page.evaluate(inspect,request.pair)
            cache.set(request.key,!issues.length)
          }
        }
        if (pages.length>1) splits+=pages.length-1
        const tranches=pages.map((p,i)=>faces(p,i))
        if (grammarOnly || sheet.items[0]?.flePage?.dossier?.part==='grammaire') {
          const avant=casSurFeuille(pair)
          const apres=tranches.flatMap(casSurFeuille)
          assert.deepEqual(apres,avant,pair[0].id+' · cas perdu, répété ou déplacé pendant la pagination')
          if (tranches.length>1) casRepartis+=avant.length
        }
        final.push(...tranches.flat())
      }
      await check(final)
    }
    let splits=0, casRepartis=0
    for (const lesson of selected) {
      const group = []
      for (const sheet of sheets(lesson)) {
        group.push(sheet)
        if (group.length===40) await paginate(group.splice(0))
      }
      if (group.length) await paginate(group)
      console.log(lesson.level, lesson.n, lesson.title, '· cumul', count, 'pages,', failures, 'anomalies,', splits, 'coupures automatiques', casRepartis, 'cas identifiés répartis')
    }
    if(contextes) {
      if(!process.env.FLE_LEVEL && !process.env.FLE_LESSON)
        assert.deepEqual([...controles.keys()].sort(),objectifs.map(o=>o.id).sort())
      const results=Array.from(controles.values())
      assert.ok(results.length,'Aucun objectif contrôlé')
      console.log(controles.size,'objectifs dont',results.filter(r=>r.archive).length,'archives,',
        results.flatMap(r=>r.cas).length,'cas distincts et leurs corrigés')
    }
    if (failures) process.exitCode = 1
  } finally {
    await browser.close()
  }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
