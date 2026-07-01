<script setup lang="ts">
import { computed, ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const differences = [
  {
    id: 'reactivity',
    title: 'Реактивность',
    vue2: 'Object.defineProperty, Vue.set для новых ключей',
    vue3: 'Proxy, динамические ключи без Vue.set',
  },
  {
    id: 'api',
    title: 'API',
    vue2: 'Options API как основной стиль',
    vue3: 'Composition API + Options API',
  },
  {
    id: 'state',
    title: 'Состояние',
    vue2: 'Vuex',
    vue3: 'Pinia',
  },
  {
    id: 'filters',
    title: 'Filters',
    vue2: 'Поддерживаются',
    vue3: 'Удалены',
  },
  {
    id: 'lifecycle',
    title: 'Lifecycle',
    vue2: 'beforeDestroy / destroyed',
    vue3: 'beforeUnmount / unmounted',
  },
  {
    id: 'events',
    title: 'События',
    vue2: '$on / $off / $once на экземпляре',
    vue3: 'Event bus через экземпляр убран',
  },
]

const activeId = ref(differences[0]?.id ?? 'reactivity')
const active = computed(() => differences.find((item) => item.id === activeId.value) ?? differences[0])
</script>

<template>
  <DemoCard
    title="Vue 2 vs Vue 3"
    description="Ключевые отличия, которые важно понимать при чтении legacy-кода и миграции."
  >
    <LessonKeyPoint>
      Vue 3 — не «другой фреймворк», а эволюция Vue 2: та же идея компонентов, но другая
      реализация реактивности и более гибкий API.
    </LessonKeyPoint>

    <div class="diff">
      <div class="diff__tabs">
        <button
          v-for="item in differences"
          :key="item.id"
          type="button"
          :class="{ active: item.id === activeId }"
          @click="activeId = item.id"
        >
          {{ item.title }}
        </button>
      </div>

      <div v-if="active" class="diff__panel">
        <div>
          <p class="panel__label">Vue 2</p>
          <p>{{ active.vue2 }}</p>
        </div>
        <div>
          <p class="panel__label">Vue 3</p>
          <p>{{ active.vue3 }}</p>
        </div>
      </div>
    </div>

    <LessonDetails>
      <p>
        При миграции обычно начинают с обновления сборки и зависимостей, затем постепенно
        переписывают проблемные места: Vue.set, filters, event bus, Vuex → Pinia.
      </p>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.diff__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.75rem;
}

.diff__tabs button {
  padding: 0.4rem 0.7rem;
  border-radius: 999px;
  font-size: 0.85rem;
}

.diff__tabs button.active {
  border-color: hsla(160, 100%, 37%, 0.6);
  background: hsla(160, 100%, 37%, 0.15);
  color: hsla(160, 100%, 30%, 1);
}

.diff__panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.75rem;
}

.diff__panel div {
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.panel__label {
  margin: 0 0 0.35rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text);
}
</style>
