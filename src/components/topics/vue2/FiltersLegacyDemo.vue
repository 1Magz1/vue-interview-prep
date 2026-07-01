<script setup lang="ts">
import { computed, ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const price = ref(1990)

const formattedPrice = computed(() => `${price.value.toLocaleString('ru-RU')} ₽`)

const filterSyntax = '{{ price | currency }}'
const computedSyntax = '{{ formattedPrice }}'
</script>

<template>
  <DemoCard
    title="Filters (legacy)"
    description="Во Vue 2 фильтры форматировали значения прямо в шаблоне. Во Vue 3 их убрали."
  >
    <LessonKeyPoint>
      Filters были синтаксическим сахаром для форматирования. Во Vue 3 вместо них используют
      <code>computed</code> или методы — так проще читать и тестировать код.
    </LessonKeyPoint>

    <p><strong>Цена:</strong> {{ formattedPrice }}</p>

    <div class="syntax">
      <div>
        <p class="syntax__label">Vue 2 — filter</p>
        <code>{{ filterSyntax }}</code>
      </div>
      <div>
        <p class="syntax__label">Vue 3 — computed</p>
        <code>{{ computedSyntax }}</code>
      </div>
    </div>

    <button type="button" @click="price += 500">Увеличить цену</button>

    <LessonDetails>
      <ol>
        <li>Filter объявлялся глобально или локально: <code>filters: { currency() {} }</code>.</li>
        <li>Цепочки фильтров усложняли отладку.</li>
        <li>Во Vue 3 рекомендуют computed-свойства или функции форматирования.</li>
      </ol>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.syntax {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.75rem;
}

.syntax div {
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.syntax__label {
  margin: 0 0 0.35rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text);
}

code {
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
}
</style>
