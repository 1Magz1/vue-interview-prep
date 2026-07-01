<script setup lang="ts">
import { computed, ref, watch, watchEffect } from 'vue'
import DemoButtonLegend from '@/components/demo/DemoButtonLegend.vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const price = ref(1000)
const quantity = ref(1)
const watchLogs = ref<string[]>([])
const screenTick = ref(0)

// Счётчик без реактивности — иначе computed подпишется на него и уйдёт в цикл.
let computeRuns = 0
const displayRuns = ref(0)

const total = computed(() => {
  computeRuns += 1
  return price.value * quantity.value
})

watchEffect(() => {
  void total.value
  displayRuns.value = computeRuns
})

watch(price, (newValue, oldValue) => {
  watchLogs.value.unshift(`price: ${oldValue} → ${newValue}`)
  if (watchLogs.value.length > 4) watchLogs.value.pop()
})

function bumpPrice(): void {
  price.value += 500
}

function bumpQuantity(): void {
  quantity.value += 1
}

function refreshScreen(): void {
  screenTick.value += 1
}
</script>

<template>
  <DemoCard
    title="computed и watch"
    description="computed кеширует результат, watch реагирует на изменение конкретного источника."
  >
    <LessonKeyPoint>
      <code>computed</code> — это реактивное вычисляемое значение с кешем.
      <code>watch</code> — побочный эффект при изменении выбранного ref/reactive-поля.
    </LessonKeyPoint>

    <p><strong>Итого:</strong> {{ total }} ₽</p>
    <p><strong>computed пересчитался:</strong> {{ displayRuns }} раз</p>
    <p class="meta">Перерендеров экрана: {{ screenTick }}</p>

    <div class="actions">
      <button type="button" class="demo-btn--success" @click="bumpPrice">price + 500</button>
      <button type="button" class="demo-btn--success" @click="bumpQuantity">quantity + 1</button>
      <button type="button" class="demo-btn--warn" @click="refreshScreen">Обновить экран</button>
    </div>

    <p class="hint">
      Кнопка «Обновить экран» вызывает перерендер, но не меняет <code>price</code> и
      <code>quantity</code>, поэтому счётчик пересчётов не растёт.
    </p>

    <DemoButtonLegend />

    <ul v-if="watchLogs.length" class="logs">
      <li v-for="(log, index) in watchLogs" :key="index">{{ log }}</li>
    </ul>

    <LessonDetails>
      <ul>
        <li><code>computed</code> пересчитывается только когда меняются <code>price</code> или <code>quantity</code>.</li>
        <li>Повторное чтение <code>total</code> при перерендере берёт значение из кеша.</li>
        <li>
          Нельзя менять реактивный <code>ref</code> внутри <code>computed</code> — иначе он
          подпишется сам на себя и будет пересчитываться бесконечно.
        </li>
        <li><code>watch(price)</code> получает новое и старое значение.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.meta,
.hint {
  font-size: 0.9rem;
}

.hint {
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-background);
}

.logs {
  margin: 0;
  padding-left: 1.2rem;
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
}

code {
  font-family: ui-monospace, monospace;
  font-size: 0.85em;
}
</style>
