const {test} = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const {createHash} = require('node:crypto')
const {root,load} = require('./gattegno-loader.cjs')
const get = name => load(root+'/src/fle/'+name)
const {plannedIllustrations} = get('lectures/a1/index')
const {lectures, readingFormats} = get('lectures/bank')
const {scenePool} = get('comprehension/scenarios')
const {picked} = get('comprehension/questions')
const {FleQuestions} = get('comprehension/QuestionList')
const {FleForms} = get('comprehension/forms')
const {createElement} = require('react')
const {renderToStaticMarkup} = require('react-dom/server')

const fingerprints = new Map()
function fingerprint(url,label) {
  assert.match(url??'',/^\/lib\/images\/.+\.webp$/i,label)
  if(!fingerprints.has(url)) {
    const image=fs.readFileSync(root+'/public'+url)
    assert.equal(image.toString('ascii',0,4),'RIFF',label)
    assert.equal(image.toString('ascii',8,12),'WEBP',label)
    if(url.startsWith('/lib/images/grammaire/fle/lectures/a1/')) {
      assert.equal(image.toString('ascii',12,16),'VP8X',label)
      assert.ok(image[20]&0x10,'Fond transparent attendu pour '+label)
    }
    fingerprints.set(url,createHash('sha256').update(image).digest('hex'))
  }
  return fingerprints.get(url)
}

// Une substitution de prénoms et de chiffres ne doit pas créer une nouvelle lecture.
function groups(text) {
  const words = text.replace(/\d+/g,'0').replace(/\p{Lu}\p{Ll}+/gu,'X').match(/[\p{L}0]+/gu)
  return new Set(words.slice(3).map((_,i)=>words.slice(i,i+4).join(' ')))
}
function similarity(a,b) {
  let n = 0
  for (const term of a) if (b.has(term)) n++
  return n / Math.min(a.size,b.size)
}

for (const [unit,bank] of Object.entries(lectures)) {
  const plans = plannedIllustrations(unit)
  const modes = readingFormats(unit)
  test(unit+' · 25 situations, 50 documents, '+modes.length+' formats par question',()=>{
    assert.deepEqual(modes,plans ? ['qcm_texte','lignes'] : ['qcm_texte','qcm_image','lignes'])
    if(plans) {
      assert.equal(plans.length,bank.length)
      assert.equal(new Set(plans.map(p=>p.description)).size,bank.length)
    }
    assert.equal(bank.length,25)
    assert.equal(new Set(bank.map(d=>d[0])).size,25)
    const prompts = bank.flatMap(d=>d.slice(3).map(([q])=>q))
    assert.equal(new Set(prompts).size,prompts.length,'Question répétée dans '+unit)
    const texts = []
    for (const [index,[title,easy,hard]] of bank.entries()) {
      if(plans) {
        assert.equal(plans[index].lecture[0],title)
        assert.ok(plans[index].description.trim().length > 60,title)
      }
      assert.ok(hard.length>easy.length && !hard.startsWith(easy),title)
      for(const advanced of [false,true]) {
        const doc = groups(advanced?hard:easy)
        for (const [other,set] of texts) {
          const score = similarity(set,doc)
          assert.ok(score<(other === title ? .55 : .22),[other,title,score].join(' · '))
        }
        texts.push([title,doc])
        const pool = scenePool(unit,index,advanced)
        assert.equal(pool.questions.length,advanced?7:5,title)
        assert.equal(picked(pool).length,5)
        assert.equal(new Set(pool.questions.map(q=>q.prompt)).size,pool.questions.length,title)
        for (const {prompt,choices,images,answer} of pool.questions) {
          const what = title+' · '+prompt
          assert.ok(answer && !answer.includes('~'),what)
          assert.equal(choices.length,3,what)
          assert.equal(choices.filter(c=>c.correct).length,1,what)
          if(plans) {
            assert.equal(images,undefined,what)
            continue
          }
          assert.equal(new Set(images.map(c=>c.image)).size,3,what)
          assert.deepEqual(choices.map(c=>c.correct),images.map(c=>c.correct))
          assert.deepEqual(choices.map(c=>c.text),images.map(c=>c.text),what)
          const hashes=images.map(c=>fingerprint(c.image,what+' · '+c.text))
          assert.equal(new Set(hashes).size,3,what)
        }
        const ids = pool.questions.map((_,i)=>i)
        for(const mode of modes) for(const correction of [false,true]) {
          const html = renderToStaticMarkup(createElement(FleForms.Provider,{value:{modes:ids.map(()=>mode),start:0}},
            createElement(FleQuestions,{pool,order:ids,correction})))
          assert.equal(html.split('data-format="'+mode+'"').length-1,ids.length)
          assert.equal(html.split('<img ').length-1,mode==='qcm_image'?ids.length*3:0)
          assert.equal(html.split('fd-key').length-1,correction?ids.length:0)
        }
      }
    }
  })
}
