<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import { computed, h } from 'vue'

const props = defineProps<{
  columns: string[]
  rows: unknown[][]
  markedRows?: Set<number>
  markedColumns?: string[]
}>()

function cellText(value: unknown): string {
  if (typeof value === 'object') {
    return JSON.stringify(value)
  }
  return String(value)
}

const tableColumns = computed<TableColumn<unknown[]>[]>(() =>
  props.columns.map((name, index) => {
    const marked = props.markedColumns?.includes(name) ?? false
    return {
      id: String(index),
      header: name,
      accessorFn: row => row[index],
      cell: ({ getValue }) => {
        const value = getValue()
        return value === null ? h('span', { class: 'text-dimmed' }, 'NULL') : cellText(value)
      },
      meta: { class: { th: marked ? 'bg-blue-500/50' : '', td: marked ? 'bg-blue-500/40' : '' } }
    }
  })
)

const meta = computed(() => ({
  class: { tr: (row: { index: number }) => (props.markedRows?.has(row.index) ? 'bg-blue-600/40' : '') }
}))
</script>

<template>
  <UTable
    :data="rows"
    :columns="tableColumns"
    :meta="meta"
    empty="No rows."
    class="rounded-md border border-default font-mono"
    :ui="{ th: 'px-3 py-2', td: 'px-3 py-1.5 text-default' }"
  />
</template>
