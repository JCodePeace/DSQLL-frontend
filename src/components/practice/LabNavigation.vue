<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { computed } from 'vue'
import type { TaskSummary, Topic } from '../../api/types'

const props = defineProps<{
  topics: Topic[]
  tasks: TaskSummary[]
  selectedTaskId?: number
  solved: number[]
}>()

// One group per topic: the topic title as a label, its tasks as links.
const items = computed<NavigationMenuItem[][]>(() =>
  props.topics.map(topic => [
    { label: topic.title, type: 'label' },
    ...props.tasks
      .filter(task => task.topicId === topic.id)
      .map(task => ({
        label: task.title,
        to: { path: '/', query: { task: String(task.id) } },
        active: task.id === props.selectedTaskId,
        icon: props.solved.includes(task.id) ? 'i-lucide-circle-check' : 'i-lucide-circle'
      }))
  ])
)
</script>

<template>
  <nav aria-label="Labs">
    <UNavigationMenu
      :items="items"
      orientation="vertical"
    />
  </nav>
</template>
