import { useLocalStorage } from '@vueuse/core'

/**
 * Completed task ids of a lab, persisted in localStorage.
 * Call `markCompleted` / `markIncomplete` from anywhere to change a student's progress.
 */
export function useLabProgress(labId: string) {
  const completed = useLocalStorage<string[]>(`lab-progress:${labId}`, [])

  function isCompleted(taskId: string) {
    return completed.value.includes(taskId)
  }

  function markCompleted(taskId: string) {
    if (!isCompleted(taskId)) {
      completed.value = [...completed.value, taskId]
    }
  }

  function markIncomplete(taskId: string) {
    completed.value = completed.value.filter(id => id !== taskId)
  }

  function reset() {
    completed.value = []
  }

  return { completed, isCompleted, markCompleted, markIncomplete, reset }
}
