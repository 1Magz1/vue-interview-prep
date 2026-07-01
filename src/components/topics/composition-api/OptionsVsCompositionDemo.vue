<script setup lang="ts">
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const comparison = [
  {
    topic: 'Группировка логики',
    options: 'По типу опций: data, methods, computed',
    composition: 'По фиче: всё рядом в одном composable/setup',
  },
  {
    topic: 'Переиспользование',
    options: 'mixins, extends',
    composition: 'composables',
  },
  {
    topic: 'TypeScript',
    options: 'Сложнее вывод типов this',
    composition: 'Естественный вывод типов',
  },
  {
    topic: 'this',
    options: 'Есть контекст компонента',
    composition: 'Нет this, только переменные и функции',
  },
  {
    topic: 'Когда удобнее',
    options: 'Простые компоненты, legacy-код',
    composition: 'Сложная логика, shared state внутри компонента',
  },
]
</script>

<template>
  <DemoCard
    title="Options API vs Composition API"
    description="Оба API официальны во Vue 3 и могут сосуществовать в одном проекте."
  >
    <LessonKeyPoint>
      Composition API не отменяет Options API — он лучше масштабируется, когда в одном
      компоненте много связанной логики.
    </LessonKeyPoint>

    <table class="compare">
      <thead>
        <tr>
          <th>Тема</th>
          <th>Options API</th>
          <th>Composition API</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in comparison" :key="row.topic">
          <td>{{ row.topic }}</td>
          <td>{{ row.options }}</td>
          <td>{{ row.composition }}</td>
        </tr>
      </tbody>
    </table>
  </DemoCard>
</template>

<style scoped>
.compare {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.compare th,
.compare td {
  padding: 0.55rem 0.65rem;
  border: 1px solid var(--color-border);
  text-align: left;
  vertical-align: top;
}

.compare th {
  background: var(--color-background);
  color: var(--color-heading);
}
</style>
