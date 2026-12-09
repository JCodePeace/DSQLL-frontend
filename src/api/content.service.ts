import { useQuery } from '@tanstack/vue-query'
import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { api } from './client'
import type { Task, TaskSummary, Topic } from './types'

export function useTopics() {
  return useQuery({
    queryKey: ['topics'],
    queryFn: async () => (await api.get<Topic[]>('/topics')).data
  })
}

export function useTasks() {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: async () => (await api.get<TaskSummary[]>('/tasks')).data
  })
}

// Runs only when an id is set.
export function useTask(id: MaybeRefOrGetter<number | undefined>) {
  return useQuery({
    queryKey: computed(() => ['task', toValue(id)]),
    queryFn: async () => (await api.get<Task>(`/tasks/${toValue(id)}`)).data,
    enabled: computed(() => toValue(id) !== undefined)
  })
}
