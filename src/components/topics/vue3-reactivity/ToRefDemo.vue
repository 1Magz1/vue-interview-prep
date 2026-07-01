<script setup lang="ts">
import { reactive, ref, toRef, toRefs } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import DemoFeedback from '@/components/demo/DemoFeedback.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const state = reactive({ title: 'Пост', likes: 4 })

const { title: brokenTitle } = state
const titleRef = toRef(state, 'title')
const { likes } = toRefs(state)

const lastAction = ref('Нажмите «state.likes++», чтобы увидеть, что обновляется, а что нет')

function addLike(): void {
  state.likes += 1
  lastAction.value =
    'state.likes вырос, но значение из прямой деструктуризации title не изменилось. toRef и toRefs продолжают обновляться.'
}
</script>

<template>
  <DemoCard
    title="toRef и toRefs"
    description="При деструктуризации reactive-объекта реактивность можно сохранить через toRef/toRefs."
  >
    <LessonKeyPoint>
      Прямая деструктуризация <code>const { likes } = state</code> даёт обычное число.
      <code>toRef</code> и <code>toRefs</code> оставляют связь с исходным reactive-объектом.
    </LessonKeyPoint>

    <DemoFeedback :message="lastAction" />

    <p><strong>state.likes (источник):</strong> {{ state.likes }}</p>

    <table class="compare">
      <thead>
        <tr>
          <th>Способ</th>
          <th>В UI</th>
          <th>Обновляется?</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>const { title } = state</code></td>
          <td>{{ brokenTitle }}</td>
          <td>Нет</td>
        </tr>
        <tr>
          <td><code>toRef(state, 'title')</code></td>
          <td>{{ titleRef }}</td>
          <td>Да</td>
        </tr>
        <tr>
          <td><code>toRefs(state).likes</code></td>
          <td>{{ likes }}</td>
          <td>Да</td>
        </tr>
      </tbody>
    </table>

    <button type="button" class="demo-btn--success" @click="addLike">state.likes++</button>

    <LessonDetails>
      <ul>
        <li><code>toRef</code> создаёт ref на одно поле объекта.</li>
        <li><code>toRefs</code> превращает все поля reactive-объекта в ref-ы.</li>
        <li>Строка «Нет» в таблице — ожидаемое поведение, а не ошибка демо.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.compare {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.compare th,
.compare td {
  padding: 0.55rem 0.65rem;
  border: 1px solid var(--color-border);
  text-align: left;
}

.compare th {
  background: var(--color-background);
  color: var(--color-heading);
}

code {
  font-family: ui-monospace, monospace;
  font-size: 0.85em;
}
</style>
