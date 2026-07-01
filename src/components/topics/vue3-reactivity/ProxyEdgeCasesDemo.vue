<script setup lang="ts">
import { onUnmounted, reactive, ref, watchEffect } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const state = reactive<{ title: string; tags?: string[] }>({ title: 'Пост' })
const updates = ref(0)
const snapshot = ref('')

const stop = watchEffect(() => {
  snapshot.value = JSON.stringify(state)
  updates.value += 1
})

onUnmounted(stop)

function addTag(): void {
  state.tags = ['vue3']
}

function setByIndex(): void {
  if (!state.tags) state.tags = ['vue3']
  state.tags[0] = 'proxy'
}

function deleteTag(): void {
  delete state.tags
}
</script>

<template>
  <DemoCard
    title="Proxy: краевые случаи"
    description="Во Vue 3 Proxy отслеживает добавление, удаление и изменение полей без Vue.set."
  >
    <LessonKeyPoint>
      В отличие от Vue 2, Proxy перехватывает любые операции с объектом: новые ключи, удаление,
      изменение вложенных структур.
    </LessonKeyPoint>

    <p><strong>Объект:</strong> {{ snapshot }}</p>
    <p><strong>Обновлений UI:</strong> {{ updates }}</p>

    <div class="actions">
      <button type="button" @click="addTag">state.tags = ['vue3']</button>
      <button type="button" @click="setByIndex">state.tags[0] = 'proxy'</button>
      <button type="button" @click="deleteTag">delete state.tags</button>
    </div>

    <LessonDetails>
      <ul>
        <li>Добавление <code>tags</code> сразу реактивно — <code>Vue.set</code> не нужен.</li>
        <li>Запись по индексу массива тоже отслеживается.</li>
        <li><code>delete state.tags</code> во Vue 3 работает реактивно через <code>deleteProperty</code> trap.</li>
        <li>Proxy не видит сырые объекты до оборачивания — важно не «потерять» reactive-ссылку.</li>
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
