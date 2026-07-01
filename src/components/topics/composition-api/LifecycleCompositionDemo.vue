<script setup lang="ts">
import { onMounted, onUnmounted, onUpdated, ref, watch } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import DemoFeedback from '@/components/demo/DemoFeedback.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const tick = ref(0)
const logs = ref<string[]>([])

function addLog(message: string): void {
  const time = new Date().toLocaleTimeString('ru-RU')
  logs.value.unshift(`[${time}] ${message}`)
  if (logs.value.length > 6) logs.value.pop()
}

onMounted(() => addLog('onMounted — DOM доступен'))
onUpdated(() => addLog('onUpdated — компонент перерендерился'))
onUnmounted(() => addLog('onUnmounted — компонент удаляется'))

const lastAction = ref('Измените tick, чтобы увидеть onUpdated')

watch(tick, () => {
  lastAction.value = 'tick изменился — сработал onUpdated после перерендера'
})
</script>

<template>
  <DemoCard
    title="Хуки жизненного цикла в Composition API"
    description="Вместо options-хуков используются функции onMounted, onUpdated, onUnmounted и другие."
  >
    <LessonKeyPoint>
      Lifecycle в Composition API — это функции, которые вызываются внутри <code>setup</code> /
      <code>script setup</code> и регистрируют колбэки.
    </LessonKeyPoint>

    <p><strong>tick:</strong> {{ tick }}</p>
    <DemoFeedback :message="lastAction" />

    <button type="button" class="demo-btn--success" @click="tick++">tick++</button>

    <ul v-if="logs.length" class="logs">
      <li v-for="(log, index) in logs" :key="index">{{ log }}</li>
    </ul>

    <LessonDetails>
      <ul>
        <li><code>onMounted</code> ≈ <code>mounted</code> в Options API.</li>
        <li><code>onUpdated</code> ≈ <code>updated</code>.</li>
        <li><code>onUnmounted</code> ≈ <code>unmounted</code>.</li>
        <li>Хуки нужно вызывать синхронно во время setup, не внутри setTimeout.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.logs {
  margin: 0;
  padding-left: 1.2rem;
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
}
</style>
