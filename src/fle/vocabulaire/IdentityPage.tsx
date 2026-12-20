import { WordCodes } from '../dossier/Ecoute'
import { vocabularyAudio } from '.'
import { identityPages, identitySection, type IdentityPage } from './identite'
import * as Words from './IdentityWords'
import * as Practice from './IdentityPractice'
import type { Answers } from './Blank'
import './identite.css'

const contents = {
  alphabetWords: Words.AlphabetWords, numberWords: Words.NumberWords, identityWords: Words.IdentityWords,
  contactWords: Words.ContactWords, documentWords: () => <Words.ObjectGrid/>,
  schoolWords: () => <Words.ObjectGrid school/>, dateWords: Words.DateWords,
  countryWords: Words.CountryWords, nationalityWords: Words.NationalityWords, jobWords: Words.JobWords,
  spellSheet: Practice.SpellSheet, phoneSheet: Practice.PhoneSheet,
  registerSheet: Practice.RegisterSheet, originSheet: Practice.OriginSheet, jobSheet: Practice.JobSheet,
  badgeQuiz: Practice.BadgeQuiz, digitQuiz: Practice.DigitQuiz, registrationQuiz: Practice.RegistrationQuiz,
  documentQuiz: Practice.DocumentQuiz, calendarQuiz: Practice.CalendarQuiz, languageQuiz: Practice.LanguageQuiz,
  jobQuiz: Practice.JobQuiz, introduceQuiz: Practice.IntroduceQuiz,
}

export function IdentityPageView({ page, correction }: Answers & { page: IdentityPage }) {
  const Content = contents[page]
  const section = identitySection(page)
  return <article className="fle-activity fle-identity" data-identity={page} lang="fr">
    <header><b>FLE A1 · 1. Faire connaissance　/　{section}</b>
      {correction && section !== 'Vocabulaire' && <b>Corrigé</b>}</header>
    <h2>{identityPages[page]}</h2>
    <Content correction={correction}/>
    <WordCodes words={vocabularyAudio[page]}/>
  </article>
}
