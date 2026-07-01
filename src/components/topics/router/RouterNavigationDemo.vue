<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const route = useRoute()
const router = useRouter()

const routeInfo = computed(() => ({
  path: route.path,
  name: String(route.name ?? '—'),
  params: JSON.stringify(route.params),
  meta: JSON.stringify(route.meta),
}))
</script>

<template>
  <DemoCard
    title="Навигация и текущий маршрут"
    description="RouterLink и router.push меняют URL, а useRoute() даёт доступ к текущему маршруту."
  >
    <LessonKeyPoint>
      Компонент не парсит URL вручную — он читает <code>route.params</code>,
      <code>route.query</code> и <code>route.meta</code> из Vue Router.
    </LessonKeyPoint>

    <nav class="links">
      <RouterLink :to="{ name: 'router-demo-home' }">Главная</RouterLink>
      <RouterLink :to="{ name: 'router-demo-catalog' }">Каталог</RouterLink>
      <RouterLink :to="{ name: 'router-demo-lazy' }">Lazy</RouterLink>
      <RouterLink :to="{ name: 'router-demo-admin' }">Admin</RouterLink>
    </nav>

    <div class="info">
      <p><strong>path:</strong> {{ routeInfo.path }}</p>
      <p><strong>name:</strong> {{ routeInfo.name }}</p>
      <p><strong>params:</strong> {{ routeInfo.params }}</p>
      <p><strong>meta:</strong> {{ routeInfo.meta }}</p>
    </div>

    <button
      type="button"
      class="demo-btn--success"
      @click="router.push({ name: 'router-demo-product', params: { id: 'pinia' } })"
    >
      router.push({ name: 'router-demo-product', params: { id: 'pinia' } })
    </button>

    <LessonDetails>
      <ul>
        <li><code>RouterLink</code> создаёт ссылку с активным классом.</li>
        <li><code>router.push</code> — программная навигация.</li>
        <li><code>useRoute()</code> реактивен: UI обновляется при смене маршрута.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.links a {
  padding: 0.35rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  font-size: 0.85rem;
}

.links a.router-link-active {
  border-color: hsla(160, 100%, 37%, 0.6);
  background: hsla(160, 100%, 37%, 0.15);
}

.info {
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
}

.info p {
  margin: 0.2rem 0;
}
</style>
