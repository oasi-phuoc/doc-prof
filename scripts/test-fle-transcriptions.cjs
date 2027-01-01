const {test}=require('node:test')
const assert=require('node:assert/strict')
const {root,load}=require('./gattegno-loader.cjs')
const get=name=>load(root+'/src/'+name)
const {scripts,supports,supportCO}=get('fle/co/banque')
const {tracks}=get('fle/dossier/ecoutes')
const {comprehension}=get('fle/vocabulaire/groupe')
const removed=require('../src/fle/co/retraits.json')
const {dossierPool}=get('fle/comprehension/dossier')
const {Dossier}=get('fle/dossier/Dossier')
const {Reglages}=get('fle/dossier/Reglages')
const {courses}=get('grammaire/theory/fle/course')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const render=(component,props)=>renderToStaticMarkup(createElement(component,props))

test('CO · les banques A1 et A2 ont des titres uniques et des réponses distinctes',()=>{
  assert.deepEqual(Object.keys(scripts).sort(),[...Object.keys(tracks),'salutations','caractere','descriptionLieu','mois'].sort())
  const titles=new Set()
  const identifiers=new Set()
  const seen=new Set()
  const a1=new Set()
  for (const file of require('node:fs').readdirSync(root+'/src/fle/co').filter(f=>f.startsWith('a1-'))) {
    for(const u of Object.keys(require('../src/fle/co/'+file))) a1.add(u)
  }
  const words=t=>' '+t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' '
  for(const [unit,bank] of Object.entries(scripts)) {
    if (Object.hasOwn(tracks,unit)) assert.ok(bank.length>=10,unit)
    else assert.ok(bank.length>0,unit)
    assert.equal(new Set(bank.map(s=>s.titre)).size,bank.length,unit)
    if (bank.length>=10) assert.ok(bank.some(s=>s.type==='Dialogue')&&bank.some(s=>s.type!=='Dialogue'),unit)
    const list=supports[unit]
    assert.equal(list.filter(a=>a.script).length,bank.length,unit)
    for(const [i,item] of list.entries()){
      const t=supportCO(unit,i)
      const pool=dossierPool(null,{unit,part:'CO',options:{track:i}})
      assert.equal(new Set(pool.questions.map(q=>q.prompt)).size,pool.questions.length,t.title)
      const answers=pool.questions.map(q=>words(q.answer).trim()
        .replace(/^(?:(?:à|au|aux|du|de|dans|sur|avec|en|sa|son|ses|mon|ma|mes|le|la|les|des|un|une|l) )+/,''))
      assert.equal(new Set(answers).size,answers.length,t.title+' · '+answers.join(' / '))
      assert.equal(pool.defaults.length,pool.questions.length)
      if(!item.script){
        assert.ok(!Object.hasOwn(removed,comprehension(t.src).code),unit)
        assert.equal(t.src,tracks[unit][i][1])
        continue
      }
      assert.ok(!titles.has(words(t.title)),t.title)
      titles.add(words(t.title))
      assert.ok(!identifiers.has(t.id),t.id)
      identifiers.add(t.id)
      assert.ok(!seen.has(t.transcription),t.title)
      seen.add(t.transcription)
      assert.doesNotMatch(t.transcription,/undefined|\[object|\{\{|\.\.\. à compléter/)
      if(a1.has(unit)) for (const [prompt,answer,...choices] of t.script.questions) {
        // Une réponse libre peut reformuler un passage (mon frère → son frère).
        if(!choices.length || !Object.hasOwn(tracks,unit)) continue
        assert.ok(words(t.transcription).includes(words(answer)), t.title+' · '+prompt+' → '+answer)
      }
      if(t.script.type==='Dialogue'){
        const lines=t.transcription.split('\n')
        assert.ok(lines.length>=(Object.hasOwn(tracks,unit)?6:5)&&lines.length<=12&&lines.every(l=>l.startsWith('— ')),t.title)
      }
      assert.equal(pool.key,t.id)
      assert.ok(pool.questions.length>=5,t.title)
      assert.ok(pool.questions.every(q=>q.answer.trim()),t.title)
    }
  }
})

// Nombre de manuscrits historiques avant l’ajout des nouvelles séries de QCM.
const firstQcm={
  salutations:0, identite:10, nationalites:10, metiers:10,
  descriptionLieu:1, portrait:10, caractere:1,
  dateInvitation:10, mois:0, saisons:10, heureInvitation:10,
  'a1-l03':10, buffet:10,
  adresse:10, logements:10, 'a1-l04':10,
  'a1-l05':10, reparateurs:10, pannes:10,
  'a1-l06':10, qualites:10, voisinage:10, animaux:10, vieClasse:10,
  'a1-l07':10, campus:10, materiel:10, devoirs:10, inscription:10,
  tempsJournee:10, rituels:10, 'a1-l08':10, troisRepas:10, quotidien:10, outilsBureau:10, entreprise:10, 'a1-l09':10, 'a1-l10':10, cadeaux:10, couleurs:10, accessoires:10, matieres:10, tenue:10,
  'a1-l11':10, boissons:10, marche:10, 'a1-l12':10, viennoiseries:10, patisseries:10, recette:10, monCorps:10, monVisage:10, 'a1-l13':10, consultation:10, symptomes:10, soignants:10, centres:10, 'a1-l14':10, medicaments:10, soins:10, blessures:10, garde:10, 'a1-l15':10, itineraire:10, lieuxVille:10, 'a1-l16':10, billets:10, voiture:10, autocar:10, 'a1-l17':10, bagages:10, formalites:10, 'a1-l18':10, pension:10, chambre:10, paysages:10,
  meteo:10, 'a1-l19':10, 'a1-l20':10, musees:10, lieuxCulturels:10, artistes:10,
}

test('CO A1.1 à A1.24 · dix écoutes par genre après dédoublonnage',()=>{
  const {documentsFor,listeningOrder}=get('fle/co/media')
  for (const unit of [...Object.keys(firstQcm),'a1-l02','etatCivil','parente']) {
    const bank=documentsFor(unit)
    const genres=listeningOrder(unit).map(i=>bank[i].genre)
    for(const genre of ['Dialogue','Annonce','Présentation et récit','Émission de radio','Publicité','Message vocal','Consignes'])
      assert.ok(genres.filter(g=>g===genre).length>=10,unit+' · '+genre)
    assert.ok(scripts[unit].every(s=>s.src && require('node:fs').existsSync(root+'/public'+s.src)),unit)
  }
})

test('CO A1 · les nouveaux documents donnent trois choix et seule la réponse entendue est correcte',()=>{
  const {documentsFor,listeningOrder}=get('fle/co/media')
  const normalize=s=>' '+s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' '
  for (const [unit,first] of Object.entries(firstQcm)) {
    const bank=documentsFor(unit)
    const indices=new Map(listeningOrder(unit).map(i=>[bank[i].src,i]))
    for (const script of scripts[unit].slice(first)) {
      const track=indices.get(script.src)
      assert.ok(track!=null,script.titre)
      const pool=dossierPool(null,{unit,part:'CO',options:{coMode:'document',track,draw:42}})
      const heard=normalize(script.texte)
      assert.equal(pool.questions.length,script.questions.length,script.titre)
      if (['portrait','dateInvitation','mois','saisons','adresse','logements','a1-l04','a1-l05','reparateurs','pannes'].includes(unit)) {
        assert.ok(pool.questions.some(q=>q.images),script.titre)
      }
      if (unit==='heureInvitation') {
        assert.ok(pool.questions.some(q=>q.images?.every(c=>c.image.includes('/heure-horloge/'))),script.titre)
      }
      for (const [i,q] of pool.questions.entries()) {
        const [prompt,answer]=script.questions[i]
        if(q.images) {
          assert.equal(new Set(q.images.map(c=>c.image)).size,3,prompt)
          // Les options d’un ancien QCM illustré peuvent avoir un ordre propre.
          const answers=choices=>new Map(choices.map(c=>[c.text,c.correct]))
          assert.deepEqual(answers(q.images),answers(q.choices),prompt)
          for(const c of q.images) assert.ok(require('node:fs').existsSync(root+'/public'+c.image),c.image)
        }
        assert.deepEqual([q.prompt,q.answer],[prompt,answer],script.titre)
        assert.equal(new Set(q.choices.map(c=>normalize(c.text))).size,3,prompt)
        assert.deepEqual(q.choices.filter(c=>c.correct).map(c=>c.text),[answer],prompt)
        assert.deepEqual(q.choices.filter(c=>heard.includes(normalize(c.text))).map(c=>c.text),[answer],prompt)
      }
    }
  }
})

test('CO · le dialogue de Noël donne les liens de parenté et conserve les questions après la cinquième',()=>{
  const unit='a1-l02'
  const track=supports[unit].findIndex(t=>t.title==='Un cadeau pour Noël')
  assert.ok(track>=0)
  const face={unit,part:'CO',index:0,options:{part:'CO',track}}
  const pool=dossierPool(null,face)
  const {picked}=get('fle/comprehension/questions')
  assert.equal(picked(pool).length,10)
  assert.deepEqual(picked(pool,{key:pool.key,ids:[8,1,9]}),[8,1,9])
  assert.equal(pool.questions[0].answer,'Grand-père')
  assert.match(supportCO(unit,track).transcription,/^— Grand-père, je voudrais un cadeau pour Noël/)
  const lesson=courses.find(c=>c.id==='a1-l02')
  const html=render(Dossier,{lesson,face,correction:false})
  assert.ok(html.includes(pool.questions[9].prompt))
  assert.ok(!html.includes('Les gobelets'))
  assert.match(render(Dossier,{lesson,face,correction:true}),/Les gobelets/)
})

test('CO · l’enseignant accède au texte, la fiche élève ne révèle ni le texte ni un faux lecteur',()=>{
  const lesson=courses.find(c=>c.id==='a1-l01')
  const unit='metiers',options={part:'CO',track:0},face={unit,part:'CO',index:0,options}
  const support=supportCO(unit,0)
  const sheet=render(Dossier,{lesson,face,correction:false})
  assert.ok(support.src)
  assert.match(sheet,/audio-fle=document\.[0-9]+/)
  assert.ok(sheet.includes(support.title))
  assert.doesNotMatch(sheet,/Audio à enregistrer|roue de mon vélo/)
  const settings=render(Reglages,{lesson,unit,options,update:()=>{}})
  assert.match(settings,/roue de mon vélo/)
  assert.match(settings,/<audio/)
  assert.match(render(Dossier,{lesson,face:{...face,unit:'identite'},correction:false}),/audio-fle=co\.001/)
})

test('CO A1.3 · le portrait se travaille en réponse libre, en QCM et avec les images du parcours',()=>{
  const unit='portrait'
  const forms=scripts[unit].map(s=>s.type)
  assert.equal(forms.filter(form=>form==='Dialogue').length,5)
  for(const form of ['Annonce','Message','Monologue','Consigne','Publicité']) assert.ok(forms.includes(form),form)
  const normalize=s=>' '+s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' '
  const seen=new Set()
  for(const [track,item] of supports[unit].entries()){
    const audio=supportCO(unit,track)
    const text=normalize(audio.transcription)
    const pool=dossierPool(null,{unit,part:'CO',options:{track}})
    if(track===0) assert.equal(comprehension(audio.src).code,'co.015')
    if(item.script && !item.script.src) assert.equal(audio.src,undefined)
    assert.ok(pool.questions.some(q=>q.images),audio.title)
    for (const q of pool.questions) {
      assert.equal(q.choices.length,3,q.prompt)
      assert.deepEqual(q.choices.filter(c=>c.correct).map(c=>c.text),[q.answer],q.prompt)
      assert.deepEqual(q.choices.filter(c=>text.includes(normalize(c.text))).map(c=>c.text),[q.answer],audio.title+' · '+q.prompt)
      if(!q.images)continue
      assert.equal(new Set(q.images.map(c=>c.image)).size,3,q.prompt)
      assert.deepEqual(q.images.map(c=>[c.text,c.correct]),q.choices.map(c=>[c.text,c.correct]))
      for(const choice of q.images) {
        assert.ok(require('node:fs').existsSync(root+'/public'+choice.image),choice.image)
        if(choice.image.includes('/coiffure-'))seen.add(choice.image)
      }
    }
  }
  assert.ok(seen.size>=10,'Comparer des coiffures sur des portraits différents')
})

function checkListeningQuestions(units,expected) {
  const normalize=s=>' '+s.toLowerCase().replace(/(\d)\s*h(?=\d|\b)/g,'$1 h ').replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' '
  const codes=[]
  for(const unit of units) {
    for(const [track,item] of supports[unit].entries()){
      const audio=supportCO(unit,track)
      if(!item.script) codes.push(comprehension(audio.src).code)
      const heard=normalize(audio.transcription)
      const pool=dossierPool(null,{unit,part:'CO',options:{track}})
      assert.ok(pool.questions.some(q=>q.images),audio.title)
      for(const q of pool.questions) {
        assert.equal(q.choices.length,3,q.prompt)
        assert.deepEqual(q.choices.filter(c=>c.correct).map(c=>c.text),[q.answer],q.prompt)
        assert.deepEqual(q.choices.filter(c=>heard.includes(normalize(c.text))).map(c=>c.text),[q.answer],q.prompt)
        if(!q.images)continue
        assert.equal(new Set(q.images.map(c=>c.image)).size,3,q.prompt)
        assert.deepEqual(q.images.map(c=>[c.text,c.correct]),q.choices.map(c=>[c.text,c.correct]))
        for(const c of q.images) assert.ok(require('node:fs').existsSync(root+'/public'+c.image),c.image)
      }
    }
  }
  assert.deepEqual(codes,expected)
}

test('CO A1.4 · six pistes TCF, réponses entendues et images associées au libellé',()=>{
  checkListeningQuestions(['dateInvitation','mois','saisons','heureInvitation'],['co.016','co.017','co.018','co.019','co.020','co.021'])
})

test('CO A1.4 · les aiguilles indiquent les quarts et les demies, sans confondre heure et durée',()=>{
  const {timeChoices}=get('fle/co/temps')
  const {question}=get('fle/comprehension/questions')
  const quiz=(...labels)=>timeChoices(question(['Quelle heure est-il ?',...labels],''))
  const labels=['Sept heures moins le quart','Midi et demi','Trois heures moins dix']
  const q=quiz(...labels)
  assert.deepEqual(labels.map(label=>q.images.find(c=>c.text===label).image.split('/').pop()),
    ['six-heures-quarante-cinq.webp','midi-trente.webp','deux-heures-cinquante.webp'])
  assert.equal(quiz('Six heures quarante-cinq','18 h 45','Sept heures').images,undefined)
  assert.equal(timeChoices(question(['Combien de temps dure le trajet ?','Deux heures','Trois heures','Quatre heures'],'')).images,undefined)
})

test('CO A1.5 · les deux dossiers proposent les six formats et un QCM corrigé pour chaque question',()=>{
  const types=new Set()
  for(const unit of ['a1-l03','buffet']){
    const formats=new Set()
    for(const [track,item] of supports[unit].entries()){
      if(!item.script) continue
      const {type,questions}=item.script
      types.add(type)
      formats.add(type)
      const pool=dossierPool(null,{unit,part:'CO',options:{track}})
      for(const [i,q] of pool.questions.entries()){
        const [prompt,answer,...others]=questions[i]
        assert.equal(q.choices.length,3,prompt)
        assert.deepEqual(q.choices.filter(c=>c.correct).map(c=>c.text),[answer],prompt)
        assert.deepEqual(q.choices.filter(c=>!c.correct).map(c=>c.text).sort(),others.sort(),prompt)
      }
    }
    for(const type of ['Dialogue','Monologue','Annonce','Message','Publicité']) assert.ok(formats.has(type),unit+' · '+type)
  }
  assert.ok(types.has('Consigne'))
})

test('CO A1.4, A1.6, A1.7, A1.10 à A1.14 · cinq dialogues et cinq écoutes à une voix par sous-thème, avec des QCM sans ambiguïté',()=>{
  const normalize = s=>' '+s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' '
  for (const unit of [
    'dateInvitation','saisons','heureInvitation',
    'adresse','logements','a1-l04',
    'a1-l05','reparateurs','pannes',
    'tempsJournee','rituels','a1-l08','troisRepas','quotidien',
    'outilsBureau','a1-l09','entreprise',
    'a1-l10','cadeaux','couleurs','accessoires','matieres','tenue',
    'a1-l11','boissons','marche',
    'a1-l12','viennoiseries','patisseries','recette',
  ]) {
    const types=scripts[unit].map(s=>s.type)
    assert.equal(types.filter(type=>type==='Dialogue').length,5,unit)
    for(const type of ['Monologue','Consigne','Message','Publicité','Annonce'])assert.ok(types.includes(type),unit+' · '+type)
    for (const [track,{script}] of supports[unit].entries()) {
      if(!script)continue
      const pool=dossierPool(null,{unit,part:'CO',options:{track}})
      const heard=normalize(script.texte)
      for(const {prompt,answer,choices} of pool.questions){
        assert.equal(choices.length,3,prompt)
        assert.deepEqual(choices.filter(c=>c.correct).map(c=>c.text),[answer],prompt)
        assert.deepEqual(choices.filter(c=>heard.includes(normalize(c.text))).map(c=>c.text),[answer],script.titre+' · '+prompt)
      }
    }
  }
})

test('CO A1.7 · les images suivent les trois propositions et les cadrans montrent des heures distinctes',()=>{
  const {householdChoices}=get('fle/co/maison')
  const {question}=get('fle/comprehension/questions')
  const appareils=question(['Quel appareil ?','Un aspirateur','Le four','La bouilloire'],'')
  assert.equal(householdChoices('salutations',appareils),appareils)
  const trio=householdChoices('a1-l05',appareils)
  assert.match(trio.images.find(c=>c.correct).image,/aspirateur\.webp$/)
  const trajet=householdChoices('reparateurs',question(['Comment se déplace-t-il ?','À vélo','En voiture','En train'],''))
  assert.match(trajet.images.find(c=>c.text==='En train').image,/a2-mot-train\.webp$/)
  const ecran=householdChoices('reparateurs',question(['Que remplace-t-il ?','L’écran','La batterie','La carte'],''))
  assert.equal(ecran.images,undefined)
  const famille=householdChoices('adresse',question(['Qui appelle Sami ?','Sœur','Mère','Tante'],''))
  assert.equal(famille.images,undefined)
  const heure=(prompt,choices)=>householdChoices('pannes',question([prompt,...choices],'')).images
  assert.equal(heure('À quelle heure ?', ['Huit heures','Vingt heures','Midi']),undefined)
  assert.equal(heure('Combien de temps ?', ['Une heure','Deux heures','Trois heures']),undefined)
  assert.equal(heure('À quelle heure ?', ['Huit heures','Dix heures','Midi']).length,3)
  checkListeningQuestions(['a1-l05','reparateurs','pannes'],['co.032','co.033','co.034','co.036','co.037'])
})
