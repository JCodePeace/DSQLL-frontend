import { useLocalStorage } from '@vueuse/core'

// Editor text per task id, so switching tasks keeps the draft.
export function useQueryDrafts() {
  return useLocalStorage<Record<number, string>>('query-drafts', {})
}
