// Response shapes of the backend (see the backend IMPLEMENTATION_PLAN.md, sections 7.1 and 7.4).

export interface Topic {
  id: number
  title: string
  theoryMd: string
  position: number
}

export interface TaskSummary {
  id: number
  topicId: number
  title: string
  position: number
}

export interface Task {
  id: number
  title: string
  description: string
  schemaDescription: string
  requiresOrder: boolean
}

export type SubmissionStatus = 'error' | 'match' | 'mismatch'

export interface ResultTable {
  columns: string[]
  rows: unknown[][]
}

export interface SubmissionDiff {
  missingColumns: string[]
  extraColumns: string[]
  // Both in the column order of the expected result.
  missingRows: unknown[][]
  extraRows: unknown[][]
  orderMismatch: boolean
}

export interface SubmissionResponse {
  submissionId: number
  status: SubmissionStatus
  error: string | null
  errorPosition: number | null
  result: (ResultTable & { truncated: boolean }) | null
  expected: ResultTable | null
  diff: SubmissionDiff | null
}

export type FeedbackHintType = 'feedback' | 'hint'

export interface FeedbackHintResponse {
  type: FeedbackHintType
  content: string
  blocked: boolean
  level?: number
}
