<script setup lang="ts">
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import WatchOptions from '@/components/topics/options-api/WatchOptions.vue'
</script>

<template>
  <DemoCard
    title="watch"
    description="watch отслеживает конкретное реактивное значение и запускает побочную логику."
  >
    <LessonKeyPoint>
      <code>computed</code> возвращает значение, а <code>watch</code> — реагирует на изменение
      и выполняет эффект: запрос к API, логирование, синхронизацию с URL.
    </LessonKeyPoint>

    <WatchOptions />

    <LessonDetails>
      <ul>
        <li>Можно следить за полем из <code>data</code>, <code>computed</code> или <code>props</code>.</li>
        <li>Получает <code>newValue</code> и <code>oldValue</code>.</li>
        <li>Поддерживает опции <code>immediate</code>, <code>deep</code>, <code>flush</code>.</li>
        <li>Во Vue 3 аналог в Composition API — <code>watch()</code> и <code>watchEffect()</code>.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>
