<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import {
  createVue2LikeState,
  readArrayCopy,
  trackArray,
  trackObject,
  vueSet,
  watchEffect,
} from '@/utils/vue2Reactivity'

const state = createVue2LikeState<{ items: string[] }>({ items: ['Vue', 'React', 'Angular'] })
const watcherRuns = ref(0)
const reactiveItems = ref('')
const actualItems = ref(readArrayCopy(state.items).join(', '))
const lastAction = ref('Нажмите кнопку, чтобы изменить массив')

const stop = watchEffect(() => {
  trackObject(state)
  watcherRuns.value += 1
  reactiveItems.value = trackArray(state.items)
})

onUnmounted(stop)

function syncActualItems(message: string): void {
  actualItems.value = readArrayCopy(state.items).join(', ')
  lastAction.value = message
}

function setByIndex(): void {
  state.items[0] = 'Svelte'
  syncActualItems(
    'items[0] = "Svelte": массив в памяти изменился, но watcher не уведомлён, потому что индекс не перехватывается.',
  )
}

function pushItem(): void {
  state.items.push('Solid')
  syncActualItems('items.push("Solid"): сработал переопределённый push(), watcher обновился.')
}

function changeLength(): void {
  state.items.length = 1
  syncActualItems(
    'items.length = 1: длина изменилась напрямую, watcher не уведомлён.',
  )
}

function spliceItems(): void {
  state.items.splice(1, 1, 'Preact')
  syncActualItems('items.splice(1, 1, "Preact"): мутация через splice отслеживается.')
}

function setByVueSet(): void {
  vueSet(state.items, 0, 'Qwik')
  syncActualItems('Vue.set(items, 0, "Qwik"): Vue 2 внутри вызывает splice, поэтому это реактивно.')
}

function popItem(): void {
  state.items.pop()
  syncActualItems('items.pop(): переопределённый метод массива, watcher обновился.')
}

function resetItems(): void {
  state.items.splice(0, state.items.length, 'Vue', 'React', 'Angular')
  syncActualItems('Сброс: массив восстановлен через splice.')
}
</script>

<template>
  <DemoCard
    title="Ограничения массивов во Vue 2"
    description="Vue 2 отслеживает массив через переопределённые методы, а не через прямую запись по индексу."
  >
    <LessonKeyPoint>
      Vue 2 делает реактивным не сам массив целиком, а поле <code>items</code> и часть операций
      с массивом. Прямая запись <code>arr[i]</code> и изменение <code>length</code> остаются
      невидимыми для watcher-а.
    </LessonKeyPoint>

    <div class="stats">
      <p><strong>Массив в watcher:</strong> [{{ reactiveItems }}]</p>
      <p><strong>Реальный массив в памяти:</strong> [{{ actualItems }}]</p>
      <p><strong>Watcher сработал:</strong> {{ watcherRuns }} раз</p>
      <p class="last-action">{{ lastAction }}</p>
    </div>

    <div class="actions">
      <p class="actions__title">Не реактивно</p>
      <button type="button" class="danger" @click="setByIndex">items[0] = 'Svelte'</button>
      <button type="button" class="danger" @click="changeLength">items.length = 1</button>
    </div>

    <div class="actions">
      <p class="actions__title">Реактивно</p>
      <button type="button" class="success" @click="pushItem">items.push('Solid')</button>
      <button type="button" class="success" @click="popItem">items.pop()</button>
      <button type="button" class="success" @click="spliceItems">items.splice(1, 1, 'Preact')</button>
      <button type="button" class="success" @click="setByVueSet">Vue.set(items, 0, 'Qwik')</button>
      <button type="button" @click="resetItems">Сбросить массив</button>
    </div>

    <LessonDetails>
      <ol>
        <li>
          При <code>observe(state)</code> поле <code>items</code> получает getter/setter через
          <code>Object.defineProperty</code>.
        </li>
        <li>
          Если значение — массив, Vue 2 переопределяет методы
          <code>push</code>, <code>pop</code>, <code>splice</code> и другие мутаторы.
        </li>
        <li>
          После вызова такого метода вызывается <code>dep.notify()</code>, и watcher снова читает
          <code>state.items</code>.
        </li>
        <li>
          Запись <code>arr[0] = ...</code> обходит эти мутаторы, поэтому Dep не узнаёт об
          изменении.
        </li>
        <li>
          <code>Vue.set(arr, index, value)</code> внутри использует <code>splice</code>, поэтому
          такое изменение остаётся реактивным.
        </li>
      </ol>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.stats {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.last-action {
  margin-top: 0.35rem;
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  font-size: 0.9rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.actions__title {
  width: 100%;
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text);
}

button {
  padding: 0.5rem 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-background);
  color: var(--color-heading);
  cursor: pointer;
}

button.success {
  border-color: hsla(160, 100%, 37%, 0.55);
  background: hsla(160, 100%, 37%, 0.12);
}

button.danger {
  border-color: hsla(0, 70%, 55%, 0.45);
  background: hsla(0, 70%, 55%, 0.1);
}

code {
  font-family: ui-monospace, monospace;
  font-size: 0.85em;
}
</style>
