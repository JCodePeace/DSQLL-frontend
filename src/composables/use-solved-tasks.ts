import { useLocalStorage } from '@vueuse/core'

// Ids of tasks with a matched submission. Replaced by GET /progress once the backend has it.
export function useSolvedTasks() {
  return useLocalStorage<number[]>('solved-tasks', [])
}
