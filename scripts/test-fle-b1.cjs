const { test } = require('node:test')
const assert = require('node:assert/strict')
const { statSync, readFileSync } = require('node:fs')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = name => load(root + '/src/' + name)
const { programme, situationId } = get('fle/b1/programme')
const { LessonPage } = get('fle/b1/LessonPage')
const { fleTypes, fleActivity } = get('fle/catalog')
const { lessonSupplements } = get('fle/grammar')
const { fleResources, generateFle } = get('fle/generate')
const { communicationChoices, listeningTracks } = get('grammaire/theory/fle/banks')
const { defaultPage, topicsForDomain } = get('math/catalog')
const { buildWorksheets } = get('math/generate')
const { buildTopicWorksheetPages } = get('components/generator/usePageNavigation')
const { applyType } = get('components/generator/page-helpers')
const words = require('../src/fle/a2/words.json')
const domain = 'fle-b1'
const topics = Object.keys(programme)
const menu = topic => fleTypes.filter(t => t.topic === topic)
const legacy = 'fle-b1-communication'

test('B1 · les 22 notions, les 55 banques et les 13 références gardent leur identifiant', () => {
  assert.equal(topics.length, 15)
  assert.deepEqual(topicsForDomain(domain).map(t=>t.id), [...topics,legacy])
  const resources = topics.flatMap(lessonSupplements)
  const ids = rows => rows.map(r => r.type.id).sort()
  assert.equal(new Set(resources.map(r => r.notion)).size, 22)
  assert.equal(resources.filter(r => r.bank?.level === 'B1').length, 55)
  assert.equal(resources.filter(r => r.type.id.endsWith('-theorie')).length, 13)
  assert.deepEqual(ids(resources), ids(lessonSupplements(legacy)))
  for (const topic of topics) {
    const types = menu(topic)
    assert.equal(types[0].part,'guide')
    assert.deepEqual([...new Set(types.map(t=>t.category))], ['Vocabulaire','Grammaire','Communication'])
    assert.deepEqual(types.slice(-4).map(t=>t.skill), ['CO','CE','PO','PE'])
    for (const point of types.filter(t => t.part === 'point')) {
      assert.ok(lessonSupplements(topic).some(r => r.notion === point.notion && r.bank))
    }
  }
})

test('B1 · chaque support est disponible dans une seule leçon et dans la bibliothèque', () => {
  for (const [skill,count] of Object.entries({CO:42,CE:200,PO:480,PE:800})) {
    const all = communicationChoices('B1',skill)
    const assigned = []
    for (const topic of topics) {
      const type = menu(topic).find(t => t.skill === skill)
      const choices = fleResources(type)
      assert.ok(choices.length,topic + skill)
      for (const choice of choices) {
        assert.equal(choice.support.level,'B1')
        assigned.push(choice.key)
        if (skill === 'CO') {
          const tracks = listeningTracks(choice.support)
          assert.ok(tracks.length)
          for (const file of tracks) assert.ok(statSync(root+'/public'+file).size > 500,file)
        }
        const result = generateFle({ ...defaultPage(domain), ...applyType(type), fleResourceKey:choice.key }, 29)
        assert.ok(result.items.length && !result.items[0].prompt?.includes('indisponible'),choice.key)
        if (skill !== 'CO') assert.equal(result.items[0].grammar.id, choice.support.id)
      }
    }
    assert.equal(new Set(assigned).size,count)
    assert.deepEqual(assigned.sort(),all.map(c=>c.key).sort())
    assert.equal(fleResources(menu(legacy).find(t=>t.skill===skill)).length,count)
  }
})

test('B1 · les fiches élève et corrigé se distinguent, les cartes ont un WebP et un son', () => {
  for (const [topic,lesson] of Object.entries(programme)) {
    for (const name of lesson.words) {
      const [image,audio] = words[name]
      assert.match(image,/\.webp$/)
      assert.equal(readFileSync(root+'/public'+image).toString('ascii',8,12),'WEBP')
      assert.ok(statSync(root+'/public'+audio).size > 500)
    }
    for (const activity of menu(topic).filter(t=>t.kind==='b1')) {
      const render = correction => renderToStaticMarkup(createElement(LessonPage,{activity,correction}))
      const student = render(false)
      assert.doesNotMatch(student,/undefined|fd-key/)
      if (activity.part === 'words') assert.equal((student.match(/<figure/g) ?? []).length,4)
      if (['task','practice','point'].includes(activity.part)) assert.match(render(true),/fd-key/)
      if (activity.part === 'task') {
        assert.ok(!student.includes(lesson.model))
        assert.ok(render(true).includes(lesson.model))
      }
    }
  }
})

