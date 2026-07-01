<script setup lang="ts">
import { useSlots } from 'vue'

defineProps<{
  title: string
  description: string
  subtopics: string[]
  showPlaceholder?: boolean
}>()

const slots = useSlots()
</script>

<template>
  <article class="topic-page">
    <header class="topic-page__header">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
    </header>

    <section class="topic-page__section">
      <h2>Темы раздела</h2>
      <ul>
        <li v-for="subtopic in subtopics" :key="subtopic">{{ subtopic }}</li>
      </ul>
    </section>

    <section class="topic-page__section">
      <h2>Примеры</h2>
      <p v-if="showPlaceholder !== false && !slots.default" class="topic-page__placeholder">
        Интерактивные примеры будут добавлены на следующих шагах.
      </p>
      <slot />
    </section>
  </article>
</template>

<style scoped>
.topic-page__header {
  margin-bottom: 2rem;
}

.topic-page__header h1 {
  color: var(--color-heading);
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.topic-page__header p {
  color: var(--color-text);
  max-width: 60ch;
}

.topic-page__section {
  margin-bottom: 2rem;
}

.topic-page__section h2 {
  color: var(--color-heading);
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
}

.topic-page__section ul {
  padding-left: 1.25rem;
}

.topic-page__section li + li {
  margin-top: 0.35rem;
}

.topic-page__placeholder {
  padding: 1rem 1.25rem;
  border: 1px dashed var(--color-border);
  border-radius: 8px;
  background: var(--color-background-soft);
  color: var(--color-text);
}
</style>
