<script setup lang="ts">
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import { useCounter } from '@/composables/useCounter'

const first = useCounter(0)
const second = useCounter(10)
</script>

<template>
  <DemoCard
    title="Composables"
    description="Composable — это функция, которая инкапсулирует реактивную логику и переиспользуется между компонентами."
  >
    <LessonKeyPoint>
      Composable заменяет mixins: логика явно импортируется, а не подмешивается незаметно в
      компонент.
    </LessonKeyPoint>

    <div class="panels">
      <div>
        <h4>useCounter(0)</h4>
        <p>count: {{ first.count }}</p>
        <p>doubled: {{ first.doubled }}</p>
        <button type="button" class="demo-btn--success" @click="first.increment">+</button>
        <button type="button" @click="first.decrement">−</button>
      </div>

      <div>
        <h4>useCounter(10)</h4>
        <p>count: {{ second.count }}</p>
        <p>doubled: {{ second.doubled }}</p>
        <button type="button" class="demo-btn--success" @click="second.increment">+</button>
        <button type="button" @click="second.reset">Сброс</button>
      </div>
    </div>

    <LessonDetails>
      <ul>
        <li>Composable обычно начинается с <code>useSomething</code>.</li>
        <li>Внутри — <code>ref</code>, <code>computed</code>, <code>watch</code> и функции.</li>
        <li>Каждый вызов создаёт независимое состояние.</li>
        <li>Файл: <code>src/composables/useCounter.ts</code>.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.panels {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.75rem;
}

.panels div {
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.panels h4 {
  margin: 0 0 0.5rem;
  color: var(--color-heading);
}

.panels button {
  margin-top: 0.4rem;
  margin-right: 0.35rem;
}
</style>
