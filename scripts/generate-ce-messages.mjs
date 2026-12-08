#!/usr/bin/env node
import {normalizeEditorialBank,parseEditorialJson} from '../src/tcf/editorial-json.mjs'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const args = process.argv.slice(2)
const playwrightPackage = args[0] && !args[0].startsWith('--') ? args.shift() : 'playwright'
const { chromium } = await import(playwrightPackage)
const sante = args.includes('--sante')
const societe = args.includes('--societe')
const school = args.includes('--vie-scolaire')
const cfr = args.includes('--cfr')
const compactDomain = sante || societe || school || cfr
const verify = args.includes('--verify')
const force = args.includes('--force-render')
const only = new Set(args.filter(arg => !arg.startsWith('--')))
const domain = school ? 'vie-scolaire' : societe ? 'societe' : sante ? 'sante' : undefined
const outputDirectory = cfr ? '/lib/images/tcf/cfr-ce-art' : domain ? `/lib/images/${domain}/ce-documents` : '/lib/images/tcf/ce-art-generated'
const catalogPath = resolve(root, cfr ? 'src/tcf/content/ce-cfr-art.json' : domain ? `src/${domain}/ce-art.json` : 'src/tcf/content/ce-art.json')
const catalog = existsSync(catalogPath) ? parseEditorialJson(readFileSync(catalogPath, 'utf8')) : []

function healthDocumentGenre(exercise) {
  if (exercise.type_exercice === 'sms' || /\b(?:sms|message|rappel)\b/i.test(exercise.scene ?? '')) return 'whatsapp'
  if (exercise.type_exercice === 'email' || /courriel|^Objet\s*:/im.test(`${exercise.scene ?? ''}\n${exercise.support.texte}`)) return 'email'
  return 'affiche'
}

