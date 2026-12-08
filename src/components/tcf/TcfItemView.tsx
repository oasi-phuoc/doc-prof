import { CeAssociationAnswers } from './CeAssociationAnswers'
import { CeReglement } from './CeReglement'
import { GrammarCoTrueFalse } from '@/components/item-view/grammar-co-true-false'
import type { MathItem, PreviewMode } from '@/math/types'
import type { TcfCadreQuestion, TcfSheetItem, TcfTypeReponse } from '@/tcf/types'
import { oralCorrectionExercise } from '@/tcf/interaction-lines'
import { TcfInformations } from './TcfInformations'
import { TexteSupport } from './TexteSupport'
import { DialoguePO, FormulairePE, TexteImagesPE, ZoneEcriture } from './TcfProduction'
import {
  AssociationSituations,
  AudioCadre,
  GrilleOral,
  ImagesACocher,
  QuestionLignes,
  QuestionQCMImage,
  QuestionQCMTexte,
} from './TcfQuestions'

/** Applique la forme active (Texte / Image / Phrase) stockée sur l’item. */
function withActiveForm(tcf: TcfSheetItem, formMode?: TcfTypeReponse): TcfSheetItem {
  if (tcf.kind !== 'qcm' && tcf.kind !== 'lignes') return tcf
  const fs = tcf.formSelect
  if (!fs) return tcf
  const active = formMode && fs.filled.includes(formMode) ? formMode : fs.active
  const variant = fs.variants[active]
  if (!variant) return { ...tcf, formSelect: { ...fs, active } }
  const head = {
    numero: tcf.numero,
    numeroLabel: tcf.numeroLabel,
    enonce: tcf.enonce,
    audioLabel: tcf.audioLabel,
    audioFrame: tcf.audioFrame,
    audioSrc: tcf.audioSrc,
    showNumero: tcf.showNumero,
    image: tcf.image,
    images: tcf.images,
    formSelect: { ...fs, active },
  }
  if (variant.kind === 'lignes') {
    return {
      kind: 'lignes',
      ...head,
      nbLignes: variant.nbLignes ?? 2,
      reponseModele: variant.reponseModele,
      tableau: variant.tableau,
    }
  }
  return {
    kind: 'qcm',
    ...head,
    mode: variant.mode ?? 'texte',
    choix: variant.choix ?? [],
  }
}

/** Même logique pour une question dans un cadre Audio (trois moyens). */
function withCadreActiveForm(
  q: TcfCadreQuestion,
  formMode?: TcfTypeReponse,
): TcfCadreQuestion {
  const fs = q.formSelect
  if (!fs) return q
  const active = formMode && fs.filled.includes(formMode) ? formMode : fs.active
  const variant = fs.variants[active]
  if (!variant) return { ...q, formSelect: { ...fs, active } }
  const head = {
    numero: q.numero,
    numeroLabel: q.numeroLabel,
    enonce: q.enonce,
    image: q.image,
    images: q.images,
    formSelect: { ...fs, active },
    formModeIndex: q.formModeIndex,
    points: q.points,
    answer: q.answer,
  }
  if (variant.kind === 'lignes') {
    return {
      kind: 'lignes',
      ...head,
      nbLignes: variant.nbLignes ?? 2,
      reponseModele: variant.reponseModele,
      tableau: variant.tableau,
    }
  }
  return {
    kind: 'qcm',
    ...head,
    mode: variant.mode ?? 'texte',
    choix: variant.choix ?? [],
  }
}

/**
 * Rendu d’un item TCF (layout `tcf`). Fiche élève et corrigé partagent
 * les mêmes items (mêmes choix mélangés) : seul `mode` change.
 */
