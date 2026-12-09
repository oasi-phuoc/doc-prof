import { ceArtFor } from '@/tcf/ce-art'
import { ceFalcTextFor } from '@/tcf/ce-falc'
import { cfrMatchingFor, cfrNumberedDocuments, cfrPreparedMatching, cfrReadingPair } from '@/tcf/cfr-ce-documents'
import { textFontFamily, type CeTextFontId } from '@/typography/font-families'
import { CePoster } from './CePoster'
import { useWorksheetImageSource, useWorksheetImageSources, WorksheetImage } from '@/components/WorksheetImage'
import { useState, type ReactNode } from 'react'
import { SheetCopy } from '@/components/sheet-copy'
import type { PreviewMode } from '@/math/types'
import {
  associationAnswersFromExercise,
  parseAssociationDocuments,
} from '@/tcf/association-documents'
import { tcfImageSrc } from '@/tcf/media'
import { oralCorrectionExercise, type OralCorrectionExercise } from '@/tcf/interaction-lines'
import { oralDescription } from '@/tcf/oral-description'
import { threeThemeImageSrc } from '@/tcf/three-themes-images'
import type { TcfCeAnnonce, TcfCeFormat, TcfExercise } from '@/tcf/types'

/** Paragraphes : une ligne vide sépare deux paragraphes. */
function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\n{2,}/)
        .filter((p) => p.trim())
        .map((p, i) => (
          <p key={i} className="tcf-text">
            <SheetCopy text={p} />
          </p>
        ))}
    </>
  )
}

function SmsBubble({ from, text }: { from?: string; text: string }) {
  return (
    <div className="tcf-sms">
      {from ? <p className="tcf-sms-from">{from}</p> : null}
      <div className="tcf-sms-bubble">
        <Paragraphs text={text} />
      </div>
    </div>
  )
}

function EmailBox({ de, a, objet, texte }: { de: string; a?: string; objet: string; texte: string }) {
  return (
    <div className="tcf-email">
      <dl className="tcf-email-head">
        <dt>De</dt>
        <dd>{de}</dd>
        {a ? (
          <>
            <dt>À</dt>
            <dd>{a}</dd>
          </>
        ) : null}
        <dt>Objet</dt>
        <dd>{objet}</dd>
      </dl>
      <div className="tcf-email-body">
        <Paragraphs text={texte} />
      </div>
    </div>
  )
}

/** Nom de fichier lisible pour un placeholder (image absente / erreur de chargement). */
function tcfImageFileLabel(src: string | null | undefined): string {
  const raw = (src ?? '').trim()
  if (!raw) return 'Image manquante'
  try {
    const path = raw.includes('://') ? new URL(raw).pathname : raw
    const base = path.split('/').pop() ?? path
    return decodeURIComponent(base) || 'Image manquante'
  } catch {
    return raw.split('/').pop() || 'Image manquante'
  }
}

function TcfImage({
  src,
  alt,
  className = 'tcf-image',
  /** Affiche un cadre avec le nom du fichier si l’image est absente ou en erreur (défaut : oui). */
  placeholder = true,
  editable = true,
}: {
  src: string
  alt: string
  className?: string
  placeholder?: boolean
  editable?: boolean
}) {
  const resolved = tcfImageSrc(src)
  const displayed = useWorksheetImageSource(resolved)
  const [failedSource, setFailedSource] = useState<string>()
  const label = tcfImageFileLabel(src)
  if (!displayed || failedSource === displayed) {
    if (!placeholder) return null
    return (
      <span
        className={`${className} is-placeholder`}
        role="img"
        aria-label={alt || label}
        title={resolved || src || label}
      >
        <span className="tcf-image-placeholder-name">{label}</span>
      </span>
    )
  }
  return (
    <WorksheetImage
      className={className}
      src={resolved}
      alt={alt}
      editable={editable}
      onError={() => setFailedSource(displayed)}
    />
  )
}

