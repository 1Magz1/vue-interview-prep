<script setup lang="ts">
import { inject, provide, ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import ThemeConsumer from '@/components/topics/composition-api/ThemeConsumer.vue'

const themeKey = Symbol('theme')

const theme = ref<'light' | 'dark'>('light')

provide(themeKey, theme)

function toggleTheme(): void {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
</script>

<template>
  <DemoCard
    title="provide / inject"
    description="Родитель передаёт значение вглубь дерева без prop drilling через provide и inject."
  >
    <LessonKeyPoint>
      <code>provide</code> объявляет зависимость на уровне предка,
      <code>inject</code> читает её в любом потомке.
    </LessonKeyPoint>

    <p><strong>Тема у родителя:</strong> {{ theme }}</p>
    <button type="button" class="demo-btn--success" @click="toggleTheme">Переключить тему</button>

    <ThemeConsumer :theme-key="themeKey" />

    <LessonDetails>
      <ul>
        <li>Для ключей часто используют <code>Symbol</code>, чтобы избежать конфликтов.</li>
        <li>Можно передать <code>ref</code> — потомок останется реактивным.</li>
        <li>Подходит для темы, конфигурации, форм, DI-сервисов.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>
