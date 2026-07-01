<script setup lang="ts">
import { inject, type Ref } from 'vue'

const props = defineProps<{
  themeKey: symbol
}>()

const theme = inject<Ref<'light' | 'dark'>>(props.themeKey)
</script>

<template>
  <div class="consumer">
    <p><strong>Дочерний компонент через inject:</strong> {{ theme ?? 'не найдено' }}</p>
    <p class="hint">Значение приходит без props, напрямую из provide родителя.</p>
  </div>
</template>

<style scoped>
.consumer {
  margin-top: 0.75rem;
  padding: 0.75rem;
  border: 1px dashed var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.hint {
  margin: 0.35rem 0 0;
  font-size: 0.85rem;
}
</style>
