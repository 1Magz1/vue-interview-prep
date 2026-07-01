<script setup lang="ts">
defineProps<{
  uiLabel?: string
  ui: string | number
  memoryLabel?: string
  memory: string | number
}>()
</script>

<template>
  <div class="demo-value-pair">
    <p><strong>{{ uiLabel ?? 'В UI' }}:</strong> {{ ui }}</p>
    <p><strong>{{ memoryLabel ?? 'В памяти' }}:</strong> {{ memory }}</p>
  </div>
</template>

<style scoped>
.demo-value-pair p {
  margin: 0.15rem 0;
  font-size: 0.9rem;
}
</style>
