<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { topicGroups, getTopicsByGroup } from '@/data/topics'
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar__brand">
      <RouterLink to="/" class="sidebar__home">Глоссарий Vue</RouterLink>
      <p>Vue 2 → Vue 3</p>
    </div>

    <nav class="sidebar__nav">
      <section v-for="group in topicGroups" :key="group.id" class="sidebar__group">
        <h2>{{ group.title }}</h2>
        <ul>
          <li v-for="topic in getTopicsByGroup(group.id)" :key="topic.id">
            <RouterLink :to="topic.path">{{ topic.title }}</RouterLink>
          </li>
        </ul>
      </section>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  border-right: 1px solid var(--color-border);
  background: var(--color-background-soft);
  min-height: 100vh;
}

.sidebar__brand h1,
.sidebar__brand p {
  margin: 0;
}

.sidebar__home {
  display: inline-block;
  color: var(--color-heading);
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.sidebar__brand p {
  font-size: 0.85rem;
  color: var(--color-text);
}

.sidebar__group h2 {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.sidebar__group + .sidebar__group {
  margin-top: 1rem;
}

.sidebar__group ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar__group li + li {
  margin-top: 0.25rem;
}

.sidebar__group a {
  display: block;
  padding: 0.45rem 0.6rem;
  border-radius: 6px;
  color: var(--color-text);
}

.sidebar__group a:hover {
  background: var(--color-background-mute);
}

.sidebar__group a.router-link-active {
  background: hsla(160, 100%, 37%, 0.15);
  color: hsla(160, 100%, 30%, 1);
  font-weight: 600;
}
</style>
