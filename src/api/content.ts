import { getJson } from './client'
import type { Task, TaskSummary, Topic } from './types'

export function listTopics(): Promise<Topic[]> {
  return getJson('/topics')
}

export function listTasks(): Promise<TaskSummary[]> {
  return getJson('/tasks')
}

export function getTask(id: number): Promise<Task> {
  return getJson(`/tasks/${id}`)
}
