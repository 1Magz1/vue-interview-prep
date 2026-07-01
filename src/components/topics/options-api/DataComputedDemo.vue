<script setup lang="ts">
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import CounterOptions from '@/components/topics/options-api/CounterOptions.vue'
</script>

<template>
  <DemoCard
    title="data, methods, computed"
    description="Options API группирует состояние, вычисления и действия внутри одного объекта опций."
  >
    <LessonKeyPoint>
      <code>data</code> возвращает локальное состояние компонента,
      <code>computed</code> — производные значения с кешированием,
      <code>methods</code> — функции, которые меняют состояние или обрабатывают события.
    </LessonKeyPoint>

    <CounterOptions />

    <LessonDetails>
      <ol>
        <li><code>data()</code> вызывается один раз при создании экземпляра компонента.</li>
        <li>Vue делает возвращённый объект реактивным.</li>
        <li>
          <code>computed</code> пересчитывается только когда меняются его зависимости и кеширует
          результат до следующего изменения.
        </li>
        <li>
          <code>methods</code> — обычные функции с доступом к <code>this.count</code>,
          <code>this.doubled</code> и другим полям экземпляра.
        </li>
      </ol>
    </LessonDetails>
  </DemoCard>
</template>
