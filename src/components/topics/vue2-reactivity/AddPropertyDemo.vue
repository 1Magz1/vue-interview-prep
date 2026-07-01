<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import {
  createVue2LikeState,
  toSnapshot,
  trackObject,
  vueSet,
  watchEffect,
} from '@/utils/vue2Reactivity'

const state = createVue2LikeState<{ name: string; surname?: string }>({ name: 'Анна' })
const watcherRuns = ref(0)
const serializedState = ref('')
const lastAction = ref('Нажмите кнопку, чтобы добавить новое поле')

const stop = watchEffect(() => {
  trackObject(state)
  watcherRuns.value += 1
  serializedState.value = toSnapshot(state)
})

onUnmounted(stop)

function addSurnameDirectly(): void {
  state.surname = 'Иванова'
  lastAction.value =
    'Прямое присваивание добавило поле в объект, но watcher не подписан на новый ключ.'
}

function addSurnameWithVueSet(): void {
  vueSet(state, 'surname', 'Петрова')
  lastAction.value = 'Vue.set создал реактивный getter/setter и уведомил watcher.'
}
</script>

<template>
  <DemoCard
    title="Ограничение: новое свойство без Vue.set"
    description="defineProperty нельзя «донавесить» на ключ, который появился после observe()."
  >
    <LessonKeyPoint>
      Vue 2 реактивен только для ключей, которые существовали в момент инициализации
      <code>data</code>. Новые поля нужно добавлять через <code>Vue.set</code>.
    </LessonKeyPoint>

    <p><strong>Объект в watcher:</strong> {{ serializedState }}</p>
    <p><strong>Watcher сработал:</strong> {{ watcherRuns }} раз</p>
    <p class="last-action">{{ lastAction }}</p>

    <div class="actions">
      <button type="button" @click="addSurnameDirectly">
        Добавить surname напрямую
      </button>
      <button type="button" class="primary" @click="addSurnameWithVueSet">
        Добавить surname через Vue.set
      </button>
    </div>

    <LessonDetails>
      <ol>
        <li>
          <code>observe()</code> оборачивает только те ключи, которые уже есть в объекте.
        </li>
        <li>
          Прямое <code>obj.newKey = value</code> создаёт обычное поле без getter/setter.
        </li>
        <li>
          <code>Vue.set(obj, key, value)</code> вызывает <code>defineReactive</code> для нового
          ключа.
        </li>
        <li>
          Затем уведомляется object-level <code>Dep</code>, и watcher перечитывает объект.
        </li>
      </ol>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.last-action {
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  font-size: 0.9rem;
}

button {
  padding: 0.5rem 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-background);
  color: var(--color-heading);
  cursor: pointer;
}

button.primary {
  border-color: hsla(160, 100%, 37%, 0.6);
  background: hsla(160, 100%, 37%, 0.12);
}
</style>
