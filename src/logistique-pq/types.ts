export type InterviewStep = {
  taskId: string
  task: string
  number: number
  total: number
  title: string
  example: string
  image?: { src: string; alt: string }
}

export type InterviewQuestion = {
  prompt: string
  answer: string
  step: InterviewStep
}

export type InterviewSubject = {
  id: string
  label: string
  focus: string
  practical?: boolean
  questions: readonly InterviewQuestion[]
}
