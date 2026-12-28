import { renderToStaticMarkup } from 'react-dom/server'
import type { WorksheetPage } from '@/math/types'
import { fleActivity } from '../catalog'
import { LessonPage } from '../b1/LessonPage'
import { Dossier } from '../dossier/Dossier'
import type { Face } from '../dossier/parcours'
import type { GrammarBatch } from '../grammaire/questions'

// Dimensions utiles A4 en pixels CSS, après marges, pied et titre d’exercice.
// La première feuille comporte aussi l’en-tête institutionnel.
const bodyHeight = 916
const headerHeight = 240
const titleHeight = 52

function height(sheet:WorksheetPage,face:Face,host:HTMLElement) {
  const activity=fleActivity(sheet.items[0].flePage!.typeId)
  if (!activity) return 0
  const lesson=activity.lesson
  // Mesurer les deux versions avec les mêmes mots et le même tirage. Les
  // retours à la ligne de la banque de mots dépendent aussi de la quantité.
  host.innerHTML=renderToStaticMarkup(<>{[false,true].map(correction=>
    <div className="fle-sheet-content" key={String(correction)}>
      {activity.kind==='b1' ? <LessonPage activity={activity} batch={face.grammarBatch} draw={face.options.draw ?? sheet.items[0].flePage!.variant} correction={correction}/>
        : lesson!=='B1' && <Dossier lesson={lesson} face={face} correction={correction}/>}
    </div>)}</>)
  return Math.max(...Array.from(host.querySelectorAll('article'),el=>el.getBoundingClientRect().height))
}

function fit(sheet:WorksheetPage,face:Face,first:boolean,host:HTMLElement) {
  const field=face.vocabularyBatch ? 'vocabularyBatch' : 'grammarBatch'
  const {total,length}=face[field]!
  const result:GrammarBatch[]=[]
  for (let offset=0;offset<total;) {
    const space=bodyHeight-(first && !offset ? headerHeight : 0)+(offset && face.grammarBatch && face.unit==='identite' ? titleHeight : 0)
    const minimum=face.vocabularyBatch && [7,9].includes(face.session!.tasks[0].id) ? 2 : 1
    let low=minimum, high=total-offset
    while (low<high) {
      const mid=Math.ceil((low+high)/2)
      const measured=height(sheet,{...face,[field]:{offset,length:mid,total}},host)
      if (!measured) return
      if (measured<=space) low=mid
      else high=mid-1
    }
    if (total-offset-low<minimum && total>offset+low && low>minimum) low-=minimum-(total-offset-low)
    result.push({offset,length:low,total})
    offset+=low
  }
  if (result.length===1 && length===total) return
  return result
}

// Partir des feuilles logiques, avant numérotation. Le rendu sans DOM garde
// le découpage de secours du générateur.
export function fitFlePages(sheets:WorksheetPage[]) {
  if (typeof document==='undefined') return sheets
  const host=document.createElement('div')
  host.className='is-fle-page'
  host.style.cssText='position:fixed;left:-10000px;top:0;width:170mm;visibility:hidden;pointer-events:none;contain:layout style'
  const output:WorksheetPage[]=[]
  try {
    for (let i=0;i<sheets.length;i++) {
      const sheet=sheets[i], item=sheet.items[0], page=item?.flePage, face=page?.dossier
      const field=face?.vocabularyBatch ? 'vocabularyBatch' : 'grammarBatch'
      const batch=face?.[field]
      if (!page || !face || !batch || batch.offset || sheet.items.length!==1 || batch.total===1) {
        output.push(sheet)
        continue
      }
      if (!host.isConnected) document.body.append(host)
      const batches=fit(sheet,face,!output.length,host)
      if (!batches) {
        output.push(sheet)
        continue
      }
      let last=i
      while (sheets[last+1]?.configIndex===sheet.configIndex &&
        sheets[last+1]?.items[0]?.flePage?.dossier?.[field]?.offset) last++
      for (const [j,slice] of batches.entries()) {
        const template=sheets[Math.min(i+j,last)]
        const dossier={...face,[field]:slice,...(face.options.etre && {index:j,count:batches.length})}
        const items=[{...item,flePage:{...page,dossier}}]
        output.push({...template,items,isContinuation:sheet.isContinuation || j>0,
          blocks:[{...template.blocks[0],items,itemOffset:(sheet.blocks[0].itemOffset ?? 0)+j}]})
      }
      i=last
    }
  } finally {
    host.remove()
  }
  return output
}
