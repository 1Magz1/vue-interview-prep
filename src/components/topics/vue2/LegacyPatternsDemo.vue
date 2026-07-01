<script setup lang="ts">
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import MixinsPreview from '@/components/topics/vue2/MixinsPreview.vue'
</script>

<template>
  <DemoCard
    title="Mixins и Vuex"
    description="Во Vue 2 часто использовали mixins для переиспользования логики и Vuex для глобального состояния."
  >
    <LessonKeyPoint>
      Mixins объединяют опции нескольких объектов в один компонент. При конфликте имён побеждает
      последний mixin или сам компонент. Vuex хранит общее состояние вне дерева компонентов.
    </LessonKeyPoint>

    <MixinsPreview />

    <div class="compare">
      <div>
        <h4>Vuex (Vue 2)</h4>
        <ul>
          <li>Централизованный store: state, mutations, actions, getters.</li>
          <li>Строгий поток: компонент → action → mutation → state.</li>
          <li>Много boilerplate для простых кейсов.</li>
        </ul>
      </div>
      <div>
        <h4>Pinia (Vue 3)</h4>
        <ul>
          <li>Store без mutations, ближе к обычному JS.</li>
          <li>TypeScript из коробки.</li>
          <li>Официальная замена Vuex.</li>
        </ul>
      </div>
    </div>

    <LessonDetails>
      <ul>
        <li>Mixin с тем же именем метода перезаписывает предыдущий.</li>
        <li>Откуда пришёл метод — не всегда видно при чтении файла.</li>
        <li>Именно поэтому во Vue 3 mixins заменили на composables.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.compare {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.compare div {
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.compare h4 {
  margin: 0 0 0.5rem;
  color: var(--color-heading);
}

.compare ul {
  margin: 0;
  padding-left: 1.2rem;
  font-size: 0.9rem;
}
</style>
