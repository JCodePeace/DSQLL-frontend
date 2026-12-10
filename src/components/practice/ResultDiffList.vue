<script setup lang="ts">
import type { PageFeatureProps } from '@nuxt/ui'
import { computed } from 'vue'
import type { SubmissionDiff } from '../../api/types'

const props = defineProps<{
  diff: SubmissionDiff
}>()

const items = computed(() => {
  const list: PageFeatureProps[] = []
  if (props.diff.missingColumns.length > 0) {
    list.push({ title: 'Missing columns', description: props.diff.missingColumns.join(', '), icon: 'i-lucide-columns-3' })
  }
  if (props.diff.extraColumns.length > 0) {
    list.push({ title: 'Extra columns', description: props.diff.extraColumns.join(', '), icon: 'i-lucide-columns-3' })
  }
  if (props.diff.missingRows.length > 0) {
    list.push({ title: `Missing rows: ${props.diff.missingRows.length}`, description: 'Marked in the expected result', icon: 'i-lucide-rows-3' })
  }
  if (props.diff.extraRows.length > 0) {
    list.push({ title: `Extra rows: ${props.diff.extraRows.length}`, description: 'Marked in your result', icon: 'i-lucide-rows-3' })
  }
  if (props.diff.orderMismatch) {
    list.push({ title: 'Wrong row order', description: 'The rows are correct, but the order is not.', icon: 'i-lucide-arrow-down-up' })
  }
  return list
})
</script>

<template>
  <UPageList
    v-if="items.length > 0"
    class="gap-3"
  >
    <UPageFeature
      v-for="item in items"
      :key="item.title"
      v-bind="item"
    />
  </UPageList>
</template>
