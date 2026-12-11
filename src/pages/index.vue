<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { errorMessage } from '../api/client'
import { useTask, useTasks, useTopics } from '../api/content.service'
import { useSubmitQuery } from '../api/submission.service'
import type { FeedbackHintResponse, SubmissionResponse } from '../api/types'
import { useQueryDrafts } from '../composables/use-query-drafts'
import { useSolvedTasks } from '../composables/use-solved-tasks'
import { useStudentId } from '../composables/use-student-id'

const route = useRoute('/')
const { data: topics, error: topicsError, isPending: topicsPending } = useTopics()
const { data: tasks, error: tasksError, isPending: tasksPending } = useTasks()
const solved = useSolvedTasks()
const studentId = useStudentId()
const drafts = useQueryDrafts()
const { mutate, isPending: submitting, error: submitError, variables } = useSubmitQuery()

// Last submission per task, in memory only.
const results = ref<Record<number, SubmissionResponse>>({})
// Explanations and hints per task in time order
const answers = ref<Record<number, FeedbackHintResponse[]>>({})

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

const query = computed({
  get: () => (selectedTaskId.value === undefined ? '' : drafts.value[selectedTaskId.value] ?? ''),
  set: (text) => {
    if (selectedTaskId.value !== undefined) {
      drafts.value[selectedTaskId.value] = text
    }
  }
})

const lastResult = computed(() => (selectedTaskId.value === undefined ? undefined : results.value[selectedTaskId.value]))

const showSubmitError = computed(() => submitError.value !== null && variables.value?.taskId === selectedTaskId.value)

function addAnswer(taskId: number, answer: FeedbackHintResponse) {
  answers.value[taskId] = [...(answers.value[taskId] ?? []), answer]
}

function submit() {
  const taskId = selectedTaskId.value
  if (taskId === undefined || query.value.trim() === '' || submitting.value) {
    return
  }
  mutate({ taskId, studentId: studentId.value, query: query.value }, {
    onSuccess: (response) => {
      results.value[taskId] = response
      if (response.status === 'match' && !solved.value.includes(taskId)) {
        solved.value = [...solved.value, taskId]
      }
    }
  })
}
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
        <template v-else-if="task">
          <TaskStatement :task="task" />

          <section class="space-y-3">
            <SqlEditor
              v-model="query"
              @submit="submit"
            />
            <div class="flex items-center gap-3">
              <UButton
                label="Submit"
                icon="i-lucide-play"
                :loading="submitting"
                :disabled="query.trim() === ''"
                @click="submit"
              />
              <span class="text-sm text-muted">or Ctrl+Enter</span>
            </div>
          </section>

          <UAlert
            v-if="showSubmitError"
            color="error"
            variant="subtle"
            icon="i-lucide-circle-alert"
            title="Could not submit the query."
            :description="errorMessage(submitError)"
          />
          <SubmissionResult
            v-else-if="lastResult"
            :submission="lastResult"
          />

          <FeedbackHints
            :task-id="task.id"
            :can-explain="lastResult !== undefined"
            :answers="answers[task.id] ?? []"
            @answer="addAnswer"
          />
        </template>
      </UPageBody>
    </UPage>
  </UContainer>
</template>
