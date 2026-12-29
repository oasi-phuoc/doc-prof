import type { WorksheetPage } from '@/math/types'
import { DocumentFooter } from '@/components/math/PrintDocumentChrome'
import { chapter, parts } from './dossier/parcours'
import { extraWriting } from './documents'
import { writingBank } from './ecriture/bank'
import { scenarios } from './scenarios/scenes'
import { speakingStories } from './scenarios/speakingStories'
import './production-assessment.css'

export type Assessment = { level:'A1'|'A2', skill:'PO'|'PE', title:string, fourScenes?:boolean }

export function productionAssessment(sheet:WorksheetPage):Assessment|undefined {
  if (sheet.domain!=='fle-a1' && sheet.domain!=='fle-a2') return
  const page=sheet.items[0]?.flePage
  const face=page?.dossier
  const skill=face?.part ?? page?.encounter?.skill
  if ((skill!=='PO' && skill!=='PE') || face?.cardSide || face?.options.fide) return
  const index=face?.options.scenario
  const title=face && index!=null
    ? (skill==='PO' && face.options.poMode ? speakingStories(face.unit)[index]?.title : undefined)
      ?? (skill==='PE' ? extraWriting(face.unit,index)?.row[0] : undefined)
      ?? (skill==='PE' && face.options.writingRevision ? writingBank(face.unit)?.[index]?.[0] : undefined)
      ?? scenarios(face.unit)[index]?.[0]
    : undefined
  return { level:sheet.domain==='fle-a1'?'A1':'A2', skill,
    ...(face?.options.poMode==='scenes' && {fourScenes:true}),
    title:[index!=null && 'Situation '+(index+1),title || (face && chapter(face.unit)?.title) || sheet.items[0].prompt].filter(Boolean).join(' · ') }
}

function criteria({level,skill,fourScenes}:Assessment) {
  const oral=skill==='PO', basic=level==='A1'
  return [
    ['Consigne', basic ? 'La personne fait ce qui est demandé.' : 'La personne réalise la tâche et respecte les étapes demandées.'],
    ['Informations', basic ? 'Elle donne les informations demandées, même en quelques mots.' : 'Elle donne les détails utiles et précise son idée ou son choix.'],
    fourScenes ? ['Enchaînement','Elle raconte ou joue les quatre étapes dans l’ordre.'] :
    [oral?'Échange':'Message', oral
      ? basic ? 'Elle écoute et répond, même si on répète la question.' : 'Elle réagit à la réponse et poursuit l’échange.'
      : basic ? 'Elle écrit pour la bonne personne et utilise la formule adaptée.' : 'Elle adapte le ton au destinataire et met les idées dans l’ordre.'],
    ['Mots et phrases',basic ? 'Elle utilise des mots du thème et des phrases simples.' : 'Elle relie des phrases simples avec « et », « mais » ou « parce que ».'],
    [oral?'Prononciation':'Lisibilité',oral
      ? basic ? 'On comprend les mots importants, même avec des pauses.' : 'On suit le message sans devoir souvent faire répéter.'
      : basic ? 'On reconnaît les mots importants malgré les erreurs.' : 'On comprend les phrases malgré quelques erreurs d’écriture.'],
  ]
}

export function ProductionAssessment({assessment,pageNumber,total,reference,hideChrome}:{
  assessment:Assessment, pageNumber:number,total:number,reference?:string,hideChrome?:boolean
}) {
  const {level,skill,title}=assessment
  return <article className="worksheet-sheet is-fle-page fle-assessment" lang="fr">
    <div className="sheet-body">
      <h2>{parts[skill]} · {level} · Évaluation</h2>
      <h3>{title}</h3>
      <p>Nom et prénom ……………………………………………　Date ………………</p>
      <p><b>Entourez une note par ligne.</b> Additionnez les 5 notes.</p>
      <div className="fa-scale">
        <div><b>0 point</b>Absent ou incompréhensible.</div>
        <div><b>1 point</b>Réussi en partie.</div>
        <div><b>2 points</b>Réussi pour le niveau {level}.</div>
      </div>
      <table><thead><tr><th>Critère</th><th>Que faut-il observer pour donner 2 points ?</th><th>Note</th></tr></thead>
        <tbody>{criteria(assessment).map(([label,description])=>
          <tr key={label}><th scope="row">{label}</th><td>{description}</td><td>0　1　2</td></tr>)}</tbody>
      </table>
      <p className="fa-score"><b>Total　……… / 10</b></p>
      <p><b>Exemple pour les informations</b></p>
      <p>On demande un jour et une heure. Sans réponse, donnez 0 point.
        Donnez 1 point pour un seul élément et 2 points pour les deux.</p>
      <p>Acceptez toute réponse adaptée. Comptez chaque erreur une seule fois.</p>
      <p className="fa-note">Un point réussi</p>
      <p className="fa-note">À travailler en priorité</p>
    </div>
    {!hideChrome && <DocumentFooter pageNumber={pageNumber} total={total} reference={reference}/>}
  </article>
}
