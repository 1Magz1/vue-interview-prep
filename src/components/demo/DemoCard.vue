<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <section class="demo-card">
    <header class="demo-card__header">
      <h3>{{ title }}</h3>
      <p v-if="description">{{ description }}</p>
    </header>
    <div class="demo-card__body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.demo-card {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-background-soft);
  overflow: hidden;
}

.demo-card__header {
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.demo-card__header h3 {
  color: var(--color-heading);
  font-size: 1rem;
  margin-bottom: 0.35rem;
}

.demo-card__header p {
  margin: 0;
  font-size: 0.9rem;
}

.demo-card__body {
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
</style>
