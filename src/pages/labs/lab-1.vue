<template>
  <div class="space-y-20">
    <LabDescription>
      <template #header>
        {{ lab1.title }}
      </template>
      <template #body>
        <div
          class="prose dark:prose-invert max-w-none"
          v-html="description"
        />
      </template>
    </LabDescription>
    <LabTasks
      :parts="lab1.parts"
      :completed="completed"
      :selected-task-id="selectedTaskId"
      @select="selectedTaskId = $event"
    />
    <LabEditor
      :initial-queries="[lab1.setup]"
      :task="selectedTask"
      @checked="onChecked"
    />
  </div>
</template>
<script setup lang="ts">
import MarkdownIt from "markdown-it";
import { computed, ref } from "vue";
import LabDescription from '../../components/labs/LabDescription.vue';
import LabEditor from '../../components/labs/LabEditor.vue';
import LabTasks from '../../components/labs/LabTasks.vue';
import type { TaskCheckResult } from "../../labs/check-task";
import { lab1 } from "../../labs/lab-1";
import type { LabTask } from "../../labs/types";
import { useLabProgress } from "../../labs/use-lab-progress";

const md = new MarkdownIt();
const description = md.render(lab1.description);

const { completed, markCompleted } = useLabProgress(lab1.id);

const selectedTaskId = ref(lab1.parts[0]?.tasks[0]?.id);
const selectedTask = computed(() =>
  lab1.parts.flatMap(part => part.tasks).find(task => task.id === selectedTaskId.value)
);

function onChecked(task: LabTask, result: TaskCheckResult) {
  if (result.passed) {
    markCompleted(task.id);
  }
}
</script>
