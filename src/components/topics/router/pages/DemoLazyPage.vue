<script setup lang="ts">
import { onMounted, ref } from 'vue'

const loadedAt = ref('')

onMounted(() => {
  loadedAt.value = new Date().toLocaleTimeString('ru-RU')
})
</script>

<template>
  <p class="demo-page">
    Лениво загруженная страница <code>/router/lazy</code>
  </p>
  <p class="hint">Компонент подключён через <code>() => import(...)</code> и смонтирован в {{ loadedAt }}.</p>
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
