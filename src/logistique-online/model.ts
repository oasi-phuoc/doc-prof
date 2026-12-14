export const onlineLogistiquePath = '/logistique-en-ligne'
export const maxOnlineQuestions = 80
export const maxOnlineAnswer = 3000

export type OnlineImage = { src: string; alt: string; caption: string }
export type OnlineTable = { title: string; headers: string[]; rows: string[][] }
export type OnlineQuestion = {
  prompt: string
  points: number
  options?: string[]
  multiple?: true
  images?: OnlineImage[]
  table?: OnlineTable
}
export type OnlineMarkingQuestion = OnlineQuestion & { correction: string }
export type OnlineReview = { marks: number[]; notes: string[]; comment: string; grade: string }
export type AttemptStatus = 'ready' | 'active' | 'locked' | 'submitted' | 'validated'
export type OnlineEvaluation = { id: string; title: string; status: AttemptStatus | null }
export type StaffEvaluation = { id: string; title: string; sourceId: string; published: boolean }
export type OnlineStudent = { id: string; username: string; givenName: string; familyName: string; active: boolean }
export type StaffAttempt = {
  studentId: string; givenName: string; familyName: string; username: string
  status: AttemptStatus; answers: string[]; review: OnlineReview | null
}

export const labelsForAttempt: Record<AttemptStatus, string> = {
  ready: 'Prête à reprendre', active: 'En cours', locked: 'Bloquée',
  submitted: 'Rendue', validated: 'Corrigée et validée',
}
