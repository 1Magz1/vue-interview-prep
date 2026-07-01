<script setup lang="ts">
import { ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import DemoFeedback from '@/components/demo/DemoFeedback.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
const lastAction = ref('Нажмите кнопку, чтобы увидеть изменение store.')
const isLoading = ref(false)

function increment(): void {
  counter.increment()
  lastAction.value = 'Action increment() изменила state, getter пересчитался автоматически.'
}

function patchCount(): void {
  counter.$patch((state) => {
    state.count += 5
    state.history.unshift({ label: '$patch +5', value: state.count })
  })
  lastAction.value = '$patch изменил несколько частей state одной транзакцией.'
}

async function incrementLater(): Promise<void> {
  isLoading.value = true
  lastAction.value = 'Async action запущена: store можно менять после await.'
  await counter.incrementLater()
  isLoading.value = false
  lastAction.value = 'Async action завершилась и обновила общий state.'
}
</script>

<template>
  <DemoCard
    title="State, getters, actions"
    description="Pinia store хранит состояние вне компонента, а компонент читает его как обычный реактивный объект."
  >
    <LessonKeyPoint>
      <code>state</code> — источник данных, <code>getters</code> — производные значения,
      <code>actions</code> — методы с бизнес-логикой и async-операциями.
    </LessonKeyPoint>

    <div class="metrics">
      <p><strong>count:</strong> {{ counter.count }}</p>
      <p><strong>step:</strong> {{ counter.step }}</p>
      <p><strong>doubleCount getter:</strong> {{ counter.doubleCount }}</p>
      <p><strong>status getter:</strong> {{ counter.status }}</p>
    </div>

    <DemoFeedback :message="lastAction" />

    <div class="actions">
      <button type="button" class="demo-btn--success" @click="increment">counter.increment()</button>
      <button type="button" @click="counter.decrement">counter.decrement()</button>
      <button type="button" @click="counter.setStep(counter.step === 1 ? 3 : 1)">
        step: {{ counter.step === 1 ? '3' : '1' }}
      </button>
      <button type="button" class="demo-btn--success" @click="patchCount">$patch +5</button>
      <button type="button" :disabled="isLoading" @click="incrementLater">
        {{ isLoading ? 'Ждём async action...' : 'async action' }}
      </button>
      <button type="button" @click="counter.reset">Сброс store</button>
    </div>

    <ul class="history">
      <li v-for="(entry, index) in counter.history.slice(0, 5)" :key="`${entry.label}-${index}`">
        {{ entry.label }} → {{ entry.value }}
      </li>
    </ul>

    <LessonDetails>
      <ul>
        <li><code>defineStore('counter', ...)</code> создаёт store с уникальным id.</li>
        <li>Getters кэшируются как <code>computed</code> и зависят от state.</li>
        <li>Actions могут быть синхронными или асинхронными и имеют типизированный <code>this</code>.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.5rem;
}

.metrics p,
.history {
  margin: 0;
  padding: 0.65rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.history {
  padding-left: 1.8rem;
}
</style>
