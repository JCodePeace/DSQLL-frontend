<template>
  <div>
    <UHeader>
      <template #title>
        <slot name="header" />
      </template>
    </UHeader>
    <UContainer>
      <slot name="body" />
    </UContainer>
  </div>
</template>
<script setup lang="ts"></script>