/** Modèle de réponse (corrigé uniquement). */
function Modele({ text, mode, title = 'Réponse possible' }: { text?: string; mode: PreviewMode; title?: string }) {
  if (mode !== 'answers' || !text?.trim()) return null
  return (
    <div className="tcf-modele">
      <b>{title} :</b>
      <Paragraphs text={text} />
    </div>
  )
}

function OralDescriptionImages({ images }: { images: string[] }) {
  if (!images.length) return null
  return <ol className={`tcf-oral-description-images${images.length === 1 ? ' is-single' : ''}`}>
    {images.map((src, index) => <li key={`${index}:${src}`}>
      <TcfImage src={src} alt={`Image ${index + 1}`} />
      {images.length > 1 && <span>Image {index + 1}</span>}
    </li>)}
  </ol>
}

export function OralDescriptionPanel({ exercise }: { exercise: OralCorrectionExercise }) {
  const imageSources = useWorksheetImageSources()
  const { images, themeQuestions, observations, vocabulary } = oralDescription(exercise, imageSources)
  if (themeQuestions) return (
    <section className="tcf-oral-description tcf-oral-theme-questions" aria-label="Questions possibles">
      <h2>Questions possibles</h2>
      {themeQuestions.map(({ title, questions }, index) => <section key={`${index}:${title}`}>
        <h3>{title}</h3>
        <ul className="tcf-theme-questions">
          {questions.map(question => <li key={question}>{question}</li>)}
        </ul>
      </section>)}
    </section>
  )
  return (
    <section className="tcf-oral-description" aria-label="Description de la situation">
      <h2>Description de la situation</h2>
      <OralDescriptionImages images={images} />
      <ol className={`tcf-oral-description-answers${images.length > 0 && observations.length === 5 ? ' is-visual' : ''}`}>
        {observations.map(({ question, answer, steps, points, habits }) => <li key={question}>
          <strong>{question}</strong>
          {answer && <p>{answer}</p>}
          {habits && <p>{habits}</p>}
          {steps && steps.length > 0 && <ol className="tcf-oral-description-steps">
            {steps.map((step, index) => <li key={index}><b>Image {index + 1}.</b> {step}</li>)}
          </ol>}
          {points && points.length > 0 && <ul className="tcf-oral-description-points">
            {points.map((point, index) => <li key={index}>{point}</li>)}
          </ul>}
        </li>)}
      </ol>
      {!!vocabulary?.length && <div className="tcf-oral-description-vocabulary">
        <strong>Mots pour décrire</strong>
        <p>{vocabulary.join(' · ')}</p>
        <p>Il y a… · À gauche, on voit… · La personne porte…</p>
      </div>}
    </section>
  )
}

function MotsBanque({ mots }: { mots?: string[] }) {
  const list = (mots ?? []).map((mot) => mot.trim()).filter(Boolean)
  if (list.length === 0) return null
  return (
    <ul className="tcf-mots is-theme">
      {list.map((mot, i) => (
        <li key={`${mot}-${i}`} className="tcf-mot">
          {mot}
        </li>
      ))}
    </ul>
  )
}

