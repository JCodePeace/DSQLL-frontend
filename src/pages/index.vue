<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { errorMessage } from '../api/client'
import { useTask, useTasks, useTopics } from '../api/content.service'
import { useSolvedTasks } from '../composables/use-solved-tasks'

const route = useRoute('/')
const { data: topics, error: topicsError, isPending: topicsPending } = useTopics()
const { data: tasks, error: tasksError, isPending: tasksPending } = useTasks()
const solved = useSolvedTasks()

const selectedTaskId = computed(() => {
  const list = tasks.value ?? []
  const fromUrl = list.find(task => task.id === Number(route.query.task))
  if (fromUrl) {
    return fromUrl.id
  }
  for (const topic of topics.value ?? []) {
    const first = list.find(task => task.topicId === topic.id)
    if (first) {
      return first.id
    }
  }
  return undefined
})

const selectedTopic = computed(() => {
  const summary = tasks.value?.find(task => task.id === selectedTaskId.value)
  return topics.value?.find(topic => topic.id === summary?.topicId)
})

const { data: task, error: taskError, isPending: taskPending } = useTask(selectedTaskId)

const loadError = computed(() => topicsError.value ?? tasksError.value)
</script>

<template>
  <UContainer>
    <UAlert
      v-if="loadError"
      class="my-8"
      color="error"
      variant="subtle"
      icon="i-lucide-circle-alert"
      title="Could not load the labs."
      :description="errorMessage(loadError)"
    />

    <div
      v-else-if="topicsPending || tasksPending"
      class="space-y-4 py-8"
    >
      <USkeleton class="h-8 w-1/3" />
      <USkeleton class="h-32" />
    </div>

    <p
      v-else-if="selectedTaskId === undefined"
      class="py-8 text-muted"
    >
      No labs yet. Run the backend seed.
    </p>

    <UPage v-else>
      <template #left>
        <UPageAside>
          <LabNavigation
            :topics="topics ?? []"
            :tasks="tasks ?? []"
            :selected-task-id="selectedTaskId"
            :solved="solved"
          />
        </UPageAside>
      </template>

      <UPageBody class="space-y-8">
        <TopicTheory
          v-if="selectedTopic"
          :topic="selectedTopic"
        />

        <UAlert
          v-if="taskError"
          color="error"
          variant="subtle"
          icon="i-lucide-circle-alert"
          title="Could not load the task."
          :description="errorMessage(taskError)"
        />
        <USkeleton
          v-else-if="taskPending"
          class="h-40"
        />
        <TaskStatement
          v-else-if="task"
          :task="task"
        />
      </UPageBody>
    </UPage>
  </UContainer>
</template>
