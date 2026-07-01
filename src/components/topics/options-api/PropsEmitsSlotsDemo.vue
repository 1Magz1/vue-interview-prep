<script setup lang="ts">
import { ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import ProfileCard from '@/components/topics/options-api/ProfileCard.vue'

const likes = ref(3)
const lastEvent = ref('Событий пока не было')

function onLike(): void {
  likes.value += 1
  lastEvent.value = 'Получено событие like'
}

function onSave(title: string): void {
  lastEvent.value = `Получено событие save: "${title}"`
}
</script>

<template>
  <DemoCard
    title="props, emits, slots"
    description="Родитель передаёт данные вниз через props, ребёнок сообщает наверх через emits, слоты дают гибкую разметку."
  >
    <LessonKeyPoint>
      Поток данных во Vue однонаправленный: <code>props</code> идут вниз,
      <code>emits</code> — вверх. <code>slots</code> позволяют родителю передать разметку внутрь
      дочернего компонента.
    </LessonKeyPoint>

    <ProfileCard :title="'Карточка пользователя'" :likes="likes" @like="onLike" @save="onSave">
      <p>Это содержимое передано через <code>&lt;slot&gt;</code>.</p>
    </ProfileCard>

    <p class="event">{{ lastEvent }}</p>

    <LessonDetails>
      <ul>
        <li><code>props</code> — входные параметры, которые объявляет дочерний компонент.</li>
        <li><code>emits</code> — контракт событий, которые ребёнок может отправить родителю.</li>
        <li><code>slots</code> — место в шаблоне ребёнка, куда родитель вставляет контент.</li>
        <li>Родитель слушает события через <code>@like</code> и <code>@save</code>.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.event {
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-background);
  font-size: 0.9rem;
}

code {
  font-family: ui-monospace, monospace;
  font-size: 0.85em;
}
</style>
