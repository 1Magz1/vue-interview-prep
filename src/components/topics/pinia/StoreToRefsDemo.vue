<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import DemoButtonLegend from '@/components/demo/DemoButtonLegend.vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import DemoFeedback from '@/components/demo/DemoFeedback.vue'
import DemoValuePair from '@/components/demo/DemoValuePair.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
const { count, doubleCount } = storeToRefs(counter)

const destructuredSnapshot = ref(counter.count)
const lastAction = ref('Сравните реактивный ref из storeToRefs и обычный снимок значения.')

function incrementStore(): void {
  counter.increment()
  lastAction.value = 'Store изменился: storeToRefs обновился, обычный снимок остался прежним.'
}

function refreshSnapshot(): void {
  destructuredSnapshot.value = counter.count
  lastAction.value = 'Снимок вручную синхронизирован с текущим count.'
}

function mutateSnapshotOnly(): void {
  destructuredSnapshot.value += 1
  lastAction.value = 'Изменили только локальный снимок. Pinia store, getter и другие компоненты не поменялись.'
}
</script>

<template>
  <DemoCard
    title="storeToRefs и деструктурирование"
    description="Store — реактивный объект. Если достать значение напрямую, получится снимок, а не связанный ref."
  >
    <LessonKeyPoint>
      Для state и getters используйте <code>storeToRefs(store)</code>, а actions можно брать напрямую:
      они уже привязаны к store.
    </LessonKeyPoint>

    <DemoValuePair
      ui-label="storeToRefs count"
      :ui="count"
      memory-label="Обычный снимок"
      :memory="destructuredSnapshot"
    />
    <p><strong>storeToRefs doubleCount:</strong> {{ doubleCount }}</p>

    <DemoFeedback :message="lastAction" />

    <div class="actions">
      <button type="button" class="demo-btn--success" @click="incrementStore">
        Изменить Pinia store
      </button>
      <button type="button" @click="refreshSnapshot">Обновить снимок вручную</button>
      <button type="button" class="demo-btn--warn" @click="mutateSnapshotOnly">
        Изменить только снимок
      </button>
    </div>

    <DemoButtonLegend />

    <LessonDetails>
      <ul>
        <li><code>const { count } = store</code> копирует текущее значение и теряет реактивную связь.</li>
        <li><code>const { count } = storeToRefs(store)</code> возвращает <code>Ref</code>, связанный со store.</li>
        <li>Actions не нужно заворачивать в refs: <code>const { increment } = store</code> работает.</li>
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
