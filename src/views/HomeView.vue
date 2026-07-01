<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { topicGroups, getTopicsByGroup } from '@/data/topics'
</script>

<template>
  <main class="home">
    <header class="home__hero">
      <h1>Vue Interview Preparation</h1>
      <p>
        Practical examples and explanations for middle+ and senior frontend interviews.
        Covers Vue 2, Options API, reactivity internals, Vue 3, and ecosystem topics.
      </p>
    </header>

    <section v-for="group in topicGroups" :key="group.id" class="home__group">
      <h2>{{ group.title }}</h2>
      <ul class="home__topics">
        <li v-for="topic in getTopicsByGroup(group.id)" :key="topic.id">
          <RouterLink :to="topic.path" class="home__card">
            <strong>{{ topic.title }}</strong>
            <span>{{ topic.description }}</span>
          </RouterLink>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.home {
  max-width: 900px;
}

.home__hero {
  margin-bottom: 2.5rem;
}

.home__hero h1 {
  color: var(--color-heading);
  font-size: 2.25rem;
  margin-bottom: 0.75rem;
}

.home__hero p {
  max-width: 65ch;
}

.home__group + .home__group {
  margin-top: 2rem;
}

.home__group h2 {
  color: var(--color-heading);
  font-size: 1.1rem;
  margin-bottom: 0.75rem;
}

.home__topics {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.75rem;
}

.home__card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1rem 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-background-soft);
  color: var(--color-text);
}

.home__card strong {
  color: var(--color-heading);
}

.home__card:hover {
  border-color: hsla(160, 100%, 37%, 0.5);
  background: hsla(160, 100%, 37%, 0.08);
}
</style>
