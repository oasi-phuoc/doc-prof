const {test} = require('node:test')
const assert = require('node:assert/strict')
const {load,root} = require('./gattegno-loader.cjs')
const get = id => load(root+'/src/'+id)
const {a1Readings,illustratedReadings} = get('fle/lectures/a1/index')
const {a1Choices} = get('fle/lectures/a1/choices')
const {writingBank} = get('fle/ecriture/bank')
const readings = Object.entries(a1Readings)
const {writingIndices,readingIndices}=get('fle/documents')
const {redrawDossier} = get('fle/dossier/worksheet')
const {selectionFor,comprehensionPicks,selectedFlePages}=get('components/generator/fle-selection')
const {fleTypes} = get('fle/catalog')
const {unitFor} = get('fle/dossier/parcours')
const {defaultPage} = get('math/catalog')
const {buildWorksheets} = get('math/generate')
const {subthemes} = get('fle/dossier/debut')
const domain = 'fle-a1'
test('CE A1 · 25 lectures, choix du support et passage à la production écrite',()=>{
  for(const [unit] of readings){
    const topic = Object.keys(subthemes).find(t=>subthemes[t].includes(unit))
    const exerciseType = fleTypes.find(t=>t.topic===topic && unitFor(t)===unit).id
    const block = {...defaultPage(domain),topic,exerciseType,fleDossier:{part:'CE',scenario:24,advanced:true}}
    const menu = selectionFor(domain,block)
    const all=comprehensionPicks(menu,block,'CE')
    const total=readingIndices(unit).length
    assert.equal(all.length,total,unit)
    assert.deepEqual(all.map(p=>p.scenario).sort((a,b)=>a-b),[...readingIndices(unit)].sort((a,b)=>a-b),unit)
    // Les 25 situations de départ gardent leurs deux versions et cinq puis dix questions.
    const picks=all.filter(p=>p.scenario<a1Readings[unit].length)
    assert.equal(picks.length,25)
    const generate = list=>selectedFlePages(domain,block,list,()=>({}))
    const pages=generate(picks.map(p=>({...p,format:"qcm_texte"})))
    assert.equal(pages[0].fleDossier.scenario,24)
    assert.equal(pages[1].fleDossier.scenario,0)
    assert.equal(pages[0].tcfFormModes[0],'qcm_texte')
    assert.equal(pages[1].tcfFormModes.length,10)
    const sheets=buildWorksheets(JSON.parse(JSON.stringify(pages)),37)
    assert.equal(sheets.length,25)
    assert.equal(new Set(sheets.map(s=>s.items[0].flePage.dossier.options.scenario)).size,25)
    assert.equal(generate([{id:'PO'}])[0].fleDossier.scenario,undefined,unit)
    assert.equal(generate([{id:'PO',scenario:4}])[0].fleDossier.scenario,4,unit)
    const pe = generate([{id:'PE'}])[0].fleDossier
    // Sans choix explicite, la production écrite s’ouvre sur la première consigne disponible.
    assert.equal(pe.scenario,writingIndices(unit,'prompt')[0],unit)
    assert.equal(generate([{id:'PE',scenario:24}])[0].fleDossier.scenario,24,unit)
    assert.equal(pe.advanced,true)
    const seen = new Set()
    for(let seed=0;seed<total-1;seed++){
      const next=redrawDossier(pages[1].fleDossier,seed,2,undefined,unit)
      assert.ok(next.scenario>0 && readingIndices(unit).includes(next.scenario),unit)
      seen.add(next.scenario)
    }
    assert.equal(seen.size,total-1,unit)
  }
})

