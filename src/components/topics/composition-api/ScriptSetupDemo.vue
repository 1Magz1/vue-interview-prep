<script setup lang="ts">
import { ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const message = ref('Привет из script setup')
const count = ref(0)

function greet(): void {
  message.value = `Счётчик: ${count.value}`
}
</script>

<template>
  <DemoCard
    title="setup и script setup"
    description="Composition API начинается с функции setup, а в SFC чаще всего используют синтаксис script setup."
  >
    <LessonKeyPoint>
      <code>script setup</code> — синтаксический сахар над <code>setup()</code>: переменные и
      функции из script автоматически доступны в шаблоне.
    </LessonKeyPoint>

    <p><strong>message:</strong> {{ message }}</p>
    <p><strong>count:</strong> {{ count }}</p>

    <div class="actions">
      <button type="button" class="demo-btn--success" @click="count++">count++</button>
      <button type="button" @click="greet">Обновить message</button>
    </div>

    <LessonDetails>
      <ul>
        <li><code>setup()</code> выполняется один раз до создания DOM.</li>
        <li>В <code>script setup</code> не нужен <code>return</code> — всё top-level экспортируется в template.</li>
        <li><code>ref</code> и <code>reactive</code> объявляются прямо в script.</li>
        <li>Импорты компонентов тоже автоматически регистрируются.</li>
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
</style>
