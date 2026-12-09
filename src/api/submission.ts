import { postJson } from './client'
import type { SubmissionResponse } from './types'

export interface SubmissionRequest {
  taskId: number
  studentId: string
  query: string
}

export function submitQuery(body: SubmissionRequest): Promise<SubmissionResponse> {
  return postJson('/submission', body)
}
