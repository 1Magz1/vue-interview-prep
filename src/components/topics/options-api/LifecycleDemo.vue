<script setup lang="ts">
import { ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import LifecycleChild from '@/components/topics/options-api/LifecycleChild.vue'

const isVisible = ref(true)
const logs = ref<string[]>([])

function addLog(message: string): void {
  const time = new Date().toLocaleTimeString('ru-RU')
  logs.value.unshift(`[${time}] ${message}`)
  if (logs.value.length > 8) {
    logs.value.pop()
  }
}

function toggleChild(): void {
  isVisible.value = !isVisible.value
  addLog(isVisible.value ? 'Родитель: компонент показан' : 'Родитель: компонент скрыт')
}

function clearLogs(): void {
  logs.value = []
}
</script>

<template>
  <DemoCard
    title="Хуки жизненного цикла"
    description="Хуки показывают этапы жизни компонента: создание, монтирование, обновление, удаление."
  >
    <LessonKeyPoint>
      Lifecycle-хуки во Vue — это точки входа в жизненный цикл экземпляра компонента. Их
      используют для побочных эффектов, а не для хранения состояния.
    </LessonKeyPoint>

    <div class="controls">
      <button type="button" @click="toggleChild">
        {{ isVisible ? 'Скрыть' : 'Показать' }} дочерний компонент
      </button>
      <button type="button" @click="clearLogs">Очистить лог</button>
    </div>

    <LifecycleChild v-if="isVisible" @log="addLog" />

    <ul v-if="logs.length" class="logs">
      <li v-for="(log, index) in logs" :key="index">{{ log }}</li>
    </ul>
    <p v-else class="empty">Покажите компонент или измените tick, чтобы увидеть хуки.</p>

    <LessonDetails>
      <ol>
        <li><code>created</code> — экземпляр создан, DOM ещё нет.</li>
        <li><code>mounted</code> — компонент смонтирован, можно работать с DOM.</li>
        <li><code>updated</code> — данные изменились и DOM обновился.</li>
        <li><code>unmounted</code> — компонент удалён, нужно очищать таймеры и подписки.</li>
        <li>Во Vue 3 часть хуков переименована: <code>beforeDestroy</code> → <code>beforeUnmount</code>.</li>
      </ol>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

button {
  padding: 0.45rem 0.8rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-background);
  cursor: pointer;
}

.logs {
  margin: 0;
  padding-left: 1.2rem;
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
}

.empty {
  font-size: 0.9rem;
}
</style>
