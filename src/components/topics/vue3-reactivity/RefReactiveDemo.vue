<script setup lang="ts">
import { reactive, ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const count = ref(0)
const user = reactive({ name: 'Анна', city: 'Москва' })

function increment(): void {
  count.value += 1
}

function rename(): void {
  user.name = user.name === 'Анна' ? 'Иван' : 'Анна'
}
</script>

<template>
  <DemoCard
    title="ref и reactive"
    description="ref оборачивает примитив в объект с .value, reactive делает реактивным целый объект."
  >
    <LessonKeyPoint>
      <code>ref</code> — для примитивов и когда нужна замена всего значения.
      <code>reactive</code> — для объектов и массивов, с которыми работают как с обычной структурой данных.
    </LessonKeyPoint>

    <div class="panels">
      <div>
        <h4>ref</h4>
        <p><strong>count:</strong> {{ count }}</p>
        <button type="button" @click="increment">count++</button>
      </div>
      <div>
        <h4>reactive</h4>
        <p><strong>user:</strong> {{ user.name }}, {{ user.city }}</p>
        <button type="button" @click="rename">Сменить имя</button>
      </div>
    </div>

    <LessonDetails>
      <ul>
        <li><code>ref(0)</code> в шаблоне разворачивается автоматически, в script нужен <code>.value</code>.</li>
        <li><code>reactive({})</code> возвращает Proxy — чтение и запись полей отслеживаются.</li>
        <li>Нельзя переприсвоить сам <code>reactive</code>-объект: <code>user = {}</code> потеряет реактивность.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.panels {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.75rem;
}

.panels div {
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.panels h4 {
  margin: 0 0 0.5rem;
  color: var(--color-heading);
}
</style>
