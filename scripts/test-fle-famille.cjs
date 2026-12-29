const { test } = require('node:test')
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = path => load(root+'/src/'+path)
const { fleTypes } = get('fle/catalog')
const { unitFor, stepTitle } = get('fle/dossier/parcours')
const { dossierPages, stepId } = get('fle/dossier/worksheet')
const { Dossier } = get('fle/dossier/Dossier')
const { defaultPage } = get('math/catalog')
const { buildWorksheets } = get('math/generate')
const { fleExerciseChoices, selectedFlePages, selectionFor, theoryFor } = get('components/generator/fle-selection')

const expected = {
  'a1-l02': [
    ['mon', 'Mon, ma et mes', 'mon amie'],
  ],
  etatCivil: [
    ['ton', 'Ton, ta et tes', 'Tes parents sont mariés ?'],
    ['son', 'Son, sa et ses', 'Léo appelle sa mère.'],
    ['situation', 'Dire sa situation avec « être »', 'Je suis en couple avec Ana.'],
    ['feminin', 'L’accord au féminin', 'Elle est divorcée.'],
    ['pluriel', 'L’accord au pluriel', 'Elles sont célibataires.'],
  ],
  parente: [
    ['notre', 'Notre et nos', 'Voici nos cousines.'],
    ['votre', 'Votre et vos', 'Comment va votre nièce ?'],
    ['leur', 'Leur et leurs', 'Ils voient leurs cousines.'],
    ['lien', 'Les liens de famille avec « de » ou « d’ »', 'Nina est la tante d’Ali.'],
    ['voyelle', 'Mon, ton et son devant une voyelle', 'ma meilleure amie'],
    ['presentation', 'C’est ou ce sont ?', 'Ce sont mes cousins.'],
  ],
}

for (const [unit,lessons] of Object.entries(expected)) test('A1.2 · '+unit+' · une fiche autonome par notion', () => {
  const topic = 'fle-a1-l02'
  const activity = fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
  const block = {...defaultPage('fle-a1'),topic,exerciseType:activity.id}
  const menu = selectionFor('fle-a1',block)
  const { items, initial } = fleExerciseChoices(menu)
  const theories = items.filter(item=>item.options?.part==='theorie')
  const generate = picks=>selectedFlePages('fle-a1',block,picks,()=>({}))
  const faces = pages=>buildWorksheets(JSON.parse(JSON.stringify(pages)),37).map(page=>page.items[0].flePage.dossier)
  const render = (face,correction=false)=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction}))
  const names = lessons.map(([name])=>name)

  assert.deepEqual(theories.map(item=>item.label),lessons.map(([,title])=>title))
  assert.equal(new Set(theories.map(item=>item.id)).size,lessons.length)
  assert.ok(theories.every(item=>initial.has(item.id)))
  assert.ok(!menu.items.some(item=>item.id.endsWith('-theory')))
  const exercise = items.find(item=>item.id==='grammaire')
  const main = { 'a1-l02':'mon', etatCivil:'situation', parente:'voyelle' }[unit]
  assert.equal(theoryFor(items,exercise).options.step.notion,main)

  for (const [i,[name,title,phrase]] of lessons.entries()) {
    const selection = generate([theories[i]])
    assert.equal(selection.length,1)
    assert.equal(selectionFor('fle-a1',JSON.parse(JSON.stringify(selection[0]))).current.id,theories[i].id)
    const sheets = faces(selection)
    assert.equal(sheets.length,1)
    const [face] = sheets
    assert.deepEqual([face.unit,face.notion,face.index,face.count],[unit,name,0,1])
    assert.equal(stepTitle(face),title)
    const html = render(face)
    assert.equal(render(face,true),html)
    assert.ok(html.includes('<h2>'+title+'</h2>'))
    assert.equal(html.match(/<h2>/g).length,1)
    assert.ok(html.replace(/<[^>]+>/g,'').includes(phrase),name)
    assert.match(html,/Je retiens/)
    assert.doesNotMatch(html,/undefined|NaN|\[object Object\]/)
    const src = html.match(/<img src="([^"]+)" alt="[^"]+"/)?.[1]
    assert.ok(src && existsSync(root+'/public'+src),src)
  }

  const selected = faces(generate([...theories].reverse()))
  assert.deepEqual(selected.map(face=>face.notion),[...names].reverse())
  const full = dossierPages(block,activity.lesson,unit).filter(p=>p.fleDossier.part==='theorie')
  assert.deepEqual(faces(full).map(face=>face.notion),names)
  assert.equal(new Set(full.map(page=>stepId(page.fleDossier.step))).size,lessons.length)
  const legacy = {...block,fleDossier:{part:'theorie',step:{part:'theorie',index:0,count:1}}}
  assert.equal(selectionFor('fle-a1',legacy).current.id,'theorie')
  assert.equal(render(faces([legacy])[0]),render(selected.find(face=>face.notion===main)))
})
