<script setup lang="ts">
import { ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import ChildNode from '@/components/topics/vue2/ChildNode.vue'

const total = ref(128)
const orders = ref(12)
</script>

<template>
  <DemoCard
    title="Модель компонента"
    description="Vue 2 строит приложение как дерево компонентов, где каждый узел — отдельный экземпляр с собственным состоянием."
  >
    <LessonKeyPoint>
      Компонент во Vue 2 — это экземпляр с шаблоном, реактивным <code>data</code>, вычисляемыми
      полями и методами. Родитель передаёт данные вниз через <code>props</code>.
    </LessonKeyPoint>

    <div class="tree">
      <div class="parent-node">
        <strong>ParentView</strong>
        <span>data: total = {{ total }}, orders = {{ orders }}</span>
        <ChildNode label="StatsCard" :value="total" />
        <ChildNode label="OrdersBadge" :value="orders" />
      </div>
    </div>

    <div class="actions">
      <button type="button" @click="total += 10">+10 к total</button>
      <button type="button" @click="orders += 1">+1 заказ</button>
    </div>

    <LessonDetails>
      <ol>
        <li>Каждый компонент создаёт свой экземпляр Vue.</li>
        <li>Состояние родителя не смешивается с состоянием ребёнка.</li>
        <li>Шаблон родителя описывает, какие дочерние компоненты и с какими props рендерить.</li>
        <li>Обновление <code>total</code> у родителя автоматически обновляет дочерние props.</li>
      </ol>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.tree {
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.parent-node {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.9rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

code {
  font-family: ui-monospace, monospace;
  font-size: 0.85em;
}
</style>