test('B1 · une scène WebP transparente par jeu de rôles et par notion, sur les deux fiches', () => {
  const scenes = require('../src/fle/b1/dossier-images.json')
  const gallery = new Map(require('../src/gallery/catalog.generated.json').map(entry => [entry.src, entry]))
  const paths = new Set()
  for (const topic of topics) {
    const lesson = topic.slice(4)
    const activities = menu(topic).filter(t => t.kind === 'b1' && ['task','point'].includes(t.part))
    assert.equal(activities.length, programme[topic].points.length + 1)
    for (const activity of activities) {
      const kind = activity.part === 'task' ? 'oral' : 'grammaire-' + (activity.index + 1)
      const src = '/lib/images/grammaire/fle/parcours/' + lesson + '-' + kind + '.webp'
      const alt = scenes[lesson][kind]
      assert.ok(alt?.trim(), src)
      for (const correction of [false,true]) {
        const html = renderToStaticMarkup(createElement(LessonPage,{activity,correction}))
        const images = html.match(/<img [^>]+>/g) ?? []
        assert.equal(images.length, 1, src)
        assert.ok(images[0].includes(`src="${src}"`) && images[0].includes(`alt="${alt}"`), src)
      }
      const data = readFileSync(root + '/public' + src)
      assert.equal(data.toString('ascii',8,16), 'WEBPVP8X', src)
      assert.ok(data[20] & 0x10, src)
      assert.equal(gallery.get(src)?.label, alt, src)
      assert.ok(gallery.get(src).themes.includes('FLE B1'), src)
      paths.add(src)
    }
  }
  assert.equal(paths.size, 37)
})

test('B1 · génération par thème, sélection conservée et quatre situations distinctes', () => {
  for (const topic of topics) {
    const type = menu(topic).find(t=>t.skill==='CO')
    const key = fleResources(type).at(-1).key
    const configs = buildTopicWorksheetPages(domain, { ...defaultPage(domain), ...applyType(type), fleResourceKey:key }, () => ({}))
    assert.equal(fleActivity(configs[0].exerciseType).part,'guide')
    assert.ok(configs.every(p => p.domain === domain && p.topic === topic))
    const skills = configs.slice(-4)
    assert.deepEqual(skills.map(p=>fleActivity(p.exerciseType).skill),['CO','CE','PO','PE'])
    assert.equal(skills[0].fleResourceKey,key)
    assert.equal(new Set(skills.map(p => situationId(p.fleResourceKey))).size,4)
    const sheets = buildWorksheets(JSON.parse(JSON.stringify(configs)),132)
    assert.equal(new Set(sheets.map(p => p.configIndex)).size, configs.length)
    assert.ok(sheets.every(p=>p.items.length && !p.items[0].prompt?.includes('indisponible')))
  }
})

test('B1 · les 68 choix de grammaire restent associés à la leçon lors de la génération', () => {
  for (const topic of topics) {
    for (const entry of lessonSupplements(topic)) {
      const block = { ...defaultPage(domain), ...applyType(entry.type), topic }
      const pages = buildTopicWorksheetPages(domain,block,()=>({}))
      const source = pages.find(page => page.exerciseType === entry.type.id)
      assert.equal(source?.topic, topic, entry.type.id)
      if (entry.bank) assert.equal(source.grammarLevel,'B1')
      const sheets = buildWorksheets([source],327)
      assert.ok(sheets.length > 0 && sheets.every(s=>s.items.length > 0 && s.domain === domain),entry.type.id)
      if (entry.bank) assert.ok(sheets[0].items[0].grammar,entry.type.id)
    }
  }
})

