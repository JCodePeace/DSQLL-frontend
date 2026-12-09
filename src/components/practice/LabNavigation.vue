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

const items = computed(() => {
  const groups: NavigationMenuItem[][] = []
  for (const topic of props.topics) {
    const topicTasks = props.tasks.filter(task => task.topicId === topic.id)
    const links: NavigationMenuItem[] = topicTasks.map(task => ({
      label: task.title,
      to: { path: '/', query: { task: String(task.id) } },
      active: task.id === props.selectedTaskId,
      icon: props.solved.includes(task.id) ? 'i-lucide-circle-check' : 'i-lucide-circle'
    }))
    groups.push([{ label: topic.title, type: 'label' }, ...links])
  }
  return groups
})
</script>

<template>
  <nav aria-label="Labs">
    <UNavigationMenu
      :items="items"
      orientation="vertical"
    />
  </nav>
</template>