export function TcfItemView({
  item,
  mode,
  tcfFormMode,
  tcfFormModes,
  tcfQuestionPageBreakBefore,
  tcfPageBreakBefore,
  onToggleTcfQuestionPageBreak,
  inlineTcfPageBreak,
  onSelectTcfFormAt,
  tcfFormsOnSheet,
  formulaireLetterGrid,
  hideMotsBanque,
}: {
  item: MathItem
  mode: PreviewMode
  tcfFormMode?: TcfTypeReponse
  /** Modes par index global (ex. 2 : questions dans les cadres). */
  tcfFormModes?: Array<TcfTypeReponse | undefined>
  tcfQuestionPageBreakBefore?: number[]
  tcfPageBreakBefore?: boolean
  onToggleTcfQuestionPageBreak?: (modeIndex: number) => void
  inlineTcfPageBreak?: boolean
  onSelectTcfFormAt?: (modeIndex: number, form: TcfTypeReponse) => void
  tcfFormsOnSheet?: boolean
  formulaireLetterGrid?: boolean
  hideMotsBanque?: boolean
}) {
  const raw = item.tcf
  if (!raw) return null
  const tcf = withActiveForm(raw, tcfFormMode)
  const intro = /^gram-gram-ex-(?:a1|a2|a3|a6|famille|b1|b2|b3)-/.test(item.tcfExerciseId ?? '')
  const blankStyle = intro ? 'line' as const : 'dots' as const
  const points = item.points
  switch (tcf.kind) {
    case 'ce_reglement':
      return <CeReglement {...tcf} mode={mode} />
    case 'support': {
      const exercise =
        hideMotsBanque && tcf.exercise.mots_banque
          ? { ...tcf.exercise, mots_banque: undefined }
          : tcf.exercise
      return <TexteSupport exercise={exercise} mode={mode} ceFormat={tcf.ceFormat} ceCfr={tcf.ceCfr} ceCfrDocument={tcf.ceCfrDocument}
        ceCfrMatchingPart={tcf.ceCfrMatchingPart} ceTextFont={tcf.ceTextFont} />
    }
    case 'qcm':
      return tcf.mode === 'image' ? (
        <QuestionQCMImage {...tcf} points={points} mode={mode} blankStyle={blankStyle} />
      ) : (
        <QuestionQCMTexte {...tcf} points={points} mode={mode} blankStyle={blankStyle} />
      )
    case 'lignes':
      return <QuestionLignes {...tcf} points={points} mode={mode} />
    case 'audio_cadre': {
      const questions = tcf.questions.map((q) => {
        const idx = q.formModeIndex
        const override = idx != null ? tcfFormModes?.[idx] : undefined
        const question = withCadreActiveForm(q, override)
        return tcf.santeListening === 'phrases'
          ? { ...question, enonce: '', numeroLabel: String(idx ?? q.numero) }
          : question
      })
      return (
        <AudioCadre
          audioLabel={tcf.audioLabel}
          audioSrc={tcf.audioSrc}
          showAudioInStudent={tcf.showAudioInStudent}
          qrInHeader={Boolean(tcf.santeListening)}
          shortQuestions={tcf.santeListening === 'phrases'}
          blankStyle={blankStyle}
          questions={questions}
          pageBreakBefore={tcfQuestionPageBreakBefore}
          framePageBreakBefore={tcfPageBreakBefore}
          onTogglePageBreak={onToggleTcfQuestionPageBreak}
          inlinePageBreak={inlineTcfPageBreak}
          formsOnSheet={tcfFormsOnSheet}
          mode={mode}
          onSelectForm={
            onSelectTcfFormAt
              ? (modeIndex, form) => onSelectTcfFormAt(modeIndex, form)
              : undefined
          }
        >
          {item.grammarCoTrueFalse && <GrammarCoTrueFalse statements={item.grammarCoTrueFalse} mode={mode}
            offset={item.grammarCoStatementOffset} breaks={tcfQuestionPageBreakBefore} onBreak={onToggleTcfQuestionPageBreak} />}
        </AudioCadre>
      )
    }
    case 'images_a_cocher':
      return <ImagesACocher {...tcf} mode={mode} />
    case 'association':
      return <AssociationSituations situations={tcf.situations} mode={mode} />
    case 'formulaire':
      return (
        <FormulairePE
          titre={tcf.titre}
          champs={tcf.champs}
          mode={mode}
          letterGrid={formulaireLetterGrid}
        />
      )
    case 'texte_images':
      return <TexteImagesPE texte={tcf.texte} mots={tcf.mots} mode={mode} />
    case 'ecriture':
      return <ZoneEcriture {...tcf} mode={mode} />
    case 'dialogue':
      return <DialoguePO {...tcf} mode={oralCorrectionExercise(tcf.oralExercise) ? 'student' : mode} />
    case 'grille':
      return <GrilleOral grille={tcf.grille} />
    case 'vide':
      return <p className="tcf-vide">{tcf.message}</p>
    case 'ce_association_answers':
      return <CeAssociationAnswers exercise={tcf.exercise} mode={mode} />
    case 'informations':
      return <TcfInformations niveau={tcf.niveau} placement={tcf.placement} pointsByCompetence={tcf.pointsByCompetence}
        descriptions={tcf.descriptions} customParts={tcf.customParts} />
  }
}