test('B1 · les 15 jeux de rôles associent les portraits, les missions et le dialogue sur les deux faces', () => {
  const { selectionFor, selectedFlePages } = get('components/generator/fle-selection')
  const { redrawDossier } = get('fle/dossier/worksheet')
  const { rolePlay } = get('fle/dossier/RoleCards')
  const { RolePlayPage } = get('fle/b1/RolePlayPage')
  const { isFleGuide } = get('fle/folio')
  const render = (face, correction = false) => renderToStaticMarkup(createElement(RolePlayPage, {face, correction}))
  const letters = html => [...html.matchAll(/data-letter="([AB])" class="rc-person"/g)].map(m=>m[1])
  const images = new Set()
  const gallery = new Map(require('../src/gallery/catalog.generated.json').map(entry => [entry.src, entry]))
  for (const topic of topics) {
    const block = {...defaultPage(domain), topic, exerciseType:menu(topic)[0].id}
    const choose = (source, pick = {id:'PO'}) => selectedFlePages(domain,source,[pick],()=>({}))[0]
    const page = choose(block)
    const current = selectionFor(domain,page).current
    assert.equal(current.id,'PO')
    assert.equal(current.section,'Les quatre compétences')
    const sheets = buildWorksheets([page],42)
    assert.deepEqual(sheets.map(s=>s.items[0].flePage.dossier.cardSide), [undefined,'recto','verso'])
    assert.ok(sheets.every(s=>!isFleGuide(s)))
    const swapped = choose({...page, fleDossier:redrawDossier(page.fleDossier,42,0,'fle:PO-0')})
    for (const [source, speakers] of [[page,'AB'],[swapped,'BA']]) {
      const [face,front,back] = generateFle(source,1).items.map(i=>i.flePage.dossier)
      const play = rolePlay('B1',face)
      assert.equal(play.speakers,speakers)
      assert.equal(play.dialogue.length,10)
      assert.equal(play.situation,programme[topic].document)
      const image = readFileSync(root+'/public'+play.src)
      assert.equal(image.toString('ascii',8,16),'WEBPVP8X')
      assert.ok(image[20] & 0x10)
      assert.ok(gallery.get(play.src).keywords.includes('Jeu de rôles'))
      images.add(play.src)
      const student = render(face)
      const model = render(face,true)
      assert.ok(!student.includes('Exemple d’échange') && model.includes('Exemple d’échange'))
      assert.equal((student.match(/class="fle-line"/g)||[]).length,4)
      for (const [i,line] of play.dialogue.entries()) {
        assert.ok(model.includes('<b>'+speakers[i%2]+'　</b>'+line),line)
      }
      const recto = render(front), verso = render(back)
      assert.deepEqual(letters(recto),play.actors.map(a=>a.letter))
      assert.deepEqual(letters(verso),letters(recto).reverse())
      assert.equal(recto.split('<img ').length-1,3)
      for (const actor of play.actors) {
        assert.equal(actor.task,programme[topic].roles[speakers.indexOf(actor.letter)])
        assert.ok(student.includes(actor.task) && recto.includes(actor.name))
        assert.equal(new Set(actor.steps).size,4)
        assert.ok(verso.includes(actor.cue))
        const card = verso.split('class="rc-person"').find(s=>s.startsWith(' aria-label="Rôle '+actor.letter))
        for (const step of actor.steps) assert.ok(card.split('</section>')[0].replace(/<\/?strong>/g,'').includes(step))
      }
      assert.equal(render(front,true),recto)
      assert.equal(render(back,true),verso)
    }
    const solo = choose({...page, fleDossier:{...page.fleDossier,oralCards:false}})
    assert.equal(buildWorksheets([solo],42).length,3)
    const scenario = choose(page,{id:'PO',scenario:7})
    assert.equal(selectionFor(domain,scenario).current.id,'PO')
    assert.deepEqual(buildWorksheets([scenario],42).map(s=>s.items[0].flePage.dossier.cardSide),[undefined,'recto','verso'])
  }
  assert.equal(images.size,15)
})

