<script setup lang="ts">
defineProps<{
  id: string
}>()
</script>

<template>
  <p class="demo-page">
    Товар <strong>{{ id }}</strong> — маршрут <code>/router/catalog/{{ id }}</code>
  </p>
  <p class="hint">Параметр пришёл через <code>props: true</code> в конфиге маршрута.</p>
</template>

<style scoped>
.demo-page {
  margin: 0 0 0.35rem;
  padding: 0.75rem;
  border: 1px dashed var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.hint {
  margin: 0;
  font-size: 0.9rem;
}

code {
  font-family: ui-monospace, monospace;
}
</style>
