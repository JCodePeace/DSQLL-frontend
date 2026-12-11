<script setup lang="ts">
import { computed } from 'vue'
import { errorCode, errorMessage } from '../../api/client'
import { useFeedbackHint } from '../../api/feedback-hint.service'
import type { FeedbackHintResponse, FeedbackHintType } from '../../api/types'
import { useStudentId } from '../../composables/use-student-id'
import { renderMarkdown } from '../../utils/markdown'

const props = defineProps<{
  taskId: number
  canExplain: boolean
  answers: FeedbackHintResponse[]
}>()

const emit = defineEmits<{
  answer: [taskId: number, answer: FeedbackHintResponse]
}>()

const studentId = useStudentId()
const { mutate, isPending, error, variables } = useFeedbackHint()

const pendingType = computed(() => (isPending.value && variables.value?.taskId === props.taskId ? variables.value.type : undefined))

const errorText = computed(() => {
  if (error.value === null || variables.value?.taskId !== props.taskId) {
    return undefined
  }
  const code = errorCode(error.value)
  if (code === 'NO_SUBMISSION') {
    return 'Submit a query first, then ask for an explanation.'
  }
  if (code === 'LLM_UNAVAILABLE') {
    return 'The tutor is not available right now. Try again in a minute.'
  }
  if (code === 'RATE_LIMITED' || code === '429') {
    return 'Too many requests. Wait a moment and try again.'
  }
  return errorMessage(error.value)
})

const items = computed(() => props.answers.map(answer => ({
  title: answer.type === 'feedback' ? 'Explanation' : `Hint ${answer.level ?? ''}`.trim(),
  html: renderMarkdown(answer.content)
})))

function ask(type: FeedbackHintType) {
  const taskId = props.taskId
  mutate({ type, taskId, studentId: studentId.value }, {
    onSuccess: response => emit('answer', taskId, { ...response, type })
  })
}
</script>

<template>
  <section class="space-y-4">
    <div class="flex flex-wrap items-center gap-3">
      <UButton
        label="Explain my result"
        icon="i-lucide-message-circle-question"
        color="neutral"
        variant="outline"
        :loading="pendingType === 'feedback'"
        :disabled="!canExplain || isPending"
        @click="ask('feedback')"
      />
      <UButton
        label="Next hint"
        icon="i-lucide-lightbulb"
        color="neutral"
        variant="outline"
        :loading="pendingType === 'hint'"
        :disabled="isPending"
        @click="ask('hint')"
      />
    </div>

    <UAlert
      v-if="errorText"
      color="error"
      variant="subtle"
      icon="i-lucide-circle-alert"
      title="Could not get an answer."
      :description="errorText"
    />

    <article
      v-for="(item, index) in items"
      :key="index"
      class="rounded-md border border-default p-4"
    >
      <h3 class="mb-2 text-sm font-medium text-muted">
        {{ item.title }}
      </h3>
      <!-- eslint-disable vue/no-v-html -->
      <div
        class="prose prose-sm max-w-none dark:prose-invert"
        v-html="item.html"
      />
      <!-- eslint-enable vue/no-v-html -->
    </article>
  </section>
</template>
