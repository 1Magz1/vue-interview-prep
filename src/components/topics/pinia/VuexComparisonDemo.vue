<script setup lang="ts">
import { ref } from 'vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import DemoFeedback from '@/components/demo/DemoFeedback.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const selected = ref<'state' | 'getter' | 'action'>('action')

const explanations = {
  state: 'Vuex держит state в модуле, Pinia — внутри defineStore с типизацией из коробки.',
  getter: 'Vuex getters похожи на computed. В Pinia getters типизируются проще и доступны как свойства store.',
  action: 'В Vuex обычно action вызывает commit mutation. В Pinia action может менять state напрямую.',
}
</script>

<template>
  <DemoCard
    title="Pinia vs Vuex"
    description="Pinia стала официальным решением для Vue 3 и убрала большую часть boilerplate из Vuex."
  >
    <LessonKeyPoint>
      Главное отличие для собеседования: в Pinia нет обязательного слоя mutations, а store лучше
      типизируется в TypeScript.
    </LessonKeyPoint>

    <div class="actions">
      <button type="button" @click="selected = 'state'">State</button>
      <button type="button" @click="selected = 'getter'">Getter</button>
      <button type="button" class="demo-btn--success" @click="selected = 'action'">Action</button>
    </div>

    <DemoFeedback :message="explanations[selected]" />

    <div class="comparison">
      <article>
        <h4>Vuex 3 / Vue 2</h4>
        <pre><code>actions: {
  increment({ commit }) {
    commit('increment')
  }
},
mutations: {
  increment(state) {
    state.count++
  }
}</code></pre>
      </article>

      <article>
        <h4>Pinia / Vue 3</h4>
        <pre><code>actions: {
  increment() {
    this.count++
  }
}</code></pre>
      </article>
    </div>

    <LessonDetails>
      <ul>
        <li>Vuex полезно знать для legacy-проектов на Vue 2.</li>
        <li>Pinia ближе к Composition API и проще работает с TypeScript.</li>
        <li>Devtools, SSR и плагины поддерживаются в обоих подходах, но Pinia — текущий стандарт Vue.</li>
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

.comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 0.75rem;
}

.comparison article {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
  overflow: hidden;
}

.comparison h4 {
  margin: 0;
  padding: 0.65rem 0.75rem;
  color: var(--color-heading);
  border-bottom: 1px solid var(--color-border);
}

.comparison pre {
  margin: 0;
  padding: 0.75rem;
  overflow-x: auto;
  font-size: 0.85rem;
}
</style>
