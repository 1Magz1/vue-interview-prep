<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import MixinOrderChild from '@/components/topics/vue2/MixinOrderChild.vue'
import { setMixinOrderLogger } from '@/components/topics/vue2/mixinOrderLogger'

const isVisible = ref(false)
const logs = ref<string[]>([])

const mergeRules = [
  { option: 'data', rule: 'Мержится рекурсивно. При конфликте ключа побеждает компонент.' },
  { option: 'methods, computed, filters', rule: 'Побеждает последний: компонент → mixin B → mixin A.' },
  { option: 'lifecycle-хуки', rule: 'Все сохраняются и вызываются: mixin A → mixin B → компонент.' },
  { option: 'watch', rule: 'Все watcher-ы объединяются в массив и срабатывают.' },
]

function addLog(message: string): void {
  logs.value.push(message)
}

watch(
  isVisible,
  (visible) => {
    setMixinOrderLogger(visible ? addLog : null)
  },
  { immediate: true },
)

onUnmounted(() => {
  setMixinOrderLogger(null)
})

function showComponent(): void {
  logs.value = []
  isVisible.value = true
}

function hideComponent(): void {
  isVisible.value = false
}

function clearLogs(): void {
  logs.value = []
}
</script>

<template>
  <DemoCard
    title="Порядок выполнения mixins"
    description="Vue 2 не просто копирует mixin в компонент — он сливает опции по строгим правилам."
  >
    <LessonKeyPoint>
      Lifecycle-хуки из mixins вызываются <strong>до</strong> хуков компонента и в порядке
      регистрации mixins: сначала mixin A, затем mixin B, затем сам компонент.
    </LessonKeyPoint>

    <table class="rules">
      <thead>
        <tr>
          <th>Опция</th>
          <th>Правило слияния</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in mergeRules" :key="row.option">
          <td><code>{{ row.option }}</code></td>
          <td>{{ row.rule }}</td>
        </tr>
      </tbody>
    </table>

    <div class="controls">
      <button v-if="!isVisible" type="button" @click="showComponent">Смонтировать компонент</button>
      <button v-else type="button" @click="hideComponent">Размонтировать компонент</button>
      <button type="button" @click="clearLogs">Очистить лог</button>
    </div>

    <MixinOrderChild v-if="isVisible" />

    <ol v-if="logs.length" class="logs">
      <li v-for="(log, index) in logs" :key="index">{{ log }}</li>
    </ol>
    <p v-else class="empty">Смонтируйте компонент, чтобы увидеть порядок вызова хуков.</p>

    <LessonDetails title="Как это работает под капотом">
      <ol>
        <li>
          При создании компонента Vue вызывает <code>mergeOptions(base, mixinA)</code>,
          затем <code>mergeOptions(result, mixinB)</code>, затем
          <code>mergeOptions(result, componentOptions)</code>.
        </li>
        <li>
          Для <code>created</code>, <code>mounted</code> и других хуков Vue не выбирает один
          обработчик, а собирает их в массив.
        </li>
        <li>
          При монтировании массив вызывается слева направо:
          <code>mixinA → mixinB → компонент</code>.
        </li>
        <li>
          Для <code>methods</code> действует другое правило: при одинаковом имени остаётся
          только один метод — у компонента приоритет выше, чем у mixins.
        </li>
        <li>
          Именно поэтому в соседнем примере <code>formatStatus()</code> берётся из компонента, а
          не из mixin A или mixin B.
        </li>
      </ol>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.rules {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.rules th,
.rules td {
  padding: 0.55rem 0.65rem;
  border: 1px solid var(--color-border);
  text-align: left;
  vertical-align: top;
}

.rules th {
  background: var(--color-background);
  color: var(--color-heading);
}

.rules td:first-child {
  width: 34%;
  white-space: nowrap;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.logs {
  margin: 0;
  padding-left: 1.4rem;
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
}

.empty {
  font-size: 0.9rem;
  color: var(--color-text);
}

code {
  font-family: ui-monospace, monospace;
  font-size: 0.85em;
}
</style>
