<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useColorMode } from '@vueuse/core'

const colorMode = useColorMode()
const themeColor = computed(() => colorMode.value === 'dark' ? '#18181b' : '#ffffff')

useHead({
  meta: [
    { name: 'theme-color', content: themeColor }
  ]
})
</script>

<template>
  <Suspense>
    <UApp>
      <UHeader
        title="DB Learning System"
        to="/"
      >
        <template #right>
          <UColorModeButton />
        </template>
      </UHeader>

      <UMain>
        <RouterView />
      </UMain>

      <UFooter>
        <template #left>
          <p class="text-sm text-muted">
            Built for teaching purposes.
          </p>
        </template>
      </UFooter>
    </UApp>
  </Suspense>
</template>
