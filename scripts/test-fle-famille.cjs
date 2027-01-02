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
    ['mon', 'Déterminants possessifs', 'mon amie'],
  ],
  etatCivil: [
    ['situation', 'L’accord des adjectifs au féminin et au pluriel', 'Elles sont en couple.'],
    ['temps', 'Les indicateurs temporels', 'Je vais me marier dans 3 mois.'],
  ],
  parente: [
    ['prepositions', 'Les prépositions et la famille', 'Lucas est en couple avec Emma.'],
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
  const exercise = items.find(item=>item.id===(unit==='a1-l02'?'possessif-relier':'grammaire'))
  const main = { 'a1-l02':'mon', etatCivil:'situation', parente:'prepositions' }[unit]
  assert.equal(theoryFor(items,exercise).options.step.notion,main)

  for (const [i,[name,title,phrase]] of lessons.entries()) {
    const selection = generate([theories[i]])
    assert.equal(selection.length,1)
    assert.equal(selectionFor('fle-a1',JSON.parse(JSON.stringify(selection[0]))).current.id,theories[i].id)
    const sheets = faces(selection)
    assert.equal(sheets.length,unit==='a1-l02'||name==='temps'?2:1)
    if(name==='temps'){
      const timeline=render(sheets[1])
      assert.equal((timeline.match(/<svg/g)||[]).length,5)
      assert.equal((timeline.match(/Maintenant/g)||[]).length,5)
      assert.match(timeline,/toujours marié/)
    }
    if(name==='prepositions'){
      const body=render(sheets[0]).split('<tbody>')[1].split('</tbody>')[0]
      assert.doesNotMatch(body,/<th|<tr><td><b>|être /)
      assert.equal((body.match(/<b>(à|de|avec)<\/b>/g)||[]).length,7)
    }
    if(unit==='a1-l02'){
      const html=render(sheets[1])
      for(const det of get('fle/grammaire/possessifs').forms.flatMap(f=>f.slice(1)))
        assert.ok(html.includes('<b>'+det+'</b>'),det)
      assert.ok(html.includes('h muet'))
      assert.doesNotMatch(render(sheets[0]),/Je change de personne|Nous présentons|Je garde le même nom/)
      assert.ok(html.indexOf('Je change de personne.')>html.indexOf('</table>'))
      assert.doesNotMatch(html,/Je garde le même nom/)
      for(const det of ['ma','ta','sa','notre','votre','leur'])assert.ok(html.includes('<b>'+det+'</b> sœur'))
      for(const phrase of ['Nous présentons notre père.', 'Vous présentez votre mère.', 'Ils présentent leurs parents.'])
        assert.ok(html.replace(/<[^>]+>/g,'').includes(phrase))
    }
    const [face] = sheets
    assert.deepEqual([face.unit,face.notion,face.index,face.count],[unit,name,0,sheets.length])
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
  assert.deepEqual(selected.filter(f=>!f.index).map(face=>face.notion),[...names].reverse())
  const full = dossierPages(block,activity.lesson,unit).filter(p=>p.fleDossier.part==='theorie')
  assert.deepEqual(faces(full).filter(f=>!f.index).map(face=>face.notion),names)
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
    ['célibataire','fiancé / fiancée','marié / mariée',
      'un mari','une épouse','un mariage','en couple','veuf / veuve','seul / seule','séparé / séparée','divorcé / divorcée','un divorce',
      'un copain / une copine','un ami / une amie','un petit ami / une petite amie'],
    ['ensemble','se marier','se séparer','divorcer','la séparation'],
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
    const speakers=unit==='parente' ? ['jean','claire','emma','paul'] : ['nina','leo','mila','jean']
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
      assert.ok(existsSync(root+'/public'+image.src),image.src)
      const view=[image.src,image.cue].join('-')
      assert.ok(!views.has(view),'Deux réponses possibles pour '+view)
      views.add(view)
      for (const id of image.people) assert.ok(existsSync(root+'/public'+member(id)[1]),id)
    }
    const groups=unit==='parente'
      ? ['une belle-famille','un parrain','une marraine']
      : ['des parents','une famille','des grands-parents','des petits-enfants']
    const sources=groups.map(label=>{
      const figure=figures[labels.indexOf(label)]
      assert.equal((figure.match(/<img /g)??[]).length,1,label)
      const src=figure.match(/src="([^"]+)"/)[1]
      assert.equal(src,words[labels.indexOf(label)].image)
      assert.match(src,/\/famille\/groupe-[a-z-]+\.png$/)
      return src
    })
    assert.equal(new Set(sources).size,groups.length)
    const picture=word=>familyPicture(unit,words.find(w=>w.word===word))
    if(unit==='parente') {
      assert.deepEqual(people('un neveu'),['leo'])
      assert.deepEqual(people('une nièce'),['mila'])
      assert.deepEqual(people('un gendre'),['paul'])
      assert.deepEqual(people('une belle-fille'),['emma'])
      assert.deepEqual(picture('le parrain').people,['paul','mila'])
      assert.deepEqual(picture('la marraine').people,['emma','mila'])
      const previous={word:'la marraine',image:'/lib/images/vocabulaire/famille-personnes/femme.webp'}
      assert.deepEqual(familyPicture(unit,previous),picture('la marraine'))
      assert.equal(picture('le gendre').cue,'Pour Claire')
      assert.equal(picture('la belle-fille').cue,'Pour Jean')
      assert.match(tree,/mère d’Emma.*data-person="nina".*data-person="paul".*data-person="emma"/)
      assert.match(cards[0],/Jean.*Père de Paul.*Paul est mon <b>fils.*Emma est ma <b>belle-fille/)
      assert.match(cards[1],/Claire.*Mère d’Emma.*Emma est ma <b>fille.*Paul est mon <b>gendre/)
      assert.match(cards[2],/Emma.*La famille de Paul est ma <b>belle-famille.*Nina est ma <b>belle-sœur/)
      assert.match(cards[3],/Paul.*Frère de Nina.*Marc est mon <b>beau-frère.*Léo est mon <b>neveu/)
    } else {
      for (const label of ['un fils','un frère','un petit-fils']) assert.deepEqual(people(label),['leo'])
      for (const label of ['une fille','une sœur']) assert.deepEqual(people(label),['ines'])
      assert.equal(picture('la fille').src,picture('la sœur').src)
      const previous={word:'la fille',image:'/lib/images/grammaire/fle/famille/mila.webp'}
      assert.deepEqual(familyPicture(unit,previous),picture('la fille'))
      assert.equal(picture('la fille').cue,'Pour Nina')
      assert.equal(picture('la sœur').cue,'Pour Mila')
      assert.deepEqual(people('une petite-fille'),['mila'])
      assert.deepEqual(people('un enfant'),['enfant'])
      assert.deepEqual(picture('les petits-enfants').people,['leo','mila','ines'])
      assert.equal(member('enfant')[1],member('mila')[1])
      assert.doesNotMatch(html,/enfant-duo/)
      assert.match(roles,/Nina.*Léo est mon <b>fils.*Jean.*Léo est mon <b>petit-fils/)
      assert.match(roles,/Nina et Marc sont mes <b>parents.*mes <b>grands-parents/)
    }
  }
  const all = sheets('lexique',pool)
  assert.equal(all.length,unit==='etatCivil'?2:faces.length)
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

  if(unit!=='etatCivil')test('A1.2 · '+unit+' · toutes les paires dans les deux sens sur la même fiche',()=>{
    const pairs=unit==='a1-l02' ? [
      ['le père','la mère'],['le fils','la fille'],['le frère','la sœur'],
      ['le grand-père','la grand-mère'],['le petit-fils','la petite-fille'],
    ] : [
      ['le cousin','la cousine'],['le neveu','la nièce'],['l’oncle','la tante'],
      ['le beau-frère','la belle-sœur'],['le beau-père','la belle-mère'],
      ['le gendre','la belle-fille'],['le parrain','la marraine'],
    ]
    const picks=[{id:'vocabulaire-31'},{id:'vocabulaire-32'}]
    const pages=generate(picks)
    assert.equal(pages.length,1)
    const [page]=buildWorksheets(pages,54)
    assert.equal(page.items.length,2)
    for(const [i,item] of page.items.entries()){
      const face=item.flePage.dossier
      const pool=get('fle/comprehension/practice-pool').practicePool(activity.lesson,face)
      assert.equal(pool.defaults.length,pairs.length)
      const expected=pairs.map(p=>[p[i],p[1-i]])
      assert.deepEqual(new Set(pool.values.map(p=>p.join('/'))),new Set(expected.map(p=>p.join('/'))))
      const student=render(face),correction=render(face,true)
      for(const [prompt,answer] of expected){
        assert.ok(student.includes('>'+prompt+'<'),prompt)
        assert.ok(correction.includes('>'+answer+'<'),answer)
      }
      assert.doesNotMatch(student,/Il est |Elle est |fd-key/)
      const orders=new Set([11,12,13,14].map(draw=>a1Batches(defaults.map(describe),31+i,face.options.training,draw)[0].map(c=>c.word).join('/')))
      assert.ok(orders.size>1)
      assert.equal(a1Batches(defaults.map(describe),31+i,{...face.options.training,quantity:3},11)[0].length,3)
    }
  })

  test('A1.2 · '+unit+' · arbre et corrigé suivent les cartes',()=>{
    const {treeQuestions}=get('fle/dossier/tree-reading')
    if(unit==='parente') {
      const byWord=new Map(treeQuestions(unit,all,'names').reverse().map(row=>[row.word,row]))
      assert.equal(byWord.get('le beau-frère').answer,'Paul')
      assert.match(byWord.get('le beau-frère').prompt,/de Marc/)
      assert.equal(byWord.get('la belle-sœur').answer,'Nina')
      assert.match(byWord.get('la belle-sœur').prompt,/d’Emma/)
      assert.equal(byWord.get('le gendre').answer,'Marc')
      assert.equal(byWord.get('la belle-fille').answer,'Emma')
    }
    const trees=items.filter(t=>t.options?.treeReading)
    assert.equal(trees.length,unit==='etatCivil'?0:2)
    for(const tree of trees) {
      assert.ok(initial.has(tree.id))
      const mode=tree.options.treeReading
      {
        const {families:close,extendedFamilies}=get('fle/dossier/tree-families')
        const families=unit==='parente'?extendedFamilies:close
        const {practicePool}=get('fle/comprehension/practice-pool')
        assert.equal(families.length,10)
        const portraits=new Set()
        for(const [index,family] of families.entries()){
          const bank=treeQuestions(unit,defaults,mode,index)
          assert.ok(bank.length>=40)
          if(unit==='parente'){
            assert.equal(treeQuestions(unit,all,mode,index).length,mode==='names'?44:48)
            for(const card of all){
              const subset=treeQuestions(unit,[card],mode,index)
              assert.ok(subset.length && subset.every(q=>q.word===card.word))
            }
          }
          assert.equal(new Set(bank.map(q=>q.prompt)).size,bank.length)
          const pages=generate([{id:tree.id,quantity:bank.length}])
          pages[0].fleDossier.familyIndex=index
          const [face]=faces(pages)
          assert.equal(practicePool(activity.lesson,face).questions.length,bank.length)
          const html=render(face,true)
          assert.equal((html.match(/class="ft-write"/g)||[]).length,bank.length)
          assert.doesNotMatch(html,/entourée?|data-me=|<h3>|Cherchez le cercle/)
          for(const person of family)assert.ok(html.includes('<b>'+person+'</b>'))
          for(const [,src] of html.matchAll(/<img src="([^"]+)"/g)){
            assert.ok(existsSync(root+'/public'+src))
            portraits.add(src)
          }
          if(mode==='names' && unit==='parente'){
            const [grandpa,,mother,father,,,,uncle,aunt]=family
            const owner=(/^[aehiouy]/i.test(grandpa)?'d’':'de ')+grandpa
            assert.equal(bank.find(q=>q.prompt==='Qui est le gendre '+owner+' ?').answer,index%2?uncle:father)
            assert.equal(bank.find(q=>q.prompt==='Qui est la belle-fille '+owner+' ?').answer,index%2?mother:aunt)
          }
          if(mode==='names' && unit==='a1-l02'){
            const adult=family[index%2?3:2]
            const owner=(/^[aehiouy]/i.test(adult)?'d’':'de ')+adult
            assert.equal(bank.find(q=>q.prompt==='Qui est le père '+owner+' ?').answer,family[0])
            if(!index)assert.equal(bank.find(q=>q.prompt==='Qui sont les petites-filles de Jean ?').answer,'Mila et Inès')
          }
        }
        assert.equal(portraits.size,unit==='parente'?110:70)
      }
      const pages=generate([tree])
      const [face]=faces(pages)
      const student=render(face)
      const answer=render(face,true)
      assert.equal(face.vocabularyBatch.total,6)
      assert.equal(get('fle/comprehension/practice-pool').practicePool(activity.lesson,face).defaults.length,6)
      assert.equal((student.match(/class="ft-write"/g)||[]).length,6)
      assert.equal((answer.match(/class="fd-key"/g)||[]).length,6)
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
    if(unit==='a1-l02') {
      assert.deepEqual(formats.map(i=>i.id),['grammaire-6'])
      const {modes,possessivePractice,story,storyTitles,matchingSets}=get('fle/grammaire/possessifs')
      const order=get('fle/grammaire/famille').familyTrainingBank('mon',6)
      const {grammarTokens}=get('fle/entrainement/grammar-tokens')
      const allForms=get('fle/grammaire/possessifs').forms.flatMap(r=>r.slice(1))
      assert.deepEqual(new Set(order.cases.map(c=>c.answer)),new Set(allForms))
      assert.equal(new Set(order.cases.map(c=>c.full)).size,50)
      const [gattegno]=faces(generate([{id:'grammaire-6',quantity:50}]))
      assert.equal(gattegno.grammarBatch.total,50)
      assert.equal(get('fle/comprehension/practice-pool').practicePool(activity.lesson,gattegno).questions.length,50)
      for(const c of order.cases) {
        const words=grammarTokens(c.full,c.id)
        assert.equal(words[1].category,'verbe')
        assert.equal(words[2].category,'determinant')
      }
      const choices=exercises.filter(i=>i.options.possessive)
      assert.deepEqual(choices.map(i=>i.options.possessive),modes)
      assert.equal(exercises.length,15)
      assert.deepEqual(modes, ['relier','choix','indices','genre','classer','pluriel','singulier','personne',
        'remplacer','proprietaire','erreurs','tableau','repondre','demander'])
      assert.ok(![...items,...menu.complements].some(i=>i.options?.possessive&&!modes.includes(i.options.possessive)))
      const both=generate(choices.filter(i=>['pluriel','singulier'].includes(i.options.possessive)))
      assert.equal(both.length,1)
      const pages=buildWorksheets(JSON.parse(JSON.stringify(both)),37)
      assert.equal(pages.length,1)
      const [sheet]=get('fle/folio').numberFleActivities(pages)
      assert.deepEqual(sheet.fleNumbering.exercises,[1,2])
      assert.deepEqual(sheet.blocks.map(b=>b.sourceBlockIndex),[0,1])
      const directions=sheet.blocks.map(b=>b.items[0].flePage.dossier)
      assert.deepEqual(directions.map(f=>f.options.possessive),['pluriel','singulier'])
      for(const [i,face] of directions.entries()){
        assert.equal(face.grammarBatch.total,5)
        assert.equal((render(face).match(/class="va-row"/g)??[]).length,5)
        assert.match(render(face),new RegExp('data-format="'+(33+i)+'"'))
        assert.doesNotMatch(render(face),/<table/)
      }
      assert.equal(new Set(matchingSets.flat().map(r=>r.answer)).size,60)
      assert.equal(storyTitles.length,10)
      assert.equal(new Set(storyTitles.map((_,i)=>story(i).join(' '))).size,10)
      for(const item of choices){
        const mode=item.options.possessive
        const pages=generate([item])
        assert.equal(pages.length,1,mode)
        assert.equal(selectionFor('fle-a1',pages[0]).current.id,item.id)
        assert.equal(theoryFor(items,item).options.step.notion,'mon',mode)
        const [face]=faces(pages)
        const student=render(face),answer=render(face,true)
        assert.ok(student.includes('data-kind="'+mode+'"'),mode)
        assert.ok(!student.includes('fd-key') && answer.includes('fd-key'),mode)
        assert.ok(!/undefined|NaN|filss|\[object Object\]|\{\w+\}/.test(student+answer),mode)
        if(mode==='texte')continue
        const bank=possessivePractice(mode,face.options)
        const rows=bank.select()
        assert.equal(face.grammarBatch.total,bank.pool.defaults.length,mode)
        if(!['relier','classer','tableau'].includes(mode))assert.ok(rows.length>=50,mode)
        if(mode==='classer'){
          const words=require('../src/fle/dossier/banques.json')['a1-l02'].slice(0,15).map(c=>c.word.replace(/^(le |la |les |l’)/,''))
          assert.equal(bank.pool.defaults.length,15)
          assert.match(student,/fd-word-choices fp-words/)
          const practice={key:bank.pool.key,ids:[2,0],edits:{0:{values:['papa','Masculin singulier']}}}
          const changed=get('fle/dossier/worksheet').redrawDossier({...face.options,draw:0,practice},13,0)
          const refreshed=possessivePractice(mode,changed).select(changed.practice)
          assert.deepEqual(refreshed.slice(0,2),[{prompt:'parents',answer:'tes'},{prompt:'papa',answer:'ton'}])
          for(const [draw,forms] of [['mon','ma','mes'],['ton','ta','tes'],['son','sa','ses']].entries()){
            const lot=possessivePractice(mode,{draw}).select()
            assert.deepEqual(new Set(lot.map(r=>r.prompt)),new Set(words))
            assert.deepEqual(new Set(lot.map(r=>r.answer)),new Set(forms))
            assert.equal(lot.find(r=>r.prompt==='fils').answer,forms[0])
            assert.equal(lot.find(r=>r.prompt==='parents').answer,forms[2])
            assert.equal(lot.find(r=>r.prompt==='sœur').answer,forms[1])
          }
        }
        if(mode==='genre')assert.match(student,/M<.*>F<.*>S<.*>P</)
        if(mode==='remplacer'){
          assert.match(student,/fp-columns/)
          assert.match(student,/fp-article/)
          assert.doesNotMatch(student,/<u>|<table/)
        }
        if(mode==='indices')assert.match(student,/<strong class="fp-hint">/)
        if(mode==='personne'||mode==='remplacer')assert.match(student,/fp-example/)
        if(mode==='erreurs'){
          assert.doesNotMatch(student,/→|grid-template-columns/)
          const series=get('fle/grammaire/possessifs').forms.map(f=>f.slice(1))
          for(const row of rows){
            const words=row.prompt.split(' '),solution=row.answer.split(' ')
            assert.deepEqual(words.slice(0,-2),solution.slice(0,-2))
            assert.equal(words.at(-1),solution.at(-1))
            assert.notEqual(words.at(-2),solution.at(-2))
            assert.ok(series.some(s=>s.includes(words.at(-2))&&s.includes(solution.at(-2))))
          }
          const examples=possessivePractice(mode,{draw:0}).select().slice(0,2)
          assert.deepEqual(examples.map(e=>e.answer),['Je regarde son frère.','J’appelle notre fille.'])
        }
        if(mode==='proprietaire'){
          assert.equal(new Set(rows.map(r=>r.image)).size,12)
          assert.equal(new Set(rows.map(r=>r.prompt)).size,60)
        }
        if(mode==='repondre'||mode==='demander'){
          assert.match(answer,/Réponses possibles/)
          const questions=rows.map(r=>mode==='repondre'?r.prompt:r.answer)
          assert.equal(new Set(questions).size,70)
          assert.equal(new Set(questions.slice(0,6).map(q=>q.split(' ').at(-2))).size,6)
          assert.ok(questions.slice(0,6).some(q=>q.includes(' votre ')))
          assert.ok(questions.slice(0,6).some(q=>/ (ton|ta) /.test(q)))
          for(const q of questions)assert.match(q,/^(Comment s’appelle|Quel âge a|D’où vient|Quelle langue parle|Quelle est la nationalité de) (ton|ta|votre) /)
          const reverse=possessivePractice(mode==='repondre'?'demander':'repondre',face.options).select()
          assert.deepEqual(rows.map(r=>[r.prompt,r.answer]),reverse.map(r=>[r.answer,r.prompt]))
        }
        if(mode==='choix'){
          assert.match(student,/fd-verb-choices fp-choices/)
          for(const r of possessivePractice(mode,{cahierA1:true}).select()){
            assert.equal(new Set(r.choices).size,3)
            assert.ok(r.choices.includes(r.answer))
          }
          assert.deepEqual(rows[0].choices,['mon','ma','mes'])
          assert.equal(rows[0].prompt,'Sur la photo, on voit … mère.')
          assert.equal(rows[0].answer,'ma')
        }
        const last=rows.length-1
        assert.equal(bank.select({key:bank.pool.key,ids:[last]})[0],rows[last])
        for(const r of rows){
          assert.ok(r.prompt && r.answer && !/filss|undefined/.test(JSON.stringify(r)),mode)
          if(r.image)assert.ok(existsSync(root+'/public'+r.image),r.image)
          if(mode==='choix'){
            assert.equal(new Set(r.choices).size,3)
            assert.ok(r.choices.includes(r.answer))
          }
        }
      }
      return
    }
    if(unit==='parente'){
      const {pronounModes,pronouns}=get('fle/grammaire/pronoms-possessifs')
      const {pronounPractice}=get('fle/grammaire/exercices-pronoms')
      const {practicePool}=get('fle/comprehension/practice-pool')
      assert.ok(!items.some(i=>i.options?.pronoun||/pronoms possessifs/i.test(i.label)))
      const legacy={...block,fleDossier:{part:'theorie',step:{part:'theorie',index:0,count:1,notion:'possessifs'}}}
      assert.match(render(faces([legacy])[0]),/le mien/)
      const pronounItems=Object.keys(pronounModes).map(pronoun=>({id:'archive-pronoms',options:{part:'grammaire',pronoun,grammarNotion:'possessifs'}}))
      assert.deepEqual(pronounItems.map(i=>i.options.pronoun),Object.keys(pronounModes))
      assert.ok(items.findIndex(i=>i.id==='arbre-links')<items.findIndex(i=>i.id==='theorie'))
      assert.ok(!items.some(i=>/Notre et nos|Votre et vos|Leur et leurs|Choisir, transformer et écrire/.test(i.label)))
      for(const item of pronounItems){
        const mode=item.options.pronoun
        const configs=[{...block,fleDossier:item.options}]
        const [face]=faces(configs)
        assert.equal(selectionFor('fle-a1',configs[0]).current.id,item.id)
        const pool=practicePool(activity.lesson,face)
        const {select}=pronounPractice(mode,face.options.draw)
        assert.equal(pool.questions.length,select().length)
        assert.ok(pool.defaults.length>0)
        for(const values of pool.values)assert.equal(pool.check(values),undefined)
        if(mode==='images' || mode==='proprietaire'){
          assert.equal(new Set(pool.values.map(pool.preview)).size,pool.questions.length)
        }
        for (const key of [false,true])assert.doesNotMatch(render(face,key),/undefined|NaN|\[object Object\]/)
        if(mode==='choix'){
          assert.equal(pool.questions.length,50)
          const [sentence,,...choices]=pool.values[0]
          assert.ok(pool.check([sentence,'une autre réponse',...choices]))
          const edit={key:pool.key,ids:[0],edits:{0:{values:[sentence,choices[1],...choices]}}}
          assert.equal(select(edit)[0].answer,choices[1])
          assert.deepEqual(new Set(select().map(r=>r.answer)),new Set(pronouns.flat()))
          assert.equal(new Set(select().map(r=>r.prompt)).size,50)
          for(const r of select()){
            assert.equal(new Set(r.choices).size,3)
            assert.ok(r.choices.includes(r.answer))
          }
          assert.doesNotMatch(render(face),/pp-line|fd-circled/)
          assert.match(render(face,true),/fd-circled/)
        }
        for(const r of select())if(r.image)assert.ok(existsSync(root+'/public'+r.image),r.image)
      }
    }else{
      assert.equal(formats.length,0)
      assert.equal(exercises.filter(i=>!i.options.familyMode).length,0)
    }
    const {familyPractice,familyModes,relationModes}=get('fle/grammaire/relations')
    const {practicePool}=get('fle/comprehension/practice-pool')
    const modes=exercises.filter(i=>i.options.familyMode)
    assert.deepEqual(modes.map(i=>i.options.familyMode),relationModes.filter(key=>lessons.some(([name])=>familyModes[key][0]===name)))
    for(const item of modes){
      const mode=item.options.familyMode
      const [config]=generate([item])
      assert.equal(selectionFor('fle-a1',config).current.id,item.id)
      for(const draw of [0,11,791]){
        config.fleDossier.draw=draw
        const [face]=faces([config])
        const pool=practicePool(activity.lesson,face)
        const bank=familyPractice(mode,draw)
        const rows=bank.select()
        assert.equal(pool.questions.length,rows.length)
        assert.equal(face.grammarBatch.length,familyModes[mode][3])
        assert.deepEqual(bank.select({key:pool.key,ids:[rows.length-1]})[0],rows.at(-1))
        for(const values of pool.values)assert.equal(pool.check(values),undefined,mode)
        for(const row of rows){
          assert.ok(row.prompt&&row.answer&&!/undefined|NaN|\[object Object\]/.test(JSON.stringify(row)),mode)
          if(row.choices)assert.equal(row.choices.filter(v=>v===row.answer).length,1,mode)
          if(row.profile)assert.ok(existsSync(root+'/public'+row.profile.person.photo),row.profile.person.photo)
          if(!row.choices && row.prompt.includes('…'))assert.equal(row.prompt.split('…').length-1,row.answer.split(' / ').length,mode)
        }
        if(mode==='relier'){
          assert.equal(new Set(rows.map(r=>r.answer.split(' ')[0])).size,3)
          assert.equal(new Set(rows.map(r=>r.prompt)).size,7)
        }
        if(mode==='choix'){
          assert.equal(new Set(rows.map(row=>row.prompt)).size,78)
          assert.ok(rows.some(row=>row.prompt==='Laura dit merci … sa mère.'))
          assert.ok(rows.some(row=>row.prompt==='Je suis marié … Sophie.'))
          assert.deepEqual(new Set(rows.slice(0,3).map(r=>r.answer)),new Set(['à','de','avec']))
          for(const row of rows)assert.equal(new Set(row.choices).size,3)
        }
        if(mode==='repere')for(const row of rows)assert.equal(new Set(row.choices).size,3)
        if(mode==='seul')assert.notDeepEqual(rows.slice(0,6),familyPractice('aide',draw).select().slice(0,6))
        if(['calendrier','duree'].includes(mode))assert.equal(new Set(rows.slice(0,5).map(r=>r.answer)).size,5)
        if(['calendrier','duree','chronologie','aide','seul'].includes(mode)){
          assert.equal(face.grammarBatch.length,10)
          for(const n of [4,12])assert.equal(familyPractice(mode,draw,n).pool.defaults.length,n)
        }
        if(mode==='intrus')assert.equal(new Set(rows.slice(0,3).map(r=>r.prompt)).size,3)
        const pupil=render(face),key=render(face,true)
        assert.doesNotMatch(pupil,/fd-key|fd-circled|is-filled|undefined|NaN|\[object Object\]/)
        assert.notEqual(key,pupil)
        if(mode==='observer')assert.match(pupil,/fr-tree/)
        if(mode==='carte'){
          assert.match(pupil,/fr-tree/)
          assert.equal((pupil.match(/class="fr-member"/g)||[]).length,4)
          assert.ok(pupil.indexOf('fo-answers')<pupil.indexOf('l’arbre avec les prénoms'))
        }
        if(mode==='presenter'||mode==='observer'){
          assert.equal((pupil.match(/class="fr-tree"/g)||[]).length,2)
          assert.notEqual(rows[0].profile.person.name,rows[1].profile.person.name)
        }
        if(mode==='presenter')assert.equal((pupil.match(/fr-hint/g)||[]).length,6)
        if(mode==='intrus')assert.equal(face.grammarBatch.length,6)
        if(mode==='repere'||mode==='choix')assert.match(pupil,/fd-good-form/)
        for(const [,src] of pupil.matchAll(/<img [^>]*src="([^"]+)"/g))assert.ok(existsSync(root+'/public'+src),src)
        if(mode==='ordre')assert.match(pupil,/phrase-bubble/)
        if(mode==='seul')assert.doesNotMatch(pupil,/fp-words/)
      }
    }
    for(const item of exercises)assert.equal(theoryFor(items,item).options.step.notion,item.options.grammarNotion)
    for(const [notion,title] of lessons) {
      const bank=familyGrammarBanks[notion]
      assert.equal(bank.cases.length,notion==='prepositions'?58:50)
      assert.equal(new Set(bank.cases.map(c=>c.full)).size,bank.cases.length)
      for(const c of bank.cases) {
        assert.equal(c.gap.replace('…',c.answer),c.full)
        assert.equal(new Set([c.answer,c.wrong,c.other]).size,3)
        assert.ok(c.cue&&c.source&&c.reason&&c.change)
        checkProgression(c.full)
      }

    }
  })
}
