<template>
  <UContainer class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-semibold">
        Tasks
      </h2>
      <UBadge
        :label="`${completedCount} / ${taskCount} completed`"
        :color="completedCount === taskCount ? 'success' : 'neutral'"
        variant="subtle"
      />
    </div>

    <div
      v-for="part in parts"
      :key="part.title"
      class="space-y-2"
    >
      <h3 class="font-medium">
        {{ part.title }}
      </h3>
      <button
        v-for="task in part.tasks"
        :key="task.id"
        type="button"
        class="
          flex w-full items-start gap-3 rounded-md border p-3 text-left text-sm
          transition-colors
        "
        :class="task.id === selectedTaskId ? 'border-primary bg-elevated' : `
          border-default
          hover:bg-elevated/50
        `"
        @click="emit('select', task.id)"
      >
        <UIcon
          :name="completed.includes(task.id) ? 'i-lucide-circle-check' : 'i-lucide-circle'"
          class="mt-0.5 size-5 shrink-0"
          :class="completed.includes(task.id) ? 'text-success' : 'text-muted'"
        />
        <span>
          <span class="font-medium">{{ taskNumbers[task.id] }}.</span>
          <!-- eslint-disable-next-line vue/no-v-html -- task text comes from local lab files -->
          <span v-html="md.renderInline(task.text)" />
        </span>
      </button>
    </div>
  </UContainer>
</template>
<script setup lang="ts">
import MarkdownIt from 'markdown-it';
import { computed } from 'vue';
import type { LabPart } from '../../labs/types';

const props = defineProps<{
  parts: LabPart[]
  completed: string[]
  selectedTaskId?: string
}>()

const emit = defineEmits<{
  select: [taskId: string]
}>()

const md = new MarkdownIt();

const tasks = computed(() => props.parts.flatMap(part => part.tasks));
const taskCount = computed(() => tasks.value.length);
const completedCount = computed(() => tasks.value.filter(t => props.completed.includes(t.id)).length);
const taskNumbers = computed(() => Object.fromEntries(tasks.value.map((t, i) => [t.id, i + 1])));
</script>
