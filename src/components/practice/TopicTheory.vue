<script setup lang="ts">
import { computed } from 'vue'
import type { Topic } from '../../api/types'
import { renderMarkdown } from '../../utils/markdown'

const props = defineProps<{
  topic: Topic
}>()

// The theory starts with its own "# Title" line, which the page header already shows.
const theory = computed(() => renderMarkdown(props.topic.theoryMd.replace(/^#\s+.*\n+/, '')))
</script>

<template>
  <section>
    <UPageHeader
      :title="topic.title"
      :ui="{ root: 'border-none py-0' }"
    />
    <!-- eslint-disable vue/no-v-html -- markdown-it with html disabled -->
    <div
      v-if="topic.theoryMd"
      class="mt-4 prose prose-sm max-w-none dark:prose-invert"
      v-html="theory"
    />
    <!-- eslint-enable vue/no-v-html -->
  </section>
</template>
