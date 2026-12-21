const assert = require('node:assert/strict')
const fs = require('node:fs')
const {createHash} = require('node:crypto')
const {root,load} = require('./gattegno-loader.cjs')
const { libelleMot } = load(root + '/src/fle/vocabulaire/articles')
const {courses} = load(root+'/src/grammaire/theory/fle/course')
const {fleTypes} = load(root+'/src/fle/catalog')
const {plan,unitFor,unitTitles,vocabulary,wordBank,chapter} = load(root+'/src/fle/dossier/parcours')
const {dossierPages,editDossier,stepId,redrawDossier,ordered} = load(root+'/src/fle/dossier/worksheet')
const {objectives} = load(root+'/src/fle/entrainement/plan')
const {describe} = load(root+'/src/fle/entrainement/lexique')
const {presets} = load(root+'/src/fle/entrainement/catalogue')
const React = require('react')
const {renderToStaticMarkup} = require('react-dom/server')
const {Dossier} = load(root+'/src/fle/dossier/Dossier')

const ids = steps => [...new Set(steps.flatMap(s => s.session.tasks.map(t => t.id)))]
const range = a => Math.min(...a) === Math.max(...a) ? a[0] : Math.min(...a)+'–'+Math.max(...a)
function verify(level, target) {
  assert.ok(['A1','A2'].includes(level), 'Préciser A1 ou A2')
  const checked = new Set()
  const coverage = new Set()
  for (const l of courses.filter(l => l.level === level && (!target || l.n===target))) {
    const topic = 'fle-'+l.id
    const units = unitTitles(topic)
    const short = [], full = []
    for (const [unit] of units) {
      const activity = fleTypes.find(t => t.topic===topic && unitFor(t)===unit)
      assert.ok(activity,unit)
      checked.add(unit)
      const goal = objectives.get(unit)
      assert.ok(goal?.goal,unit)
      if (level === 'A2') {
        assert.equal(chapter(unit).exercises.length,5,unit)
        assert.equal(new Set(chapter(unit).phrases.map(([q]) => q)).size,4,unit)
      }
      assert.equal(goal.changes.length,2)
      assert.ok(goal.changes.every(([a,b,c]) => a && b && c && a!==c))
      assert.ok(chapter(unit).exercises.every(([p,a,b]) => p.split('…').length===2 && a && b && a!==b))
      const bank = wordBank(l,unit)
      const initial = vocabulary(l,unit)
      assert.equal(initial.length,15,unit)
      assert.equal(new Set(initial.map(w => w.image)).size,15,unit)
      assert.equal(new Set(bank.map(w => w.word)).size,bank.length,unit)
      assert.deepEqual(initial,bank.slice(0,15),unit)
      const pictures = new Set()
      for (const {word,image} of bank) {
        assert.match(image,/\.webp$/,unit+' · '+word)
        const bytes = fs.readFileSync(root+'/public'+image)
        assert.equal(bytes.toString('ascii',8,12),'WEBP',image)
        const hash = createHash('sha256').update(bytes).digest('hex')
        assert.ok(!pictures.has(hash),unit+' · illustration déjà utilisée pour un autre mot · '+word)
        pictures.add(hash)
      }
      assert.ok(bank.length>=15,unit)
      for (const w of bank.map(describe)) {
        assert.ok(w.gloss && w.phrase?.split('~').length===2,unit+' · '+w.label)
        if (w.parts.length) assert.equal(w.parts.join(''),w.bare.replaceAll(' ',''))
        assert.ok(w.audio,unit+' · '+w.label)
        if (level === 'A2') {
          assert.ok(w.audio,unit+' · '+w.label)
          assert.equal(w.prefix+w.bare,w.label)
          assert.equal(w.definite+w.bare,w.word)
        }
        if (w.audio) assert.ok(fs.existsSync(root+'/public'+w.audio),w.audio)
      }
      const render = part => renderToStaticMarkup(React.createElement(Dossier,{
        lesson:l, correction:false, face:{...plan(l,unit,{part})[0],unit,options:{part}},
      }))
      const lexicon = render('lexique')
      assert.equal((lexicon.match(/<audio /g) ?? []).length,1,unit)
      assert.ok(lexicon.includes('/?audio-fle='+unit+'.'),unit)
      assert.doesNotMatch(lexicon,/<figure>[^]*?fle-listen/)
      for (const w of initial) assert.ok(lexicon.includes(libelleMot(w.word)) && lexicon.includes(w.image),unit+' · '+w.word)
      // Contrôler aussi les pages ajoutées quand on dépasse les quinze mots de départ.
      for (const part of ['lexique','vocabulaire']) {
        const options = {part,words:bank}
        const sheets = plan(l,unit,options).filter(s => !s.map && !s.practice)
        const html = sheets.map(step => renderToStaticMarkup(React.createElement(Dossier,{
          lesson:l, correction:false, face:{...step,unit,options},
        }))).join('')
        const sources = [...html.matchAll(/<img [^>]*src="([^"]+)"/g)].map(m => m[1])
        assert.deepEqual(sources.sort(),bank.map(w => w.image).sort(),unit+' · '+part)
        if (part==='vocabulaire') for (const w of bank) {
          if (w.clue) assert.ok(html.includes(w.clue),unit+' · '+w.word)
        }
      }
      assert.match(render('CO'),/fle-listen/)
      for (const subject of ['vocabulaire','grammaire']) {
        const options = {part:subject,training:{subject}}
        const steps = plan(l,unit,options)
        const formats = ids(steps)
        if (level === 'A2' || subject === 'grammaire') assert.equal(new Set(steps.map(s => s.session.stage)).size,10,unit)
        assert.equal(new Set(steps.map(stepId)).size,steps.length)
        assert.ok(steps.every((s,i) => !i || s.session.stage>=steps[i-1].session.stage))
        if (subject==='grammaire') assert.equal(formats.length,17)
        else {
          short.push(formats.length)
          const all = ids(plan(l,unit,{...options,words:bank}))
          full.push(all.length)
          for (const id of all) coverage.add(id)
          assert.ok(formats.length >= (level === 'A2' ? 46 : 10),unit)
        }
        for (const preset of Object.keys(presets[subject])) {
          const selected = ids(plan(l,unit,{...options,training:{subject,preset}}))
          assert.ok(selected.length && selected.every(i=>formats.includes(i)))
          if (parseInt(preset)) assert.equal(selected.length,Math.min(parseInt(preset),formats.length))
        }
        const pages = dossierPages({topic,exerciseType:activity.id},l,unit,options)
        assert.equal(pages.length,steps.length)
        const first = pages[0].fleDossier
        const after = editDossier([...pages,{topic:'autre'}],0,{...first,training:{subject,ids:[formats[0]]}})
        assert.equal(after.pages.length,1 + steps.filter(s => s.session.tasks.some(t => t.id === formats[0])).length)
        assert.equal(after.pages.at(-1).topic,'autre')
        const fresh = redrawDossier(first,285,0)
        assert.notEqual(fresh.draw,first.draw)
        for (const step of steps) {
          for (const correction of [false,true]) {
            const face = {...step,unit,options:{...options,draw:7}}
            const markup = renderToStaticMarkup(React.createElement(Dossier,{lesson:l,face,correction}))
            assert.ok(markup.includes('<header><b>'+level+' · '),unit)
            assert.equal(markup.includes('Corrigé ·'),correction)
            if (subject==='grammaire') {
              for (const {id} of step.session.tasks) {
                if (id === 5 || id === 9) {
                  // En G05, le temps demandé peut être le seul indice qui permette de trancher.
                  const section = markup.split('data-format="'+id+'"')[1].split('</section>')[0]
                  for (const [prompt] of chapter(unit).exercises) {
                    const cue = prompt.match(/\([^()]+\)$/)?.[0]
                    if (cue) assert.equal(section.includes(cue),id === 5,unit+' · G0'+id+' · '+cue)
                  }
                }
                if (id !== 11 && id !== 12) continue
                const answer = ordered(goal.changes,face.options.draw)[id-11][2]
                assert.equal(markup.includes('<span class="ft-key">'+answer+'</span>'),correction,unit)
              }
            }
            assert.doesNotMatch(markup,/fle-listen|<audio|fle-codes|undefined|NaN|<img[^>]+src=""/)
            assert.equal((markup.match(/data-format=/g)||[]).length,step.session.tasks.length)
          }
        }
      }
    }
    console.log('| '+level+'.'+l.n+' · '+l.title+' | '+units.length+' | '+range(short)+' | '+range(full)+' |')
  }
  assert.ok(checked.size)
  if (!target) {
    assert.equal(checked.size,level === 'A1' ? 81 : 55)
    assert.equal(coverage.size,50)
    assert.equal(objectives.size,136)
  }
  if (level === 'A2') {
    for (const [word, parts] of [['le ballon','bal-lon'],['le médecin','mé-de-cin'],['le taxi','ta-xi'],['le mixeur','mi-xeur'],['le saxophone','sa-xo-phone']]) {
      assert.equal(describe({word}).parts.join('-'),parts,word)
    }
  }
  const custom = describe({word:'xylophone'})
  assert.ok(!custom.singular && !custom.pair && !custom.audio && !custom.definite)
}

module.exports = verify
if (require.main === module) verify(process.argv[2], Number(process.argv[3]))
