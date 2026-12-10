<script setup lang="ts">
import { computed } from 'vue'
import type { SubmissionResponse } from '../../api/types'
import { markedRowIndexes, toColumnOrder } from '../../utils/result-diff'

const props = defineProps<{
  submission: SubmissionResponse
}>()

const extraRowIndexes = computed(() => {
  const { result, expected, diff } = props.submission
  if (!result || !expected || !diff) {
    return new Set<number>()
  }
  const ordered = toColumnOrder(result.columns, result.rows, expected.columns)
  return markedRowIndexes(ordered, diff.extraRows)
})

const missingRowIndexes = computed(() => {
  const { expected, diff } = props.submission
  if (!expected || !diff) {
    return new Set<number>()
  }
  return markedRowIndexes(expected.rows, diff.missingRows)
})
</script>

<template>
  <section class="space-y-4">
    <UAlert
      v-if="submission.status === 'error'"
      color="error"
      variant="subtle"
      icon="i-lucide-circle-x"
      title="The query failed."
      :description="submission.error ?? undefined"
    />
    <UAlert
      v-else-if="submission.status === 'match'"
      color="success"
      variant="subtle"
      icon="i-lucide-circle-check"
      title="Correct. The task is solved."
    />
    <UAlert
      v-else
      color="info"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      title="The result does not match the expected result."
    />

    <ResultDiffList
      v-if="submission.diff"
      :diff="submission.diff"
    />

    <p
      v-if="submission.result?.truncated"
      class="text-sm text-muted"
    >
      Only the first {{ submission.result.rows.length }} rows are shown.
    </p>

    <div
      v-if="submission.result"
      class="grid gap-4"
      :class="{ 'xl:grid-cols-2': submission.expected }"
    >
      <div>
        <h3 class="mb-2 text-sm font-medium text-muted">
          Your result
        </h3>
        <ResultTable
          :columns="submission.result.columns"
          :rows="submission.result.rows"
          :marked-rows="extraRowIndexes"
          :marked-columns="submission.diff?.extraColumns"
        />
      </div>
      <div v-if="submission.expected">
        <h3 class="mb-2 text-sm font-medium text-muted">
          Expected result
        </h3>
        <ResultTable
          :columns="submission.expected.columns"
          :rows="submission.expected.rows"
          :marked-rows="missingRowIndexes"
          :marked-columns="submission.diff?.missingColumns"
        />
      </div>
    </div>
  </section>
</template>