test('B1 · 55 banques, un tirage par les deux accès, corrigés et révisions conservés', () => {
  const { grammarBankFor, defaultGrammarPilot, selectedPracticeBank } = get('grammaire/curriculum/registry')
  const { generateGrammarSelection, rerollGrammarSelection } = get('grammaire/curriculum/generate')
  const { isGrammarSnapshot } = get('grammaire/curriculum/validation')
  const { situationBanks } = get('fle/grammaire/banks')
  const library = new Map(lessonSupplements(legacy).filter(r=>r.bank).map(r=>[r.type.id,r.bank]))
  assert.equal(library.size,55)
  let total=0, modes=0
  for(const topic of topics) {
    for(const {bank,notion} of lessonSupplements(topic)) {
      if(!bank) continue
      const id=bank.activityId
      assert.equal(library.get(id),bank)
      const index=programme[topic].points.findIndex(([title])=>title===notion)
      const cases=situationBanks.get(topic.slice(4)+'-'+(index+1)).cases
      const previous=grammarBankFor(id,'B1',bank.revision.replace(/-situations-b1-[123]$/,''))
      assert.ok(previous && previous!==bank,id)
      if (id.startsWith('gram-ex-j9-')) {
        assert.match(previous.objective,/imparfait/)
        assert.match(bank.objective,/condition possible au présent/)
      }
      const version = Number(cases[0].id.split('/')[1])
      for (let revision=1;revision<version;revision++) {
        const legacy=grammarBankFor(id,'B1',previous.revision+'-situations-b1-'+revision)
        assert.ok(legacy && legacy!==previous && legacy!==bank,id)
        const last=legacy.units.at(-1)
        assert.equal(last.source.partition,id==='gram-ex-k11-curriculum-t' ? 'b1-reprises-1' : topic.slice(4)+'-'+(index+1)+'/'+revision+'/50')
        assert.equal(selectedPracticeBank(bank,[legacy.units[0].id,last.id]),legacy)
        assert.equal(selectedPracticeBank(bank,[bank.units.at(-1).id]),bank)
      }
      const additions=bank.units.slice(-50)
      assert.equal(new Set(additions.map(u=>u.id)).size,50)
      for (const [i,u] of additions.entries()) {
        if(id==='gram-ex-k11-curriculum-t'){
          const old=grammarBankFor(id,'B1',previous.revision+'-situations-b1-1')
          assert.match(old.units.slice(-50)[i].answers[0],/ (y|en) /)
        }
        const c=cases[i]
        assert.equal(u.source.partition,c.id)
        assert.equal(u.explanation,c.reason)
        if(u.kind==='completion'){
          if(id!=='gram-ex-double-aux-qcm-verbe') assert.equal(u.prompt.replace('___',u.answers[0]),c.full,u.id)
          assert.equal(u.options.filter(x=>u.answers.includes(x.text)).length,1)
        }else{
          assert.equal(u.answers[0],c.full,u.id)
          if(u.kind==='correct'){
            assert.equal(u.prompt.slice(u.error.start,u.error.end),c.wrong)
            if(c.answer.endsWith('’'))assert.equal(u.prompt[u.error.end],' ')
          }
          if(u.kind==='order')assert.equal(u.tokens.map(t=>t.text).join(' '),c.full)
        }
      }
      const normalized=bank.units.map(u=>(u.kind==='order'?u.answers[0]:u.prompt)
        .toLowerCase().replace(/\d+/g,'#').replace(/[^\p{L}#]/gu,''))
      assert.equal(new Set(normalized).size,bank.units.length,id)
      for(const u of bank.units) {
        assert.ok(u.answers.length && u.explanation,u.id)
        assert.doesNotMatch(u.answers.join(' '),/undefined|\bde [aeioué]|\bque il/u,u.id)
      }
      for(const grammarPresentation of bank.presentations){
        const config={exerciseType:id,...defaultGrammarPilot(id,'B1'),grammarPresentation,count:50}
        const snapshot=generateGrammarSelection(config,17)
        assert.ok(isGrammarSnapshot(snapshot),id)
        assert.equal(new Set(snapshot.questions.map(q=>q.id)).size,50)
        const old=generateGrammarSelection({...config,count:1,grammarBankRevision:previous.revision},13)
        assert.ok(previous.units.includes(old.questions[0].unit))
        const one={...config,count:1}
        const single=generateGrammarSelection(one,27)
        assert.notEqual(rerollGrammarSelection(single,one,33).questions[0].id,single.questions[0].id)
        modes++
      }
      total+=bank.units.length
    }
  }
  assert.equal(total,5720-330-250-240-250-360-50-120-180-180-230-120-180)
  assert.equal(modes,75)
})

test('B1 · le dossier renouvelle chaque règle et les sauts manuels restent prioritaires', () => {
  const { dossierB1 } = get('fle/b1/dossier')
  const { redrawDossier } = get('fle/dossier/worksheet')
  const { supplementDefaults } = get('fle/grammar')
  for(const topic of topics){
    const points=dossierB1({topic}).filter(p=>p.type.part==='point')
    assert.equal(points.length,programme[topic].points.length)
    for(const {type,options} of points){
      const first=options.fleDossier
      const next=redrawDossier(first,17,0)
      const point=topic.slice(4)+'-'+(type.index+1)
      const expected=topic==='fle-b1-l01' || point==='b1-l04-1' ? 3
        : /^b1-l(?:0[2-9]|1[0-2])-/.test(point) ? 2 : 1
      assert.equal(first.grammarRevision,expected)
      assert.equal(next.grammarRevision,expected)
      assert.notEqual(first.draw,next.draw)
      const fresh=generateFle({topic,exerciseType:type.id,fleDossier:next},10).items[0].flePage
      assert.equal(fresh.dossier.options.draw,next.draw)
      assert.equal(fresh.dossier.unit,topic.slice(4)+'-'+(type.index+1))
    }
    const entry=lessonSupplements(topic).find(e=>e.bank?.presentations.includes('choice'))
    if(!entry)continue
    const config={...defaultPage(domain),...supplementDefaults(entry),topic,exerciseType:entry.type.id,count:6,grammarPresentation:'choice'}
    const pages=buildWorksheets([config],42)
    assert.deepEqual(pages.map(p=>p.items.length),[6])
    const ids=pages.flatMap(p=>p.items.map(item=>item.grammar.id))
    const manual=buildWorksheets([{...config,grammarPageBreakAfterQuestionIds:[ids[0]]}],42)
    assert.equal(manual[0].items.length,1)
    assert.deepEqual(manual.flatMap(p=>p.items.map(item=>item.grammar.id)),ids)
  }
})

test('B1 · séparer le réemploi quand son ajout réduirait la taille de la dernière question',()=>{
  const {fitFleSheet}=get('fle/pagination')
  const activity=menu('fle-b1-l01').find(t=>t.part==='point')
  const config={...defaultPage(domain), ...applyType(activity), fleDossier:{part:'grammaire',grammarRevision:3,practiceQuantity:1}}
  const [sheet]=buildWorksheets([config],13)
  const getBatch=s=>s.items[0].flePage.dossier.grammarBatch
  const html=(s,correction)=>renderToStaticMarkup(createElement(LessonPage,{
    activity,revision:3,draw:13,batch:getBatch(s),support:s.blocks[0].fleSupport,correction,
  }))
  const ids=s=>Array.from(s.matchAll(/data-case="([^"]+)"/g),m=>m[1])
  const pages=fitFleSheet(sheet,p=>!!p.blocks[0].fleSupport && !!getBatch(p).followup)
  assert.deepEqual(pages.map(s=>s.blocks[0].fleSupport),['only','after',undefined])
  assert.deepEqual(pages.map(s=>getBatch(s).followup),[undefined,'separate','only'])
  for(const correction of [false,true]) {
    const parts=pages.map(s=>html(s,correction))
    assert.deepEqual(parts.flatMap(ids),ids(html(sheet,correction)))
    assert.equal(parts.filter(s=>s.includes('Justifiez.')).length,1)
    assert.doesNotMatch(parts[2],/Choisissez/)
  }
})

test('Formation · les quatre images de Nora et leurs horaires restent identiques sur la fiche et le corrigé',()=>{
  const activity=menu('fle-b1-l02').find(t=>t.part==='point' && t.index===1)
  const render=(revision,correction)=>renderToStaticMarkup(createElement(LessonPage,{
    activity,revision,draw:7,support:'only',correction,
  }))
  const student=render(2,false)
  for (const html of [student,render(2,true)]) {
    const images=Array.from(html.matchAll(/<img [^>]*?src="([^"]+)"[^>]*alt="([^"]+)"[^>]*>.*?<figcaption><b>([A-D])<\/b> · ([^<]+)/g),m=>m.slice(1))
    assert.deepEqual(images.map(([, ,letter,time])=>[letter,time]),[['A','9 h 10'],['B','9 h'],['C','9 h 05'],['D','9 h 02']])
    for (const [path,alt,letter] of images) {
      assert.ok(alt)
      assert.ok(path.endsWith('b1-l02-nora-'+letter.toLowerCase()+'.webp'))
      assert.ok(require('node:fs').existsSync('public'+path))
    }
  }
  assert.doesNotMatch(student,/B, D, C, A/)
  assert.match(render(2,true),/B, D, C, A/)
  assert.doesNotMatch(render(1,false),/b1-l02-nora/)
})
