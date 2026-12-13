export type InterviewQuestion = readonly [question: string, answerGuide: string]

export type InterviewSubject = {
  id: string
  label: string
  focus: string
  questions: readonly InterviewQuestion[]
}
