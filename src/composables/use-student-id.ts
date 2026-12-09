import { useLocalStorage } from '@vueuse/core'

// No authentication yet: a random id per browser identifies the student.
export function useStudentId() {
  return useLocalStorage('student-id', () => crypto.randomUUID())
}
