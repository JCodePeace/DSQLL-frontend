<template>
  <div>
    <UContainer>
      <div
        ref="editorEl"
        class="overflow-hidden rounded-md border border-default"
      />

      <div class="flex gap-2">
        <UButton
          label="Run"
          icon="i-lucide-play"
          :loading="running"
          @click="runFromEditor"
        />
        <UButton
          v-if="task"
          label="Check"
          icon="i-lucide-check"
          color="neutral"
          variant="outline"
          :loading="checking"
          @click="checkFromEditor"
        />
      </div>

      <UAlert
        v-if="checkResult"
        :color="checkResult.passed ? 'success' : 'warning'"
        variant="subtle"
        :title="checkResult.passed ? 'Correct! Task completed.' : 'Not quite right'"
        :description="checkResult.passed ? undefined : checkResult.reason"
      />

      <UAlert
        v-if="error"
        color="error"
        variant="subtle"
        :description="error"
      />

      <table
        v-else-if="result"
        class="w-full text-sm"
      >
        <thead>
          <tr>
            <th
              v-for="field in result.fields"
              :key="field.name"
              class="border-b border-default p-2 text-left"
            >
              {{ field.name }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, i) in result.rows"
            :key="i"
          >
            <td
              v-for="field in result.fields"
              :key="field.name"
              class="border-b border-default p-2"
            >
              {{ row[field.name] }}
            </td>
          </tr>
        </tbody>
      </table>
    </UContainer>
  </div>
</template>
<script setup lang="ts">
import { PostgreSQL, sql } from '@codemirror/lang-sql';
import { PGlite, Results } from '@electric-sql/pglite';
import { basicSetup, EditorView } from 'codemirror';
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue';
import { checkTask, type TaskCheckResult } from '../../labs/check-task';
import type { LabTask } from '../../labs/types';

const props = defineProps<{
  initialQueries: string[]
  task?: LabTask
}>()

const emit = defineEmits<{
  checked: [task: LabTask, result: TaskCheckResult]
}>()

const db = new PGlite();
// Separate database with untouched data, so edits made in the editor do not affect checking
let checkerDb: Promise<PGlite> | undefined;

const editorEl = ref<HTMLDivElement>();
const editor = shallowRef<EditorView>();
const result = shallowRef<Results<Record<string, unknown>>>();
const error = ref("");
const running = ref(false);
const checking = ref(false);
const checkResult = shallowRef<TaskCheckResult>();

const initialValue = "\n".repeat(15);

watch(() => props.task?.id, () => {
  checkResult.value = undefined;
});

onMounted(() => {
  editor.value = new EditorView({
    doc: initialValue,
    extensions: [basicSetup, sql({ dialect: PostgreSQL })],
    parent: editorEl.value,
  });

  props.initialQueries.forEach(query => {
    runQuery(query, false)
  });
});

onBeforeUnmount(() => editor.value?.destroy());

async function runFromEditor() {
  if (!editor.value) {
    return;
  }

  running.value = true;
  error.value = "";

  runQuery(editor.value.state.doc.toString())
}

async function checkFromEditor() {
  const task = props.task;
  const query = editor.value?.state.doc.toString();
  if (!task || !query?.trim()) {
    return;
  }

  checking.value = true;
  error.value = "";
  checkResult.value = undefined;

  try {
    await runQuery(query);
    checkResult.value = await checkTask(await getCheckerDb(), task, query);
    emit('checked', task, checkResult.value);
  } finally {
    checking.value = false;
  }
}

function getCheckerDb() {
  checkerDb ??= (async () => {
    const checker = new PGlite();
    for (const query of props.initialQueries) {
      await checker.exec(query);
    }
    return checker;
  })();
  return checkerDb;
}

async function runQuery(query?: string, showResults: boolean = true) {
  if (!query) {
    return;
  }

  try {
    // exec runs every statement in the editor; show the last one that returned columns
    const results = await db.exec(query);
    if (showResults) {
      result.value = results.filter((r) => r.fields.length > 0).pop();
    }
  } catch (e) {
    result.value = undefined;
    error.value = e instanceof Error ? e.message : String(e);
  } finally {
    running.value = false;
  }
}
</script>
