<script setup lang="ts">
import { computed } from 'vue'
import type { Task } from '../../api/types'
import { renderMarkdown } from '../../utils/markdown'

const props = defineProps<{
  task: Task
}>()

const description = computed(() => renderMarkdown(props.task.description))
</script>

<template>
  <section class="space-y-4">
    <div class="flex flex-wrap items-center gap-3">
      <h2 class="text-xl font-semibold text-highlighted">
        {{ task.title }}
      </h2>
      <UBadge
        v-if="task.requiresOrder"
        label="Row order is checked"
        color="neutral"
        variant="subtle"
      />
    </div>

    <!-- eslint-disable vue/no-v-html -- markdown-it with html disabled -->
    <div
      class="prose prose-sm max-w-none dark:prose-invert"
      v-html="description"
    />
    <!-- eslint-enable vue/no-v-html -->

    <div v-if="task.schemaDescription">
      <h3 class="mb-2 text-sm font-medium text-muted">
        Schema
      </h3>
      <pre class="overflow-x-auto rounded-md bg-elevated p-3 font-mono text-sm">{{ task.schemaDescription }}</pre>
    </div>
  </section>
</template>
