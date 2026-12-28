import { libelleMot } from '@/fle/vocabulaire/articles'
import { Dossier } from '@/fle/dossier/Dossier'
import { DossierScene } from '@/fle/a2/DossierScene'
import { isThemePage, themeActivity } from '@/fle/vocabulaire/themes'
import { isIdentityPage } from '@/fle/vocabulaire/identite'
import { IdentityPageView } from '@/fle/vocabulaire/IdentityPage'
import { HealthSheet } from '@/fle/HealthPage'
import { isFamilyPage } from '@/fle/vocabulaire/famille'
import { FamilyPageView } from '@/fle/vocabulaire/FamilyPage'
import { healthUnits, isHealthPage } from '@/fle/health-units'
import { isPilotPage, people, personFor } from '@/fle/enchante/inscription'
import { PilotPageView, RegistrationGuide } from '@/fle/enchante/RegistrationPage'
import type { ReactNode } from 'react'
import { choices, pages, type Course, type Page, type Sheet } from './course'
import { FleTheorySheet, type FleFace } from './FleTheorySheet'
import './fle-page.css'

export type PageProps = {
  lesson: Course
  sheet: Sheet
  page: Page
  correction: boolean
  variant: number
  focus?: string
  registrationId?: string
  face?: FleFace
}

function Box({ title, children }: { title: string; children: ReactNode }) {
  return <section><h3>{title}</h3>{children}</section>
}

function WritingLines({ count = 1 }: { count?: number }) {
  return <div aria-hidden="true">{Array.from({ length: count }, (_, i) => <div className="fle-line" key={i} />)}</div>
}

function Question({ row, n, variant, correction }: Pick<PageProps, 'variant' | 'correction'> & { row: string[]; n: number }) {
  const { prompt, options, answer } = choices(row, variant + n)
  return (
    <Box title={`${n}. ${prompt}`}>
      <div className="fle-options">
        {options.map(text => <p key={text}><span>{correction && text === answer ? '✓' : '□'}</span>{text}</p>)}
      </div>
    </Box>
  )
}

