import { renderToStaticMarkup } from 'react-dom/server'
import { WorksheetSheet } from '@/components/generator/WorksheetSheet'
import { worksheetPanelOverflows } from '@/components/generator/worksheet-overflow'
import type { InstitutionalHeader } from '@/components/math/PrintDocumentChrome'
import type { FleMeasure } from '../pagination'

// Employer la vraie feuille pour tenir compte de l’en-tête de la première page,
// des marges, des formats CE/CO, de l’espace de réponse et du corrigé.
export function fleMeasure(institutional:InstitutionalHeader, evalMode=false, hideChrome=false, a5=false):FleMeasure {
  return (page,index,host)=>{
    host.className=a5?'worksheet-sheet is-a5-double':''
    host.innerHTML=renderToStaticMarkup(<>{(['student','answers'] as const).map(mode=>
      <WorksheetSheet key={mode} page={page} pageNumber={index+1} sheetIndex={index+1} total={index+1}
        documentTotalPoints={0} mode={mode} institutional={institutional} evalMode={evalMode}
        hideChrome={hideChrome} showExerciseRefresh={false} asHalf={a5?'left':undefined}/>
    )}</>)
    return Array.from(host.querySelectorAll<HTMLElement>('[data-worksheet-domain]')).every(panel=>{
      const box=panel.querySelector<HTMLElement>(':scope > .fle-sheet-content')
      if (!box) return !worksheetPanelOverflows(panel)
      if (!box.clientHeight) return true
      // Un bandeau audio peut déborder de quelques pixels en largeur.
      // Retirer des questions ne réduit que la hauteur de la liste.
      return box.scrollHeight<=box.clientHeight+1
    })
  }
}
