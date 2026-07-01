<script setup lang="ts">
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
</script>

<template>
  <DemoCard title="Когда Options API уместен" description="Options API не устарел — у него остаются свои сильные сценарии.">
    <LessonKeyPoint>
      Options API удобен для небольших компонентов, legacy-кода, команд с единым стилем и случаев,
      когда вся логика компонента естественно группируется по типу: данные, методы, хуки.
    </LessonKeyPoint>

    <ul class="cases">
      <li>Поддержка существующего Vue 2 / Vue 3 проекта на Options API.</li>
      <li>Простые presentational-компоненты без сложной композиции логики.</li>
      <li>Когда важна предсказуемая структура файла для всей команды.</li>
      <li>Когда не нужен shared state между несколькими кусками логики внутри компонента.</li>
    </ul>

    <p class="note">
      Во Vue 3 Options API и Composition API сосуществуют. Composition API лучше масштабируется
      для сложной логики, но Options API остаётся полноценным инструментом.
    </p>
  </DemoCard>
</template>

<style scoped>
.cases {
  padding-left: 1.2rem;
}

.cases li + li {
  margin-top: 0.35rem;
}

.note {
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-background);
  font-size: 0.9rem;
}
</style>
