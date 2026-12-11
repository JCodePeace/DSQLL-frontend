import { useMutation } from '@tanstack/vue-query'
import { api } from './client'
import type { FeedbackHintResponse, FeedbackHintType } from './types'

export interface FeedbackHintRequest {
  type: FeedbackHintType
  taskId: number
  studentId: string
}

export function useFeedbackHint() {
  return useMutation({
    mutationFn: async (body: FeedbackHintRequest) => {
      const response = await api.post<FeedbackHintResponse>('/feedback-and-hint', body)
      return response.data
    }
  })
}
