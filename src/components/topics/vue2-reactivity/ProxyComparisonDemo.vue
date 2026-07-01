<script setup lang="ts">
import { onUnmounted, reactive, ref, watchEffect as vue3WatchEffect } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import {
  createVue2LikeState,
  toSnapshot,
  trackObject,
  vueSet,
  watchEffect as vue2WatchEffect,
} from '@/utils/vue2Reactivity'

const vue2State = createVue2LikeState<{ title: string; tags?: string[] }>({ title: 'Пост' })
const vue3State = reactive<{ title: string; tags?: string[] }>({ title: 'Пост' })

const vue2Updates = ref(0)
const vue3Updates = ref(0)
const vue2Snapshot = ref('')
const vue3Snapshot = ref('')

const stopVue2Watcher = vue2WatchEffect(() => {
  trackObject(vue2State)
  vue2Updates.value += 1
  vue2Snapshot.value = toSnapshot(vue2State)
})

onUnmounted(stopVue2Watcher)

vue3WatchEffect(() => {
  vue3Updates.value += 1
  vue3Snapshot.value = JSON.stringify(vue3State)
})

function addTagVue2(): void {
  vueSet(vue2State, 'tags', ['vue2'])
}

function addTagVue3(): void {
  vue3State.tags = ['vue3']
}
</script>

<template>
  <DemoCard
    title="Vue 2 vs Vue 3: Proxy"
    description="Vue 3 перехватывает любые операции с объектом, а Vue 2 — только заранее объявленные ключи."
  >
    <LessonKeyPoint>
      Vue 2 работает на уровне отдельных свойств, Vue 3 — на уровне всего объекта через
      <code>Proxy</code>. Поэтому во Vue 3 исчезла необходимость в <code>Vue.set</code>.
    </LessonKeyPoint>

    <div class="compare">
      <div class="compare__col">
        <h4>Vue 2 (defineProperty)</h4>
        <p><strong>Объект:</strong> {{ vue2Snapshot }}</p>
        <p><strong>Обновлений:</strong> {{ vue2Updates }}</p>
        <button type="button" @click="addTagVue2">Добавить tags через Vue.set</button>
      </div>

      <div class="compare__col">
        <h4>Vue 3 (Proxy)</h4>
        <p><strong>Объект:</strong> {{ vue3Snapshot }}</p>
        <p><strong>Обновлений:</strong> {{ vue3Updates }}</p>
        <button type="button" @click="addTagVue3">Добавить tags напрямую</button>
      </div>
    </div>

    <LessonDetails>
      <ul>
        <li>
          Vue 2: новый ключ нужно делать реактивным вручную через <code>Vue.set</code>.
        </li>
        <li>
          Vue 3: <code>Proxy</code> перехватывает <code>set</code>, <code>deleteProperty</code> и
          чтение вложенных объектов.
        </li>
        <li>
          Поэтому во Vue 3 можно писать <code>state.tags = [...]</code> без дополнительных API.
        </li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.compare {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.compare__col {
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.compare__col h4 {
  color: var(--color-heading);
  margin-bottom: 0.5rem;
}

button {
  margin-top: 0.5rem;
  padding: 0.5rem 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-background-soft);
  color: var(--color-heading);
  cursor: pointer;
}
</style>
