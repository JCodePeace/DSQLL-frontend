<template>
  <UContainer class="py-8">
    <div
      class="prose dark:prose-invert max-w-none"
      v-html="result"
    />
  </UContainer>
</template>
<script setup lang="ts">
import MarkdownIt from "markdown-it";
import lesson from "../../lessons/lesson-1.md?raw";

// html: true is needed for <details> in the lesson; only trusted local files are rendered here
const md = new MarkdownIt({ html: true });
const result = md.render(lesson);
</script>
