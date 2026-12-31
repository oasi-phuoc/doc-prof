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

const familyLists = {
  'a1-l02': [
    ['un père','une mère','des parents','un fils','une fille','un enfant','un frère','une sœur','une famille',
      'un grand-père','une grand-mère','des grands-parents','un petit-fils','une petite-fille','des petits-enfants'],
    ['un bébé'],
  ],
  etatCivil: [
    ['une femme','un homme','un couple','célibataire','fiancé / fiancée','marié / mariée',
      'un mari','une épouse','un mariage','séparé / séparée','divorcé / divorcée','un divorce'],
    ['un copain / une copine','un ami / une amie','un petit ami / une petite amie'],
  ],
  parente: [
    ['un cousin','une cousine','un oncle','un neveu','une nièce','une tante','un beau-frère','une belle-sœur',
      'un beau-père','un gendre','une belle-fille','une belle-mère','une belle-famille','un parrain','une marraine'],
    [],
  ],
}

for (const [unit,[labels,optional]] of Object.entries(familyLists)) test('A1.2 · '+unit+' · cartes, options et arbre du lexique',()=>{
  const { vocabulary, wordBank } = get('fle/dossier/parcours')
  const { audioGroup, audioSelection } = get('fle/vocabulaire/groupe')
  const { libelleMot } = get('fle/vocabulaire/articles')
  const { describe, definition } = get('fle/entrainement/lexique')
  const topic = 'fle-a1-l02'
  const activity = fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
  const { lesson } = activity
  const block = {...defaultPage('fle-a1'),topic,exerciseType:activity.id}
  const menu = selectionFor('fle-a1',block)
  const pool = wordBank(lesson,unit)
  const words = vocabulary(lesson,unit)
  const label = w=>libelleMot(w.word)
  assert.deepEqual(pool.map(label),[...labels,...optional])
  assert.deepEqual(words.map(label),labels)
  assert.deepEqual(pool.filter(w=>w.optional).map(label),optional)
  for (const word of pool) assert.ok(definition(describe(word)),word.word)
  const playable = pool.filter(w=>w.audio)
  const group = audioGroup(audioSelection(unit,pool))
  assert.deepEqual(group.labels,playable.map(label))
  assert.ok(group.tracks.every(src=>existsSync(root+'/public'+src)))
  assert.equal(audioGroup(unit+'.ABCDEFGHIJKLMNO').labels.length,15)
  function sheets(view,selection) {
    const item = menu.items.find(i=>i.options?.view===view)
    const configs = selectedFlePages('fle-a1',block,[{id:item.id}],()=>({}))
    assert.equal(configs.length,1)
    if(selection)configs[0].fleDossier.words=selection
    return buildWorksheets(JSON.parse(JSON.stringify(configs)),37).map(page=>page.items[0].flePage.dossier)
  }
  const render = face=>renderToStaticMarkup(createElement(Dossier,{lesson,face,correction:false}))
  const faces = sheets('lexique')
  assert.equal(faces.length,unit==='etatCivil'?1:3)
  const html = render(faces[0])
  assert.deepEqual([...html.matchAll(/<figcaption><div><b>([^<]+)<\/b>/g)].map(m=>m[1]),labels)
  assert.ok(sheets('explanation').every(face=>!face.tree && !face.familyRoles))
  if(unit!=='etatCivil') {
    assert.doesNotMatch(html,/ft-example|Marc, le père de Mila|ft-voice|ft-diagram/)
    assert.deepEqual(faces.map(stepId),['lexique-0','lexique-tree','lexique-roles'])
    assert.ok(faces.every(f=>f.count===3))
    assert.equal(stepTitle(faces[2]),'Vocabulaire · Les liens de famille')
    const roles=render(faces[2])
    const speakers=unit==='parente' ? ['jean','claire','paul','emma'] : ['nina','leo','mila','jean']
    assert.deepEqual([...roles.matchAll(/data-speaker="([^"]+)"/g)].map(m=>m[1]),speakers)
    const cards=roles.match(/<section class="ft-voice"[\s\S]*?<\/section>/g)
    assert.equal(cards.length,speakers.length)
    cards.forEach((card,i)=>{
      assert.equal((card.match(/data-me="true"/g)??[]).length,1)
      assert.ok(card.includes('data-person="'+speakers[i]+'" data-me="true"'))
      assert.match(card,/<b>Moi<\/b>/)
    })
    const tree = render(faces[1])
    assert.match(tree,/mon grand-père/)
    assert.match(tree,/ma sœur/)
    assert.doesNotMatch(tree,/un bébé|ft-voice|Mila présente sa famille/)
    assert.equal((tree.match(/data-me="true"/g)??[]).length,1)
    assert.match(tree,/data-person="mila" data-me="true"[^>]*><img [^>]*mila-enfant\.webp[^>]*><figcaption><b>Mila<\/b><span>Moi<\/span>/)
    const figures=[...html.matchAll(/<figure>([\s\S]*?)<\/figure>/g)].map(m=>m[1])
    const people=label=>[...figures[labels.indexOf(label)].matchAll(/data-member="([^"]+)"/g)].map(m=>m[1])
    const {familyPicture,member}=get('fle/dossier/FamilyPictures')
    const views=new Set()
    for (const card of pool) {
      const image=familyPicture(unit,card)
      assert.ok(image,card.word)
      assert.equal(familyPicture(unit,{...card,image:'/mon-portrait.webp'}),undefined)
      const view=[image.people.join(','),image.cue].join('-')
      assert.ok(!views.has(view),'Deux réponses possibles pour '+view)
      views.add(view)
      for (const id of image.people) assert.ok(existsSync(root+'/public'+member(id)[1]),id)
    }
    if(unit==='parente') {
      assert.deepEqual(people('un neveu'),['leo'])
      assert.deepEqual(people('une nièce'),['mila'])
      assert.deepEqual(people('un gendre'),['paul'])
      assert.deepEqual(people('une belle-fille'),['emma'])
      assert.deepEqual(people('un parrain'),['paul','petite'])
      assert.deepEqual(people('une marraine'),['emma','petite'])
      assert.match(roles,/Claire.*Mère de Paul.*Emma est ma <b>belle-fille/)
      assert.match(roles,/Jean.*Père d’Emma.*Paul est mon <b>gendre/)
      assert.match(roles,/Paul.*ma <b>belle-famille.*Emma.*mon <b>neveu/)
    } else {
      for (const label of ['un fils','un frère','un petit-fils']) assert.deepEqual(people(label),['leo'])
      for (const label of ['une fille','une petite-fille']) assert.deepEqual(people(label),['mila'])
      assert.deepEqual(people('un enfant'),['enfant'])
      assert.deepEqual(people('des petits-enfants'),['leo','mila','ines'])
      assert.equal(member('enfant')[1],member('mila')[1])
      assert.doesNotMatch(html,/enfant-duo/)
      assert.match(roles,/Nina.*Léo est mon <b>fils.*Jean.*Léo est mon <b>petit-fils/)
      assert.match(roles,/Nina et Marc sont mes <b>parents.*mes <b>grands-parents/)
    }
  }
  const all = sheets('lexique',pool)
  assert.equal(all.length,faces.length)
  if(unit==='a1-l02') {
    assert.doesNotMatch(render(all[1]),/mila-bebe/)
    assert.match(render(all[2]),/mila-bebe\.webp.*un bébé/)
  }
  for(const name of optional)assert.ok(all.some(face=>render(face).includes(name)),name)
})

for(const [unit,lessons] of Object.entries(expected)) {
  const {vocabulary,wordBank}=get('fle/dossier/parcours')
  const {describe}=get('fle/entrainement/lexique')
  const {partnerWord}=get('fle/entrainement/famille')
  const {cloze,clozeTitles,phrases}=get('fle/entrainement/textes')
  const {a1Batches}=get('fle/entrainement/progression')
  const topic='fle-a1-l02'
  const activity=fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
  const block={...defaultPage('fle-a1'),topic,exerciseType:activity.id}
  const menu=selectionFor('fle-a1',block)
  const {items,initial}=fleExerciseChoices(menu)
  const generate=picks=>selectedFlePages('fle-a1',block,picks,()=>({}))
  const faces=pages=>buildWorksheets(JSON.parse(JSON.stringify(pages)),37).map(page=>page.items[0].flePage.dossier)
  const render=(face,correction=false)=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction}))
  const defaults=vocabulary(activity.lesson,unit)
  const all=wordBank(activity.lesson,unit)
  function checkProgression(text) {
    assert.doesNotMatch(text,/garçon|berceau|biberon|jumeaux|jumelles|alliances?|l’amour/iu)
    if(unit==='a1-l02')assert.doesNotMatch(text,/\b(?:ton|ta|tes|son|sa|ses)\b/iu)
    if(unit!=='parente')assert.doesNotMatch(text,/\b(?:notre|nos|votre|vos|leur|leurs)\b/iu)
  }

  test('A1.2 · '+unit+' · phrases, accords et textes à trous',()=>{
    for(const card of all.map(describe)) {
      const choices=phrases(card)
      assert.equal(new Set(choices).size,5,card.word)
      for(const phrase of choices) {
        assert.equal(phrase.split('~').length,2)
        checkProgression(phrase)
      }
      if(partnerWord.has(card.word)) {
        for(const id of [31,32])assert.equal(a1Batches([card],id).flat().length,0)
      }
    }
    for(const words of [defaults,all,defaults.slice(0,4),all.slice(-1)]) {
      const cards=words.map(describe)
      const titles=clozeTitles(unit,cards)
      assert.equal(new Set(titles).size,20)
      for(const [i,title] of titles.entries()) for(const n of [1,4,8]) {
        const story=cloze(unit,cards,47,i,n)
        const gaps=story.paragraphs.flat()
        assert.equal(story.title,title)
        assert.equal(gaps.length,Math.min(n,cards.length))
        assert.equal(new Set(story.bank).size,gaps.length)
        assert.equal(story.answers.length,gaps.length)
        for(const {index,image} of gaps) {
          const card=cards.find(c=>c.image===image && c.label===story.labels[index])
          assert.equal(card?.bare,story.answers[index],title)
          assert.ok(story.bank.includes(card.label))
        }
        checkProgression([story.opening,story.transition,...gaps.map(g=>g.before+story.answers[g.index]+g.after),story.ending].join(' '))
      }
    }
  })

  test('A1.2 · '+unit+' · arbre et corrigé suivent les cartes',()=>{
    const {treeQuestions}=get('fle/dossier/tree-reading')
    const trees=items.filter(t=>t.options?.treeReading)
    assert.equal(trees.length,unit==='etatCivil'?0:2)
    for(const tree of trees) {
      assert.ok(initial.has(tree.id))
      const mode=tree.options.treeReading
      assert.equal(treeQuestions(unit,all,mode).length,all.length)
      const pages=generate([tree])
      const [face]=faces(pages)
      const student=render(face)
      const answer=render(face,true)
      assert.equal((student.match(/class="ft-write"/g)||[]).length,5)
      assert.equal((answer.match(/class="fd-key"/g)||[]).length,5)
      assert.doesNotMatch(student,/class="fd-key"|<figcaption><b>[^<]+<\/b><span>/)
      assert.equal((student.match(/data-person=/g)||[]).length,unit==='parente'?11:7)
      pages[0].fleDossier.words=all.slice(-1)
      const [only]=faces(pages)
      if(unit==='a1-l02')assert.match(render(only),/mila-bebe\.webp/)
      const [last]=treeQuestions(unit,all.slice(-1),mode)
      assert.ok(render(only,true).includes('class="fd-key">'+last.answer+'</b>'))
      assert.equal((render(only,true).match(/class="fd-key"/g)||[]).length,1)
    }
  })

  test('A1.2 · '+unit+' · une banque et un corrigé par notion',()=>{
    const {familyGrammarBanks}=get('fle/grammaire/famille')
    const exercises=items.filter(i=>i.options?.grammarNotion)
    const formats=exercises.filter(i=>i.options.training)
    assert.equal(formats.length,16)
    assert.equal(exercises.length,lessons.length+16)
    for(const item of exercises)assert.equal(theoryFor(items,item).options.step.notion,item.options.grammarNotion)
    for(const [notion,title] of lessons) {
      const bank=familyGrammarBanks[notion]
      assert.equal(bank.cases.length,50)
      assert.equal(new Set(bank.cases.map(c=>c.full)).size,50)
      for(const c of bank.cases) {
        assert.equal(c.gap.replace('…',c.answer),c.full)
        assert.equal(new Set([c.answer,c.wrong,c.other]).size,3)
        assert.ok(c.cue&&c.source&&c.reason&&c.change)
        checkProgression(c.full)
      }
      const short=exercises.find(t=>!t.options.training&&t.options.grammarNotion===notion)
      const [face]=faces(generate([short]))
      const matches=html=>Array.from(html.matchAll(/data-case="([^"]+)"/g),m=>m[1])
      const questions=matches(render(face))
      assert.equal(questions.length,5)
      assert.deepEqual(matches(render(face,true)),questions)
      assert.ok(questions.every(id=>bank.cases.some(c=>c.id===id)))
      const pages=generate(formats)
      for(const page of pages)page.fleDossier.grammarNotion=notion
      const saved=selectionFor('fle-a1',pages[0])
      assert.equal(theoryFor(saved.items,saved.current).options.step.notion,notion)
      for(const f of faces(pages)) {
        assert.ok(stepTitle(f).startsWith(title))
        for(const key of [false,true])assert.doesNotMatch(render(f,key),/undefined|NaN|\[object Object\]/)
      }
    }
  })
}
