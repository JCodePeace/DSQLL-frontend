<script setup lang="ts">
import { PostgreSQL, sql } from '@codemirror/lang-sql'
import { basicSetup, EditorView } from 'codemirror'
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'

const query = defineModel<string>({ required: true })

const emit = defineEmits<{
  submit: []
}>()

const editorEl = ref<HTMLDivElement>()
const view = shallowRef<EditorView>()

// Colors come from the Nuxt UI variables, so the editor follows light and dark mode.
const theme = EditorView.theme({
  '&': { backgroundColor: 'var(--ui-bg)', color: 'var(--ui-text)', fontSize: '14px' },
  '.cm-scroller': { fontFamily: 'var(--font-mono)', minHeight: '12rem' },
  '.cm-gutters': { backgroundColor: 'var(--ui-bg-elevated)', color: 'var(--ui-text-dimmed)', border: 'none' },
  '.cm-activeLineGutter, .cm-activeLine': { backgroundColor: 'color-mix(in oklab, var(--ui-bg-accented) 40%, transparent)' },
  '.cm-cursor': { borderLeftColor: 'var(--ui-text)' },
  '&.cm-focused': { outline: 'none' }
})

// Ctrl+Enter (Cmd+Enter on macOS) submits the query.
const submitKey = EditorView.domEventHandlers({
  keydown: event => {
    if (event.key !== 'Enter' || !(event.ctrlKey || event.metaKey)) {
      return false
    }
    event.preventDefault()
    emit('submit')
    return true
  }
})

onMounted(() => {
  view.value = new EditorView({
    doc: query.value,
    parent: editorEl.value,
    extensions: [
      submitKey,
      basicSetup,
      sql({ dialect: PostgreSQL }),
      theme,
      EditorView.updateListener.of(update => {
        if (update.docChanged) {
          query.value = update.state.doc.toString()
        }
      })
    ]
  })
})

onBeforeUnmount(() => view.value?.destroy())

// Replaces the text when the model changes from outside, e.g. on a task switch.
watch(query, value => {
  const editor = view.value
  if (editor && value !== editor.state.doc.toString()) {
    editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: value } })
  }
})

// Moves the cursor to a 1-based character position, e.g. of a PostgreSQL error.
function focusAt(position: number) {
  const editor = view.value
  if (!editor) {
    return
  }
  const anchor = Math.min(Math.max(position - 1, 0), editor.state.doc.length)
  editor.dispatch({ selection: { anchor }, scrollIntoView: true })
  editor.focus()
}

defineExpose({ focusAt })
</script>

<template>
  <div
    ref="editorEl"
    class="overflow-hidden rounded-md border border-default focus-within:border-primary"
  />
</template>