function Tasks({ lesson: l, sheet, page, correction, variant, focus }: PageProps) {
  const offset = variant + l.n
  switch (page) {
    case 'guide':
      return <>
        <Box title="Situation"><p>{l.situation}</p><p><b>{l.goal}</b></p></Box>
        <Box title="Matériel"><p>{l.material}</p></Box>
        <Box title="Déroulement">
          <p><b>1.</b> Montrer la situation. Faire nommer les images.</p>
          <p><b>2.</b> Observer la forme, choisir puis écrire.</p>
          <p><b>3.</b> Jouer le dialogue. Inverser les rôles.</p>
          <p><b>4.</b> {l.transfer}</p>
        </Box>
        <Box title="Message à lire à voix haute"><p>{l.audio}</p></Box>
        <Box title="Aidez"><p>{l.help}</p></Box>
        <Box title="Réussite"><p>{l.criteria}</p><p>□ Seul　 □ Avec aide　 □ À reprendre</p></Box>
      </>
    case 'words':
      return <>
        <p>{l.goal}</p>
        <Box title="Regardez les images. Lisez les mots.">
          <div className="fle-pictures">{l.words.map(([word, image]) => <figure key={word}>
            <img src={image} alt={libelleMot(word)} /><figcaption>{libelleMot(word)}</figcaption>
          </figure>)}</div>
        </Box>
        <Box title="Les mots de la situation"><p>{l.lexicon}</p></Box>
        <Box title="Un exemple"><p>{l.example}</p></Box>
        <Box title="Cachez les mots. Nommez les images."><WritingLines count={3}/></Box>
      </>
    case 'scenes':
    case 'images':
      return <>
        <p><b>Cochez</b> l’image {page === 'images' ? 'qui correspond au mot.' : 'qui va avec la phrase.'}</p>
        {l.words.map(([word], i) => {
          const prompt = page === 'scenes' ? sheet.contextes[i] : libelleMot(word)
          const options = choices([word, ...l.words.map(([, path]) => path)], offset + (page === 'scenes' ? 1 : 0) + 2 * i).options
          return <Box key={word} title={`${i + 1}. ${prompt}`}><div className="fle-pictures">
            {options.map(path => {
              const label = l.words.find(([, src]) => src === path)![0]
              return <figure key={path}>
                <img src={path} alt={libelleMot(label)} />
                <figcaption>{correction && label === word ? '✓' : '□'}</figcaption>
              </figure>
            })}
          </div></Box>
        })}
      </>
    case 'text':
      return <>
        <DossierScene lesson={l.id} kind="grammaire"><p><b>Cochez</b> la bonne réponse.</p></DossierScene>
        {sheet.qcm.map((row, i) => <Question key={i} n={i + 1} row={row} variant={offset} correction={correction} />)}
      </>
    case 'write':
      return <>
        <DossierScene lesson={l.id} kind="grammaire"><p><b>Écrivez</b> chaque phrase en entier.</p></DossierScene>
        {sheet.qcm.map(([prompt, answer], i) => <Box key={i} title={`${i + 1}. ${prompt}`}>
          {correction ? <p>Exemple possible · {prompt.replace('…', answer)}</p> : <WritingLines count={2} />}
        </Box>)}
        <Box title={`4. ${sheet.production[0]}`}>
          {correction ? <p>Exemple possible · {sheet.production[1]}</p> : <WritingLines count={2}/>}
        </Box>
      </>
    case 'dialogue':
      return <>
        <p><b>Choisissez</b> la réponse adaptée.</p>
        {l.sheets.map((item, i) => <Question key={item.id} row={item.phrases} n={i + 1} variant={offset} correction={correction} />)}
        <Box title="À deux"><DossierScene lesson={l.id} kind="oral"><p>{l.roles}</p></DossierScene></Box>
      </>
    case 'task':
      return <>
        {focus === 'PO' ? <DossierScene lesson={l.id} kind="oral"><p>{l.situation}</p></DossierScene> : <p>{l.situation}</p>}
        {focus && ['PE', 'PO'].includes(focus) && <p>{l.audio}</p>}
        {focus && focus !== 'CE' && <p className="fle-document">{l.document}</p>}
        {(!focus || focus === 'CO') && <Box title="1. Compréhension orale">
          <p><b>Écoutez.</b> {l.listening}</p>
          {correction ? <p>{l.coAnswer}</p> : <WritingLines count={2} />}
        </Box>}
        {(!focus || focus === 'CE') && <Box title="2. Compréhension écrite">
          <p className="fle-document">{l.document}</p><p>{l.reading}</p>
          {correction ? <p>{l.ceAnswer}</p> : <WritingLines count={2} />}
        </Box>}
        {(!focus || focus === 'PO') && <Box title="3. Production orale">
          <p>{l.roles}</p>
          {correction && <p><b>Critère</b> · {l.criteria}</p>}
        </Box>}
        {(!focus || focus === 'PE') && <Box title="4. Production écrite">
          <p>{l.writing}</p>
          {correction ? <p><b>Exemple possible</b> · {l.model}</p> : <WritingLines count={focus ? 10 : l.level === 'A1' ? 3 : 5}/>}
        </Box>}
      </>
    default: return null
  }
}

export function FlePage(props: PageProps) {
  const { page, lesson, sheet, correction } = props
  if (isIdentityPage(page)) return <IdentityPageView page={page} correction={correction} />
  if (isThemePage(page)) {
    const { unit, section } = themeActivity(page)
    const part = section === 'Vocabulaire' ? 'lexique' : 'vocabulaire'
    return <Dossier lesson={lesson} correction={correction} face={{
      unit, part, index: section === 'Exercice' ? 1 : 0, count: part === 'lexique' ? 1 : 2, options: { part },
      ...(section === 'Exercice' && { practice: 'words' as const }),
    }}/>
  }
  if (isFamilyPage(page)) return <FamilyPageView lesson={props.lesson} page={page} correction={correction} />
  if (isHealthPage(page) || (page === 'guide' && healthUnits[lesson.id])) {
    return <HealthSheet lesson={lesson} page={page} correction={correction}/>
  }
  if (isPilotPage(page)) return <PilotPageView page={page} person={people[0]!} correction={correction}/>
  if (lesson.id === 'a1-l01' && page === 'guide') {
    const person = props.registrationId ? personFor(props.registrationId) : people[0]
    if (person) return <RegistrationGuide person={person}/>
  }
  if (page === 'theory') return <FleTheorySheet sheet={sheet} face={props.face} />
  const title = page === 'scenes' || page === 'text' || page === 'write' ? sheet.titre : lesson.title
  return <article className={`fle-activity fle-${page}`} lang="fr">
    <header>
      <b>FLE {lesson.level} · {lesson.n}　/　{pages[page]}</b>
      <b>{page === 'guide' ? 'Enseignant' : correction ? 'Corrigé' : ''}</b>
    </header>
    <h2>{title}</h2>
    <Tasks {...props} />
  </article>
}
