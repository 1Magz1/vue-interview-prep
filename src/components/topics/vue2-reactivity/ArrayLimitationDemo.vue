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

    <DemoFeedback :message="lastAction" />

    <DemoValuePair
      ui-label="Массив в watcher"
      :ui="`[${reactiveItems}]`"
      memory-label="Массив в памяти"
      :memory="`[${actualItems}]`"
    />
    <p><strong>Watcher сработал:</strong> {{ watcherRuns }} раз</p>

    <div class="actions">
      <button type="button" class="demo-btn--warn" @click="setByIndex">items[0] = 'Svelte'</button>
      <button type="button" class="demo-btn--warn" @click="changeLength">items.length = 1</button>
    </div>

    <div class="actions">
      <button type="button" class="demo-btn--success" @click="pushItem">items.push('Solid')</button>
      <button type="button" class="demo-btn--success" @click="popItem">items.pop()</button>
      <button type="button" class="demo-btn--success" @click="spliceItems">
        items.splice(1, 1, 'Preact')
      </button>
      <button type="button" class="demo-btn--success" @click="setByVueSet">
        Vue.set(items, 0, 'Qwik')
      </button>
      <button type="button" @click="resetItems">Сбросить массив</button>
    </div>

    <DemoButtonLegend />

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
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
