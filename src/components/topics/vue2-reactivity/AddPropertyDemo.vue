<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import DemoButtonLegend from '@/components/demo/DemoButtonLegend.vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import DemoFeedback from '@/components/demo/DemoFeedback.vue'
import DemoValuePair from '@/components/demo/DemoValuePair.vue'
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
const watcherState = ref('')
const memoryState = ref(toSnapshot(state))
const lastAction = ref('Нажмите кнопку, чтобы добавить новое поле')

const stop = watchEffect(() => {
  trackObject(state)
  watcherRuns.value += 1
  watcherState.value = toSnapshot(state)
})

onUnmounted(stop)

function syncMemory(): void {
  memoryState.value = JSON.stringify(state)
}

function addSurnameDirectly(): void {
  state.surname = 'Иванова'
  syncMemory()
  lastAction.value =
    'Прямое присваивание: в памяти появился surname, но watcher не обновился — UI не увидел новый ключ.'
}

function addSurnameWithVueSet(): void {
  vueSet(state, 'surname', 'Петрова')
  syncMemory()
  lastAction.value = 'Vue.set: watcher обновился, UI и память синхронизированы.'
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

    <DemoFeedback :message="lastAction" />

    <DemoValuePair
      ui-label="В watcher"
      :ui="watcherState"
      memory-label="В памяти"
      :memory="memoryState"
    />
    <p><strong>Watcher сработал:</strong> {{ watcherRuns }} раз</p>

    <div class="actions">
      <button type="button" class="demo-btn--warn" @click="addSurnameDirectly">
        Добавить surname напрямую
      </button>
      <button type="button" class="demo-btn--success" @click="addSurnameWithVueSet">
        Добавить surname через Vue.set
      </button>
    </div>

    <DemoButtonLegend />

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
</style>
