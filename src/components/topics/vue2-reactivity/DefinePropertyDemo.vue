<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import { createVue2LikeState, trackObject, watchEffect } from '@/utils/vue2Reactivity'

const state = createVue2LikeState({ name: 'Анна' })
const watcherRuns = ref(0)
const lastSnapshot = ref('')

const stop = watchEffect(() => {
  trackObject(state)
  watcherRuns.value += 1
  lastSnapshot.value = `name = "${state.name}"`
})

onUnmounted(stop)

function updateName(): void {
  state.name = `Анна ${watcherRuns.value}`
}
</script>

<template>
  <DemoCard
    title="Object.defineProperty"
    description="Каждое поле data во Vue 2 превращается в пару getter/setter."
  >
    <LessonKeyPoint>
      Реактивность Vue 2 строится на перехвате чтения и записи уже существующих ключей объекта.
      Watcher подписывается на поле в момент, когда код его читает.
    </LessonKeyPoint>

    <p><strong>Текущее значение:</strong> {{ lastSnapshot }}</p>
    <p><strong>Watcher сработал:</strong> {{ watcherRuns }} раз</p>
    <button type="button" @click="updateName">Изменить name</button>

    <LessonDetails>
      <ol>
        <li><code>observe(obj)</code> проходит по ключам объекта.</li>
        <li>
          Для каждого ключа вызывается <code>Object.defineProperty</code> с
          <code>get</code> и <code>set</code>.
        </li>
        <li>
          В <code>get</code> активный watcher записывается в <code>Dep</code> этого поля.
        </li>
        <li>
          В <code>set</code> вызывается <code>dep.notify()</code>, и watcher запускается снова.
        </li>
      </ol>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
button {
  align-self: flex-start;
  padding: 0.5rem 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-background);
  color: var(--color-heading);
  cursor: pointer;
}

button:hover {
  border-color: hsla(160, 100%, 37%, 0.6);
}
</style>
