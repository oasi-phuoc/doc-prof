// Une mission à la fois. Les PNG sont conservés hors du dossier public.
const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const { existsSync, readFileSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')
const { root, load } = require('./gattegno-loader.cjs')
const { titles, withoutArt } = load(root+'/src/fle/fide/catalogue')
const [id, directory] = process.argv.slice(2)
const slots = ['1','2','3','4','a','b','c','transfert']

if (!id) {
  console.log(withoutArt.size+' missions à illustrer · '+withoutArt.size*slots.length+' images')
  for (const key of withoutArt) console.log(key+' · '+titles[key])
  process.exit(0)
}
assert.ok(withoutArt.has(id),'Mission inconnue ou déjà illustrée')
assert.ok(directory,'Indiquez le dossier des huit PNG vérifiés')
const { scenarios } = load(root+'/src/fle/fide/parcours')
const registryPath = root+'/docs/grammaire/illustrations-fle.json'
const cataloguePath = root+'/docs/mises-en-situation.md'
const listPath = root+'/src/fle/fide/illustrated.json'
const registry = require(registryPath)
const hashes = registry['situations'+scenarios[id].level] ??= {}
const used = new Set(Object.entries(registry).filter(([key])=>key.startsWith('situations'))
  .flatMap(([,hashes])=>Object.values(hashes)))
const catalogue = readFileSync(cataloguePath,'utf8')
const entry = '| '+titles[id]+' | Texte prêt |'
assert.equal(catalogue.split(entry).length,2,'Ligne de catalogue absente ou ambiguë')

// Aucune modification du projet tant que les huit originaux ne sont pas valides.
const images = slots.map(slot=>{
  const name = id+'-'+slot
  const file = join(directory,name+'.png')
  const output = root+'/public/lib/images/fle/fide/'+name+'.webp'
  assert.ok(!existsSync(output) && !hashes[name],'Visuel existant · '+name)
  const input = readFileSync(file)
  const hash = createHash('sha256').update(input).digest('hex')
  assert.ok(!used.has(hash),'Original déjà utilisé · '+name)
  used.add(hash)
  const square = 'abc'.includes(slot)
  const [format,w,h,opaque] = execFileSync('identify',['-format','%m %w %h %[opaque]','png:-'],{input,encoding:'utf8'}).trim().split(' ')
  assert.ok(format==='PNG' && opaque.toLowerCase()==='true' && h>=640,name+' · PNG avec décor attendu')
  assert.ok(square ? w===h : Math.abs(w/h-4/3)<0.005,name+' · dimensions '+w+'×'+h)
  hashes[name]=hash
  const webp = execFileSync('convert',['png:-','-resize',square?'640x640>':'1448x1086>','-strip','-quality','88','webp:-'],{input,maxBuffer:5*1024*1024})
  return {output,webp}
})
for (const {output,webp} of images) writeFileSync(output,webp,{flag:'wx'})
const json = value=>JSON.stringify(value,null,2)+'\n'
writeFileSync(registryPath,json(registry))
writeFileSync(cataloguePath,catalogue.replace(entry,()=>'| '+titles[id]+' | Disponible |'))
writeFileSync(listPath,json([...require(listPath),id]))
console.log(titles[id]+' · '+images.length+' images intégrées')