test('CE A1 · déceler les reprises de scénario même si les noms et les nombres changent',()=>{
  const prompts=new Set(), titles=new Set()
  for(const [,bank] of readings) for(const [title,,, ...questions] of bank) {
    assert.ok(!titles.has(title),title)
    titles.add(title)
    for(const [prompt] of questions){
      assert.ok(!prompts.has(prompt),prompt)
      prompts.add(prompt)
    }
  }
  const seen=[]
  for(const [,bank] of readings) for(const r of bank) for(const version of [1,2]){
    const words=r[version].replace(/\p{Lu}\p{L}*|\d+/gu,'#').toLowerCase().match(/[\p{L}#]+/gu)
    const triples=new Set(words.slice(2).map((_,i)=>words.slice(i,i+3).join(' ')))
    for(const other of seen) {
      if(other.title===r[0])continue
      let common=0
      for(const t of triples)if(other.triples.has(t))common++
      const score=2*common/(triples.size+other.triples.size)
      assert.ok(score<.45,other.title+' / '+r[0]+' · '+score)
    }
    seen.push({title:r[0],triples})
  }
})

test('CE A1 · chaque image reste associée à son choix, quel que soit l’ordre des réponses',()=>{
  for(const bank of Object.values(illustratedReadings)) for(const row of bank) {
    for(const [prompt,,...values] of row.slice(3)) {
      const choices=values.map((text,i)=>({text,correct:i===0}))
      const images=a1Choices(prompt,choices)
      for (const {image,text} of images) {
        assert.ok(image && require('node:fs').existsSync(root+'/public'+image),prompt+' · '+text+' · '+image)
      }
      for(const permutation of [[1,2,0],[2,0,1],[2,1,0]]) {
        assert.deepEqual(a1Choices(prompt,permutation.map(i=>choices[i])),permutation.map(i=>images[i]),prompt)
      }
    }
  }
})

test('CE A1 · le contexte et les contrastes visuels déterminent le support',()=>{
  function files(prompt,values) {
    return a1Choices(prompt,values.map((text,i)=>({text,correct:i===0})))
      .map(c=>c.image.split('/').pop().replace(/\.webp$/,''))
  }
  assert.deepEqual(files('Où Jason trouve-t-il la télécommande ?',['Sous le canapé.','Sur la table.','Dans le sac.']),
    ['telecommande-canape','telecommande-table','telecommande-sac'])
  assert.ok(!files('Où est le ticket ?',['Dans sa poche.','Sur la table.','Dans la caisse.']).includes('telecommande-table'))
  assert.equal(files('Que faut-il couper pendant l’écoute en ligne ?',['Le micro','L’écran','Le casque audio'])[2], 'a2-mot-casque-audio')
  assert.equal(files('Quel objet Jo prend-il pour le tableau ?',['La brosse du tableau','Le balai','La règle'])[0], 'effaceur-de-tableau')
  assert.deepEqual(files('Comment joue-t-elle ?',['Debout.','Couchée.','Assise.']),['debout','couchee','assise'])
  assert.deepEqual(files('À quelle heure ?',['À midi.','À neuf heures.','À minuit.']),
    ['heure-a-midi','heure-a-neuf-heures','heure-a-minuit'])
})

test('CE A1 · les scènes du récit restent distinctes des cartes de mots et des directions',()=>{
  const situations = new Map([
    ['Que fait Paco quand Hugo dit son nom ?', 'paco-oreilles'],
    ['Où Tom est-il assis par rapport à la dame ?', 'train-face'],
    ['Que fait Bongo si le voisin lui dit « viens » en français ?', 'chien-assis'],
    ['De quel côté est l’atelier après la poste ?', 'direction-a-gauche'],
    ['Que font les deux hommes à midi ?', 'alpage-repas'],
    ['Dans quelle position la musicienne joue-t-elle ?', 'assise'],
    ['Que font les passagers pour Lausanne ?', 'voyageurs-assis'],
    ['Que doit-elle apporter pour faire l’essai ?', 'jonglage-balles'],
    ['Quelle table Anna réserve-t-elle ?', 'table-ronde'],
    ['Que cherche la personne qui raconte cette histoire ?', 'parapluie-jaune'],
    ['Comment est le parapluie retrouvé ?', 'parapluie-jaune'],
  ])
  const {lecturesA1}=require('../docs/grammaire/illustrations-fle.json')
  for(const bank of Object.values(illustratedReadings)) for(const row of bank) {
    for(const [prompt,,...values] of row.slice(3)) {
      const file=situations.get(prompt)
      if(!file) continue
      const choices=a1Choices(prompt,values.map((text,i)=>({text,correct:i===0})).reverse())
      const name=c=>c.image.split('/').pop().replace(/\.webp$/,'')
      assert.equal(name(choices.find(c=>c.correct)),file,prompt)
      for(const choice of choices) {
        if(file.startsWith('direction-')) assert.match(name(choice),/^direction-/)
        else assert.match(lecturesA1[name(choice)]??'',/^[a-f0-9]{64}$/,prompt+' · '+choice.text)
      }
      situations.delete(prompt)
    }
  }
  assert.deepEqual([...situations.keys()],[])
})

test('CE A1 · les descriptions restent dans les réglages, même après un changement de niveau',()=>{
  const {plannedIllustrations}=get('fle/lectures/a1/index')
  const {ScenarioFields}=get('fle/scenarios/ScenarioFields')
  const {ScenarioPage}=get('fle/scenarios/ScenarioPage')
  const {createElement:h}=require('react')
  const {renderToStaticMarkup:html}=require('react-dom/server')
  for(const [unit] of readings) {
    const plans=plannedIllustrations(unit)
    if(!plans) continue
    for(const [scenario,plan] of plans.entries()) for(const advanced of [false,true]) {
      const options={part:'CE',scenario,advanced}
      const form=html(h(ScenarioFields,{unit,level:'A1',options,update:()=>{}}))
      assert.ok(form.includes(plan.description),plan.lecture[0])
      const face={unit,part:'CE',options}
      for(const correction of [false,true]) {
        const sheet=html(h(ScenarioPage,{face,level:'A1',correction}))
        assert.ok(!sheet.includes(plan.description))
        assert.doesNotMatch(sheet,/<img |qcm_image/)
        assert.ok(sheet.includes(plan.lecture[0]))
        assert.equal((sheet.match(/class="fq-question"/g)??[]).length,advanced?10:5)
      }
    }
  }
})

test('CE A1 · une illustration WebP individuelle par situation, commune aux deux niveaux et au corrigé',()=>{
  const {readingScene}=get('fle/lectures/a1/readingScene')
  const {ScenarioPage}=get('fle/scenarios/ScenarioPage')
  const {createElement:h}=require('react')
  const {renderToStaticMarkup:html}=require('react-dom/server')
  const hashes=new Set()
  const originals=new Set()
  const {scenesA1}=require('../docs/grammaire/illustrations-fle.json')
  for(const unit of ['a1-l03','buffet','adresse','logements','a1-l04','a1-l05','reparateurs','pannes','a1-l06','qualites','etatCivil','parente','portrait','heureInvitation','saisons','dateInvitation','voisinage','animaux','vieClasse','a1-l07','campus','materiel','devoirs','inscription','tempsJournee','rituels','a1-l08','troisRepas','quotidien']) {
    for(const [scenario,[title,easy,advancedText]] of a1Readings[unit].entries()) {
      const [src,alt]=readingScene(title)
      assert.match(src,/^\/lib\/images\/.+\.webp$/)
      assert.ok(alt.length>15,title)
      const file=require('node:fs').readFileSync(root+'/public'+src)
      assert.equal(file.toString('ascii',8,12),'WEBP',title)
      if(['etatCivil','parente','portrait','heureInvitation','saisons','dateInvitation','voisinage','animaux','vieClasse','a1-l07','campus','materiel','devoirs','inscription','tempsJournee','rituels','a1-l08','troisRepas','quotidien'].includes(unit)) {
        const id=require('node:path').basename(src,'.webp')
        assert.ok(file.includes(Buffer.from('ALPH')),title)
        assert.match(scenesA1[id],/^[a-f0-9]{64}$/,title)
        assert.ok(!originals.has(scenesA1[id]),title)
        originals.add(scenesA1[id])
      }
      const hash=require('node:crypto').createHash('sha256').update(file).digest('hex')
      assert.ok(!hashes.has(hash),title)
      hashes.add(hash)
      for(const advanced of [false,true]) for(const correction of [false,true]) {
        const face={unit,part:'CE',options:{scenario,advanced}}
        const page=html(h(ScenarioPage,{face,level:'A1',correction}))
        assert.equal(page.split('class="fd-reading-scene"').length-1,1,title)
        assert.ok(page.includes(src) && page.includes(advanced ? advancedText : easy),title)
        assert.equal(page.includes('fd-key'),correction,title)
      }
    }
  }
})

test('CE A1.6 à A1.10 · le premier QCM montre trois images, repères ou panneaux',()=>{
  const {a1Visuals}=get('fle/lectures/a1/choices')
  for(const unit of ['adresse','logements','a1-l04','a1-l05','reparateurs','pannes','a1-l06','qualites','voisinage','animaux','vieClasse','a1-l07','campus','materiel','devoirs','inscription','tempsJournee','rituels','a1-l08','troisRepas','quotidien']) {
    for(const [title,,,[prompt,,...values]] of illustratedReadings[unit]) {
      const {kind,images}=a1Visuals(prompt,values)
      assert.notEqual(kind,'bulle',title)
      assert.notEqual(kind,'mot',title)
      assert.equal(new Set(images).size,3,title)
      for(const image of images) assert.match(image,/\.webp$/,title)
    }
  }
})

test('A1.1 et A1.2 · la même scène accompagne la lecture et l’écriture guidée, en facile et en avancé',()=>{
  const {readingScene}=get('fle/lectures/a1/readingScene')
  const {ScenarioPage}=get('fle/scenarios/ScenarioPage')
  const {createElement:h}=require('react')
  const {renderToStaticMarkup:html}=require('react-dom/server')
  const {scenesA1}=require('../docs/grammaire/illustrations-fle.json')
  const originals=new Set()
  const files=new Set()
  const units=['identite','nationalites','metiers','a1-l02']
  for(const unit of units) for(const [scenario,[title,,,task,,challenge]] of writingBank(unit).entries()){
    for(const instruction of [task,challenge]){
      if(unit==='a1-l02') assert.ok(instruction.split('?').length>=3,title)
      else {
        assert.doesNotMatch(instruction,/\?/,title)
        assert.match(instruction,/^[^ ]+ez /,title)
      }
    }
    const image=readingScene(title)
    assert.ok(image,title)
    const [src,alt]=image
    assert.ok(alt.length>15,title)
    const name=require('node:path').basename(src,'.webp')
    const data=require('node:fs').readFileSync(root+'/public'+src)
    assert.equal(data.toString('ascii',8,12),'WEBP',title)
    assert.ok(data.includes(Buffer.from('ALPH')),title)
    assert.match(scenesA1[name],/^[a-f0-9]{64}$/,title)
    originals.add(scenesA1[name])
    files.add(require('node:crypto').createHash('sha256').update(data).digest('hex'))
    for(const part of ['CE','PE']) for(const advanced of [false,true]) for(const correction of [false,true]){
      const face={unit,part,options:{scenario,advanced,writingRevision:1}}
      const page=html(h(ScenarioPage,{face,level:'A1',correction}))
      assert.equal(page.split('class="fd-reading-scene"').length-1,1,title)
      assert.ok(page.includes(src) && page.includes(alt),title)
      assert.equal(page.includes('fd-key'),correction,title)
    }
  }
  assert.equal(originals.size,units.length*25)
  assert.equal(files.size,units.length*25)
})

test('CE A1.9 · les choix illustrés distinguent la carte d’étudiant, la cour et le matériel',()=>{
  const checks=[
    ['inscription','Le retrait après le cours','Une carte d’étudiant','carte-etudiant.webp'],
    ['campus','Une salle pour voter','La cour','cour-ecole.webp'],
    ['materiel','Les écouteurs du laboratoire','Des écouteurs','écouteurs.webp'],
    ['devoirs','La panne avant l’envoi','Une clé USB','clé-usb.webp'],
  ]
  for(const [unit,title,word,file] of checks){
    const [prompt,,...options]=illustratedReadings[unit].find(row=>row[0]===title)[3]
    const choices=a1Choices(prompt,options.map((text,i)=>({text,correct:i===0})))
    assert.equal(choices.find(c=>c.text===word)?.image.split('/').pop(),file,title)
  }
})

test('CE A1.8 · les boutons du sous-sol et du premier étage restent distincts',()=>{
  const {question}=get('fle/comprehension/questions')
  const {choices}=question(['Quel étage ?', '−1','0','1','-1'],'')
  assert.deepEqual(choices.map(c=>c.text).sort(),['0','1','−1'])
  const cards=a1Choices('Quel étage ?',choices)
  assert.equal(new Set(cards.map(c=>c.image)).size,3)
  assert.match(cards.find(c=>c.correct).image,/moins-1\.webp$/)
})

test('CE A1.3 · 16 coiffures pour 10 questions, selon le sens de chaque choix',()=>{
  const {coiffuresA1}=require('../docs/grammaire/illustrations-fle.json')
  const hashes=new Set()
  let count=0
  for(const row of illustratedReadings.portrait) for(const [prompt,,...values] of row.slice(3)){
    const choices=a1Choices(prompt,values.map((text,i)=>({text,correct:i===0})))
    const photos=choices.filter(c=>c.image.includes('/coiffure-'))
    if(!photos.length) continue
    assert.equal(photos.length,3,prompt)
    assert.match(prompt,/cheveux|coiff|longueur/,prompt)
    count++
    for(const {image} of photos){
      const name=require('node:path').basename(image,'.webp')
      assert.match(coiffuresA1[name],/^[a-f0-9]{64}$/,name)
      hashes.add(coiffuresA1[name])
    }
  }
  assert.equal(count,10)
  assert.equal(hashes.size,16)
  for(const [title,,,easy,,advanced] of writingBank('portrait')){
    for(const task of [easy,advanced]) assert.ok(task.split('?').length>=3,title)
  }
})

test('CE A1.4 · cadrans précis et affichages numériques',()=>{
  const {ScenarioPage}=get('fle/scenarios/ScenarioPage')
  const {createElement:h}=require('react')
  const {renderToStaticMarkup:html}=require('react-dom/server')
  const page=scenario=>html(h(ScenarioPage,{level:'A1',face:{part:'CE',unit:'heureInvitation',options:{scenario}}}))
  for(const [scenario,hours,minutes] of [[2,292.5,270],[3,217.5,90],[8,0,0],[10,0,0]]) {
    const svg=page(scenario).split('class="fd-reading-clock"')[1].split('</svg>')[0]
    assert.ok(svg.includes('stroke-width="7" transform="rotate('+hours+' 60 60)"'))
    assert.ok(svg.includes('stroke-width="3" transform="rotate('+minutes+' 60 60)"'))
  }
  for(const [scenario,time] of [[15,'12:30'],[16,'20:30'],[19,'05:10'],[23,'17:55']])
    assert.ok(page(scenario).includes('>'+time+'</time>'))
})
