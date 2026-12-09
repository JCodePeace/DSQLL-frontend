import { useMutation } from '@tanstack/vue-query'
import { api } from './client'
import type { SubmissionResponse } from './types'

export interface SubmissionRequest {
  taskId: number
  studentId: string
  query: string
}

export function useSubmitQuery() {
  return useMutation({
    mutationFn: async (body: SubmissionRequest) => (await api.post<SubmissionResponse>('/submission', body)).data
  })
}
