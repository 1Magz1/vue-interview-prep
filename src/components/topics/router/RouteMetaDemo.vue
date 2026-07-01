<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const route = useRoute()

const metaTitle = computed(() => String(route.meta.title ?? '—'))
const requiresAuth = computed(() => Boolean(route.meta.requiresAuth))
</script>

<template>
  <DemoCard
    title="Route meta"
    description="В meta можно хранить произвольные данные маршрута: заголовок, права, роли."
  >
    <LessonKeyPoint>
      <code>meta</code> — это объект, доступный в guard-ах и в компонентах через
      <code>useRoute().meta</code>.
    </LessonKeyPoint>

    <div class="info">
      <p><strong>meta.title:</strong> {{ metaTitle }}</p>
      <p><strong>meta.requiresAuth:</strong> {{ requiresAuth }}</p>
      <p><strong>Текущий path:</strong> {{ route.path }}</p>
    </div>

    <LessonDetails>
      <ul>
        <li>Meta наследуется дочерними маршрутами, если не переопределено.</li>
        <li>Guard читает meta до входа на страницу.</li>
        <li>Meta удобно использовать для title страницы, breadcrumbs и ACL.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.info {
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
  font-size: 0.9rem;
}

.info p {
  margin: 0.2rem 0;
}
</style>
