<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<template>
  <details class="lesson-details">
    <summary>{{ title ?? 'Как это работает под капотом' }}</summary>
    <div class="lesson-details__body">
      <slot />
    </div>
  </details>
</template>

<style scoped>
.lesson-details {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.lesson-details summary {
  padding: 0.75rem 1rem;
  cursor: pointer;
  color: var(--color-heading);
  font-weight: 600;
  list-style-position: outside;
}

.lesson-details__body {
  padding: 0 1rem 1rem;
  color: var(--color-text);
  font-size: 0.92rem;
  line-height: 1.6;
}

.lesson-details__body :deep(ul),
.lesson-details__body :deep(ol) {
  padding-left: 1.25rem;
}

.lesson-details__body :deep(li + li) {
  margin-top: 0.35rem;
}

.lesson-details__body :deep(code) {
  font-family: ui-monospace, monospace;
  font-size: 0.88em;
}
</style>