/** Support de l’exercice : document à lire, audio, images, consignes de production. */
export function TexteSupport({ exercise: ex, mode, ceFormat = 'texte', ceCfr, ceCfrDocument, ceCfrMatchingPart, ceTextFont }: {
  exercise: TcfExercise; mode: PreviewMode; ceFormat?: TcfCeFormat; ceCfr?: boolean; ceCfrDocument?: number
  ceCfrMatchingPart?: 'documents' | 'table'; ceTextFont?: CeTextFontId
}) {
  const falcText = ceFormat === 'falc' && ex.competence === 'CE' ? ceFalcTextFor(ex) : undefined
  const ceDoc = (children: ReactNode) => <div className={falcText ? 'tcf-ce-doc is-falc' : 'tcf-ce-doc'}
    style={ex.competence === 'CE' && ceTextFont ? { fontFamily: textFontFamily(ceTextFont) } : undefined}>{children}</div>
  const banque = <MotsBanque mots={ex.mots_banque} />
  if (ceCfr && ex.type_exercice === 'annonce') {
    const prepared = cfrPreparedMatching(ex.id)
    const numbered = cfrNumberedDocuments(falcText ?? ex.support.texte)
    const matching = cfrMatchingFor(ex, numbered)
    const documents = matching?.documents ?? numbered
    if (ceCfrDocument != null) {
      const part = cfrReadingPair(ex)?.find(({ card }) => card.number === ceCfrDocument)
      if (part) {
        if (ceFormat === 'image' && ceArtFor(part.exercise, true)) return <CePoster exercise={part.exercise} ceCfr />
        const card = documents?.cards.find(({ number }) => number === ceCfrDocument) ?? part.card
        return ceDoc(<section className="tcf-cfr-card">
          <p className="tcf-cfr-card-label">{card.heading}</p>
          <Paragraphs text={card.text} />
        </section>)
      }
    }
    if (documents) {
      const showImage = ceFormat === 'image' && !prepared && ceArtFor(ex, true)
      if (showImage && !matching) return <CePoster exercise={ex} ceCfr />
      return ceDoc(<div className="tcf-assoc tcf-cfr-documents" data-prepared-matching={prepared ? '' : undefined}>
        {ceCfrMatchingPart !== 'table' && <>
          {banque}
          {showImage && ceCfrMatchingPart !== 'documents' ? <CePoster exercise={ex} ceCfr /> : <>
            {!matching && ex.support.titre ? <p className="tcf-annonce-title"><SheetCopy text={ex.support.titre} /></p> : null}
            {!prepared && ex.support.image ? <TcfImage src={ex.support.image} alt={ex.support.titre} /> : null}
            <Paragraphs text={documents.intro} />
            <div className="tcf-cfr-cards">
              {documents.cards.map((card, index) => <section className="tcf-cfr-card" key={index}>
                <p className="tcf-cfr-card-label">{card.heading}</p>
                <Paragraphs text={card.text} />
              </section>)}
            </div>
          </>}
        </>}
        {matching && ceCfrMatchingPart !== 'documents' ? <>
          <p className="tcf-cfr-people-instruction">
            Pour chaque personne, écrivez le numéro du document qui lui correspond.{' '}
            <strong>Laissez deux lignes sans réponse.</strong>
          </p>
          <table className="tcf-assoc-people tcf-cfr-people">
            <thead><tr><th scope="col">{documents.profileTitle}</th><th scope="col">{matching.label}</th></tr></thead>
            <tbody>{matching.profiles.map(({ letter, text }) => {
              const fill = mode === 'answers' ? matching.answers[letter] ?? '—' : null
              return <tr key={letter}>
                <th scope="row"><strong className="tcf-assoc-letter">{letter}.</strong> <SheetCopy text={text} /></th>
                <td><span className="tcf-assoc-answer">N° : <span className="answer-line-field tcf-assoc-num-line">{fill ?? '\u00a0'}</span></span></td>
              </tr>
            })}</tbody>
          </table>
        </> : !matching && documents.profiles.map(({ letter, text }) =>
          <p className="tcf-text" key={letter}><strong>{letter}.</strong> <SheetCopy text={text} /></p>
        )}
      </div>)
    }
  }
  if (ceFormat === 'image' && ex.competence === 'CE' && ceArtFor(ex, ceCfr)) return <CePoster exercise={ex} ceCfr={ceCfr} />
  switch (ex.type_exercice) {
    case 'sms':
      return ceDoc(
        <>
          {banque}
          <SmsBubble from={ex.support.expediteur} text={falcText ?? ex.support.texte} />
        </>,
      )
    case 'email':
      return ceDoc(
        <>
          {banque}
          <EmailBox {...ex.support} texte={falcText ?? ex.support.texte} />
        </>,
      )
    case 'annonce': {
      if (ex.support.presentation === 'portrait' && ex.support.fiche) {
        const fiche = ex.support.fiche
        return (
          <>
            {banque}
            <div className="tcf-portrait-card">
              <span className="tcf-portrait-photo is-placeholder" role="img" aria-label="Nouveau-né">
                <span className="tcf-image-placeholder-name">Nouveau-né</span>
              </span>
              <div className="tcf-portrait-body">
                <p className="tcf-portrait-name">{fiche.nom}</p>
                <dl className="tcf-portrait-fields">
                  {fiche.lignes.map((ligne) => (
                    <div key={`${ligne.label}-${ligne.valeur}`}>
                      <dt>{ligne.label}</dt>
                      <dd>{ligne.valeur}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </>
        )
      }
      if (ex.support.presentation === 'portraits' && ex.support.portraits?.length) {
        const people = ex.support.portraits
        const rows: Array<typeof people> = []
        for (let i = 0; i < people.length; i += 3) rows.push(people.slice(i, i + 3))
        return (
          <>
            {banque}
            <table className="tcf-famille-photos">
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((person) => (
                      <td key={person.nom}>
                        <span className="tcf-famille-slot" role="img" aria-label={person.legende}>
                          <span className="tcf-image-placeholder-name">{person.legende}</span>
                        </span>
                        <p className="tcf-famille-nom">{person.nom}</p>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )
      }
      const text = falcText ?? ex.support.texte
      const readingParts = falcText && ex.niveau === 'A2-B1' ? text.split(/\n{2,}/) : []
      const readingOffers = readingParts.length === 6 && readingParts[1]?.startsWith('– ') ? readingParts : undefined
      const association = parseAssociationDocuments(text)
      if (association) {
        const answers = associationAnswersFromExercise(ex as TcfCeAnnonce)
        const show = mode === 'answers'
        return ceDoc(
          <>
            {banque}
            <div className="tcf-assoc">
              {ex.support.titre ? <p className="tcf-annonce-title">{ex.support.titre}</p> : null}
              {ex.support.image ? (
                <TcfImage src={ex.support.image} alt={ex.support.titre} className="tcf-image" />
              ) : null}
              <ul className="tcf-assoc-docs">
                {association.documents.map((doc) => (
                  <li key={doc.numero} className="tcf-assoc-doc">
                    <span className="tcf-assoc-doc-num" aria-hidden>
                      {doc.numero}
                    </span>
                    {doc.titre ? <p className="tcf-assoc-doc-title">{doc.titre}</p> : null}
                    <Paragraphs text={doc.texte} />
                  </li>
                ))}
              </ul>
              <p className="tcf-assoc-people-title">Les personnes :</p>
              <table className="tcf-assoc-people">
                <tbody>
                  {association.personnes.map((p) => {
                    const num = answers[p.lettre]
                    const fill = show && num != null ? String(num) : ''
                    return (
                      <tr key={p.lettre}>
                        <th scope="row">
                          <span className="tcf-assoc-letter">{p.lettre}.</span> {p.texte}
                        </th>
                        <td>
                          <span className="tcf-assoc-answer">
                            <span className="tcf-assoc-num-label">N° :</span>
                            <span
                              className={`answer-line-field tcf-assoc-num-line${fill ? ' filled' : ''}`}
                            >
                              {fill || '\u00a0'}
                            </span>
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </>,
        )
      }
      return ceDoc(
        <>
          {banque}
          <div className={`tcf-annonce${ex.support.presentation === 'image-bullets' ? ' is-image-bullets' : ''}`}>
            {ex.support.titre ? <p className="tcf-annonce-title">{ex.support.titre}</p> : null}
            <div className="tcf-annonce-body">
              {ex.support.image ? <TcfImage src={ex.support.image} alt={ex.support.titre} /> : null}
              {ex.support.presentation === 'image-bullets' ? (
                <ul className="tcf-annonce-points">
                  {text.split('\n').filter(Boolean).map((line, index) => <li key={index}>{line}</li>)}
                </ul>
              ) : readingOffers ? (
                <div className="tcf-b1-falc-selection">
                  <Paragraphs text={readingOffers[0]!} />
                  <ul className="tcf-b1-falc-criteria">
                    {readingOffers[1]!.split('\n').map((line) => (
                      <li key={line}>{line.replace(/^–\s*/u, '')}</li>
                    ))}
                  </ul>
                  <div className="tcf-b1-falc-offers">
                    {readingOffers.slice(2).map((offer) => {
                      const [heading, ...description] = offer.split('\n')
                      return <section key={heading}>
                        <b>{heading}</b>
                        <Paragraphs text={description.join('\n')} />
                      </section>
                    })}
                  </div>
                </div>
              ) : (
                <div><Paragraphs text={text} /></div>
              )}
            </div>
          </div>
        </>,
      )
    }
    case 'images_a_reconnaitre':
    case 'six_courts':
    case 'trois_moyens':
      // Audios / QR masqués sur la fiche — téléchargement via le bouton aperçu.
      return banque
    case 'complet': {
      const sceneImages = (
        ex.support.images?.length
          ? ex.support.images
          : ex.support.image
            ? [ex.support.image]
            : []
      )
        .map((src) => src.trim())
        .filter(Boolean)
      return (
        <>
          {banque}
          {sceneImages.length === 1 ? (
            <TcfImage
              src={sceneImages[0]!}
              alt={ex.scene?.trim() || 'Scène de l’audio'}
              className="tcf-image is-large"
            />
          ) : null}
          {sceneImages.length > 1 ? (
            <ul className={`tcf-po-images is-${Math.min(sceneImages.length, 4)}`}>
              {sceneImages.map((src, i) => (
                <li key={`${src}-${i}`}>
                  <TcfImage src={src} alt={`Scène audio ${i + 1}`} />
                </li>
              ))}
            </ul>
          ) : null}
          {/* Transcriptions regroupées en fin de corrigé (TranscriptionAppendixSheet). */}
        </>
      )
    }
    case 'association_images':
      // Transcriptions regroupées en fin de corrigé (TranscriptionAppendixSheet).
      return banque
    case 'image_question': {
      const photos = (ex.support.images ?? []).map((src) => src.trim()).filter(Boolean)
      const numbered = /\(1\)/.test(ex.support.consigne)
      const fiche = ex.support.fiche
      return (
        <div className={`tcf-pe-image${ex.support.qcm_seul ? ' tcf-pe-poster-quiz' : ''}`}>
          {fiche ? (
            <div className="tcf-portrait-card">
              <TcfImage src={ex.support.image} alt={fiche.nom} className="tcf-portrait-photo" />
              <div className="tcf-portrait-body">
                <p className="tcf-portrait-name">{fiche.nom}</p>
                <dl className="tcf-portrait-fields">
                  {fiche.lignes.map((ligne) => (
                    <div key={`${ligne.label}-${ligne.valeur}`}>
                      <dt>{ligne.label}</dt>
                      <dd>{ligne.valeur}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ) : photos.length > 0 ? (
            <ol className="tcf-pe-images">
              {photos.map((src, i) => (
                <li key={src}>
                  {numbered ? <span className="tcf-pe-image-num">{i + 1}</span> : null}
                  <TcfImage src={src} alt="" />
                </li>
              ))}
            </ol>
          ) : (
            <TcfImage src={ex.support.image} alt={ex.support.qcm_seul ? ex.scene ?? 'Affiche' : 'Image de l’exercice'} />
          )}
          {ex.support.consigne.trim() ? (
            <p className="tcf-question-text">
              <SheetCopy text={ex.support.consigne} boldVerbs />
            </p>
          ) : null}
        </div>
      )
    }
    case 'sms_reponse':
      return (
        <div>
          <SmsBubble from={ex.support.expediteur} text={ex.support.sms_recu} />
          <p className="tcf-question-text">
            <SheetCopy text={ex.support.consigne} boldVerbs />
          </p>
        </div>
      )
    case 'email_reponse':
      return (
        <div>
          <EmailBox {...ex.support.email_recu} />
          <p className="tcf-question-text">
            <SheetCopy text={ex.support.consigne} boldVerbs />
          </p>
        </div>
      )
    case 'question_texte':
      return (
        <p className="tcf-question-text is-large">
          <SheetCopy text={ex.support.consigne} boldVerbs />
        </p>
      )
    case 'lecture_progressive':
      return (
        <div className="tcf-support">
          <h4>{ex.support.titre}</h4>
          <Paragraphs text={ex.support.texte} />
        </div>
      )
    case 'entretien': {
      if (mode !== 'answers') return null
      return (
        <div className="tcf-modele">
          <b>Questions possibles :</b>
          <ol className="tcf-entretien-questions">
            {ex.support.questions.filter((q) => q.trim()).map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ol>
        </div>
      )
    }
    case 'trois_themes':
      return (
        <div className="tcf-po tcf-trois-themes">
          {ex.support.themes.map((t, i) => (
            <section key={i} className="tcf-theme-frame">
              <div className="tcf-theme-frame-head">Thème {i + 1}</div>
              <div className="tcf-theme-frame-body">
                <p className="tcf-po-theme">{t.theme}</p>
                <ul className="tcf-po-images is-4">
                  {t.images.map((src, k) => (
                    <li key={k}>
                      <TcfImage src={threeThemeImageSrc(src, ex.niveau)} alt="" />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      )
    case 'image_interaction': {
      const s = ex.support
      const cscSequence = s.images.every(src => /^\/lib\/images\/tcf\/po\/a1\/(?!classe-presentation-)/.test(tcfImageSrc(src)))
      return (
        <div className="tcf-po">
          <ul className="tcf-po-questions">
            {s.questions.filter((q) => q.trim()).map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
          {s.images.length > 1 ? (
            <ol className={`tcf-timeline${cscSequence ? ' is-csc' : ''}`}>
              {s.images.map((src, i) => (
                <li key={i} className="tcf-timeline-step">
                  <span className="tcf-timeline-num">{i + 1}</span>
                  <TcfImage src={src} alt={`${ex.scene ?? ex.theme} - ${i + 1}`} className="tcf-image" />
                </li>
              ))}
            </ol>
          ) : (
            <TcfImage src={s.images[0]} alt="Image à décrire" className="tcf-image is-large" />
          )}
          {!oralCorrectionExercise(ex) && <Modele text={s.description_modele} mode={mode} title="Description possible" />}
        </div>
      )
    }
    case 'mots_theme':
      return (
        <div className="tcf-po">
          {ex.support.theme ? <p className="tcf-po-theme">Thème : {ex.support.theme}</p> : null}
          <ul className="tcf-mots">
            {ex.support.mots
              .filter((m) => m.trim())
              .map((mot, i) => (
                <li key={i} className="tcf-mot">
                  {mot}
                </li>
              ))}
          </ul>
          {mode === 'answers' && ex.support.exemples_questions.some((q) => q.trim()) ? (
            <div className="tcf-modele">
              <b>Exemples de questions :</b>
              <ul className="tcf-exemples is-two-cols">
                {ex.support.exemples_questions
                  .filter((q) => q.trim())
                  .slice(0, 8)
                  .map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
              </ul>
            </div>
          ) : null}
        </div>
      )
    case 'sequence_4_images':
      return (
        <div className="tcf-po">
          <ol className="tcf-sequence">
            {ex.support.images.map((src, i) => (
              <li key={i}>
                <span className="tcf-sequence-num">{i + 1}</span>
                <TcfImage src={src} alt={`Image ${i + 1}`} />
              </li>
            ))}
          </ol>
          <Modele text={ex.support.reponse_modele} mode={mode} />
        </div>
      )
    case 'image_unique':
      return (
        <div className="tcf-po">
          {ex.support.questions?.length ? (
            <ul className="tcf-po-questions">
              {ex.support.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          ) : null}
          <TcfImage src={ex.support.image} alt="Image à décrire" className="tcf-image is-large" />
          <Modele text={ex.support.reponse_modele} mode={mode} />
        </div>
      )
    case 'dialogue':
      return ex.support.images?.length ? (
        <div className="tcf-po">
          <ul className={`tcf-po-images is-${ex.support.images.length}`}>
            {ex.support.images.map((src, i) => (
              <li key={i}>
                <TcfImage src={src} alt={`Image ${i + 1}`} />
              </li>
            ))}
          </ul>
        </div>
      ) : null
    case 'formulaire':
    case 'texte_images':
    case 'dialogue_a_completer':
      return null
  }
}

export { Modele, Paragraphs, TcfImage }