async function documentJobs() {
  if (cfr) {
    const { cfrNumberedDocuments, cfrReadingPair } = await server.ssrLoadModule('/src/tcf/cfr-ce-documents.ts')
    const source = normalizeEditorialBank(parseEditorialJson(readFileSync(resolve(root, 'src/tcf/content/a1-a2/ce.json'), 'utf8')))
    return source.flatMap(exercise => {
      const documents = cfrNumberedDocuments(exercise.support.texte)
      const genre = documents ? 'numbered' : exercise.type_exercice === 'sms' ? 'whatsapp'
        : exercise.type_exercice === 'email' ? 'email' : 'annonce'
      const parts = cfrReadingPair(exercise)?.map(part => ({ exercise: part.exercise, genre: 'annonce' })) ?? []
      return [{ exercise, genre, documents }, ...parts]
    })
  }
  if (school) {
    const { schoolReadingArtworkJobs } = await server.ssrLoadModule('/src/vie-scolaire/communication.ts')
    return schoolReadingArtworkJobs()
  }
  if (societe) {
    const { SOCIETE_UNITS } = await server.ssrLoadModule('/src/societe/parcours/index.ts')
    const { societeSupportBank } = await server.ssrLoadModule('/src/societe/communication-bank.ts')
    const { societyReadingGenre } = await server.ssrLoadModule('/src/societe/situations.ts')
    return SOCIETE_UNITS.flatMap(({ id }) => societeSupportBank(`societe-${id}-ce`).map(({ exercise }) => ({
      exercise, genre: societyReadingGenre(exercise),
    })))
  }
  if (sante) {
    const { SANTE_TOPICS, santeActivityByType } = await server.ssrLoadModule('/src/sante/catalog.ts')
    const { santeExerciseForType } = await server.ssrLoadModule('/src/sante/generate.ts')
    const { santeReadingsForTopic, santeReadingArtworkGenre } = await server.ssrLoadModule('/src/sante/reading.ts')
    const sources = new Map()
    for (const [type, activity] of santeActivityByType) {
      if (activity.exercise?.competence !== 'CE' && !type.includes('-ce-')) continue
      const ex = santeExerciseForType(type)
      if (ex?.competence === 'CE') sources.set(ex.id, ex)
    }
    for (const { id } of SANTE_TOPICS) {
      for (const exercise of santeReadingsForTopic(id)) sources.set(exercise.id, exercise)
    }
    return [...sources.values()].map(exercise => ({
      exercise,
      genre: santeReadingArtworkGenre(exercise.id) ?? healthDocumentGenre(exercise),
    }))
  }
  const source = normalizeEditorialBank(parseEditorialJson(readFileSync(resolve(root, 'src/tcf/content/a0-a1/ce.json'), 'utf8')))
  const formats = parseEditorialJson(readFileSync(resolve(root, 'src/tcf/content/ce-document-formats.json'), 'utf8'))
  return Object.entries(formats).filter(([, format]) => format.engine === 'document-render').map(([id, format]) => {
    const exercise = source.find(ex => ex.id === id)
    assert(exercise)
    return { exercise, genre: format.genre, documentLayout: format.documentLayout }
  })
}
const font=readFileSync(resolve(root,'scripts/assets/ce-font/URWGothic-Book.otf'))
const fontHash=createHash('sha256').update(font).digest('hex')
const fontCss=`@font-face{font-family:'TCF CE Gothic';src:url(data:font/otf;base64,${font.toString('base64')}) format('opentype');font-weight:400;font-style:normal}body,.ce-message-export,.ce-message-export *{font-family:'TCF CE Gothic',sans-serif!important}`
const temp=mkdtempSync(resolve(tmpdir(),'ce-messages-'))
const server=await createServer({root,server:{middlewareMode:true,hmr:false,ws:false},appType:'custom'})
const css=`*{box-sizing:border-box}body{margin:0;background:#fff;font-family:Arial,sans-serif;color:#222}.ce-message-export{width:1240px;height:1754px;padding:60px;display:flex;align-items:center;justify-content:center;background:#faf7ee}.ce-message-source{white-space:pre-wrap;font-size:28px;line-height:1.65;font-weight:400;text-align:left;overflow-wrap:anywhere}.ce-phone{width:800px;height:1600px;border:22px solid #24282a;border-radius:65px;background:#24282a;box-shadow:0 12px 25px #0002;position:relative;padding:10px 0}.ce-phone-camera{position:absolute;top:-8px;left:40%;width:20%;height:22px;border-radius:0 0 14px 14px;background:#24282a;z-index:1}.ce-phone-screen{height:100%;overflow:hidden;border-radius:34px;display:flex;flex-direction:column;background:#f3f0e7}.ce-phone-contact{padding:42px 34px 30px;background:#346c65;color:#fff;font-size:30px;font-weight:400}.ce-phone-conversation{flex:1;padding:40px 28px}.ce-phone-bubble{background:white;padding:26px 30px;border-radius:0 22px 22px 22px;box-shadow:0 1px 4px #0001}.ce-phone-input{display:flex;align-items:center;gap:20px;padding:20px 25px;background:#e9e9e5;font-size:28px;color:#346c65}.ce-phone-input div{flex:1;height:50px;border-radius:25px;background:white}.ce-email-window{width:1100px;min-height:1500px;max-height:1620px;border:1px solid #b9bdba;background:white;box-shadow:0 9px 22px #0001;border-radius:12px;overflow:hidden}.ce-email-toolbar{font-size:28px;font-weight:400;padding:25px 34px;background:#e8eeec;border-bottom:1px solid #cdd4d2}.ce-email-fields{display:grid;grid-template-columns:95px 1fr;gap:16px;margin:0;padding:30px 40px;border-bottom:1px solid #ddd;font-size:24px;line-height:1.4}.ce-email-fields dd{margin:0;overflow-wrap:anywhere}.ce-email-fields dt{color:#555;font-weight:400}.ce-email-text{padding:45px}.ce-letter-paper{width:1100px;height:1610px;padding:90px 75px;background:#fffef9;border:1px solid #ddd8c9;box-shadow:0 8px 20px #0001}.ce-letter-text{font-family:Georgia,serif;font-size:29px;line-height:1.75}`
const posterCss = `.ce-poster-paper{width:1100px;min-height:1500px;max-height:1620px;border:1px solid #b9bdba;background:white;box-shadow:0 9px 22px #0001;border-radius:12px;overflow:hidden}.ce-poster-title{background:#346c65;color:white;padding:48px 60px;font-size:44px;line-height:1.26}.ce-poster-text{padding:50px 60px;display:flow-root}.ce-poster-illustration{float:right;width:30%;height:220px;object-fit:contain;margin:0 0 12px 18px}`
const compactCss = `.ce-message-export{height:auto;padding-block:36px}.ce-phone,.ce-phone-screen,.ce-letter-paper{height:auto}.ce-phone-conversation{flex:none;padding-block:28px}.ce-email-window,.ce-poster-paper{min-height:0;max-height:none}`
const adCss = `.ce-ad-paper{border-color:#b35438;background:#fffaf2;border-bottom:16px solid #b35438}.ce-ad-paper .ce-poster-title{background:#a74128;color:white;border-bottom:8px solid #ecaf49;font-size:50px}.ce-ad-paper .ce-poster-text{color:#312419}`
const noticeCss = `.ce-notice-paper{border:5px solid #364f67;background:#f5f8fa}.ce-notice-paper .ce-poster-title{background:#364f67}.ce-annonce-paper .ce-poster-title{background:#edefe9;color:#233632;border-bottom:4px solid #799187}`
const postcardCss = `.ce-postcard-paper{border:10px solid #647c84;background:#fffef9}.ce-postcard-paper .ce-poster-title{background:none;color:#263d47;padding-bottom:24px;border-bottom:2px solid #c6d0d1}`
const numberedCss = `
 .ce-numbered-export{padding:4px;background:#fff}
 .ce-numbered-paper{width:100%;color:#222}
 .ce-numbered-title{margin:0 0 14px;font-size:32px;font-weight:700}
 .ce-numbered-intro{white-space:pre-wrap;font-size:26px}
 .ce-numbered-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
 .ce-numbered-card{border:2px solid #84978e;border-radius:11px;padding:12px 17px}
 .ce-numbered-card h2{color:#20594e;font-size:28px;margin:0 0 6px}
 .ce-numbered-card .ce-message-source{font-size:26px;line-height:1.34}
`
let browser
try{
 const {CeMessageImage}=await server.ssrLoadModule('/src/components/tcf/CeMessageImage.tsx')
 browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
 const page=await browser.newPage({viewport:{width:1240,height:1754},deviceScaleFactor:1})
 mkdirSync(resolve(root,`public${outputDirectory}`),{recursive:true})
 let exported=0,skipped=0
 for(const { exercise: ex, genre, documents, documentLayout: sourceLayout } of await documentJobs()){
  if(only.size&&!only.has(ex.id))continue
  const compact = compactDomain || sourceLayout === 'compact'
  const documentLayout = compact ? 'compact' : undefined
  const sourceKey=JSON.stringify({support:ex.support,scene:ex.scene,theme:ex.theme})
  const currentIndex = catalog.findIndex(art => art.id === ex.id)
  const current = catalog[currentIndex]
  const upToDate = current?.engine === 'document-render' && current.sourceKey === sourceKey && current.genre === genre &&
    current.fontHash === fontHash && current.documentLayout === documentLayout && existsSync(resolve(root, 'public'+current.src))
  if(!verify&&!force&&upToDate){skipped++;continue}
  const title = genre === 'sms' || (school || cfr) && genre === 'whatsapp' ? ex.support.expediteur || 'Message'
    : ex.type_exercice === 'sms' && societe ? ex.support.expediteur : ex.support.titre ?? (compact ? ex.scene : undefined)
  const imagePath = cfr && ex.support.image
  const illustration = imagePath ? `data:image/${imagePath.split('.').at(-1)};base64,${readFileSync(resolve(root,'public'+imagePath)).toString('base64')}` : undefined
  const html=renderToStaticMarkup(createElement(CeMessageImage,{exercise:ex,genre:genre||ex.type_exercice,title,illustration}))
  await page.setContent(`<style>${css}${posterCss}${adCss}${noticeCss}${postcardCss}${compact ? compactCss : ''}${numberedCss}${fontCss}</style>${html}`)
  await page.evaluate(()=>document.fonts.ready)
  assert(await page.evaluate(()=>document.fonts.check('28px "TCF CE Gothic"')))
  const body=page.locator('.ce-message-source')
  assert.equal(await page.locator('img').count(),illustration ? 1 : 0)
  if(illustration) assert(await page.locator('img').evaluate(img=>img.complete && img.naturalWidth>0))
  if(documents){
   assert.deepEqual(await body.allTextContents(),documents.cards.map(card=>card.text))
   assert.deepEqual(await page.locator('.ce-numbered-card h2').allTextContents(),documents.cards.map(card=>card.heading))
   assert.deepEqual(await page.locator('.ce-numbered-intro').allTextContents(), documents.intro ? [documents.intro] : [])
  }else{
   assert.equal(await body.textContent(),ex.support.texte)
   let fits=false
   for(const size of [28,27,26,25,24]){
   await body.evaluate((el,size)=>{el.style.fontSize=`${size}px`},size)
   fits=await body.evaluate(el=>{
    const box=el.closest('.ce-phone-conversation,.ce-email-window,.ce-letter-paper,.ce-poster-paper').getBoundingClientRect()
    const range=document.createRange();range.selectNodeContents(el)
    const text=range.getBoundingClientRect()
    return text.bottom<=box.bottom-25&&text.right<=box.right-25&&el.scrollHeight<=el.clientHeight+1
   })
    if(fits)break
   }
   assert(fits,`Le message ne tient pas sur son support : ${ex.id}`)
  }
  const height = Math.ceil(await page.locator('.ce-message-export').evaluate(el => el.getBoundingClientRect().height))
  if(verify){assert(upToDate&&current.width===1240&&current.height===height,`Image absente ou périmée : ${ex.id}`);skipped++;continue}
  const png=resolve(temp,'message.png'),out=resolve(root,`public${outputDirectory}/${ex.id}.webp`)
  await page.setViewportSize({width:1240,height})
  await page.screenshot({path:png})
  execFileSync('convert',['-limit','thread','1',png,'-quality','92',out])
  const artwork = {id:ex.id,label:ex.scene||ex.support.titre||ex.theme||'Message',src:`${outputDirectory}/${ex.id}.webp`,sourceKey,genre:genre,engine:'document-render',fontFamily:'URW Gothic',fontHash,documentLayout,width:1240,height}
  if(currentIndex < 0) catalog.push(artwork)
  else catalog[currentIndex] = artwork
  writeFileSync(catalogPath,JSON.stringify(catalog,null,2)+'\n')
  exported++
 }
  console.log(`${exported} messages exportés, ${skipped} images conformes conservées ou vérifiées.`)
}finally{if(browser)await browser.close();await server.close();rmSync(temp,{recursive:true,force:true})}
