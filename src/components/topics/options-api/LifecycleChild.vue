<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  emits: {
    log: (message: string) => typeof message === 'string',
  },
  mounted() {
    this.$emit('log', 'mounted — компонент вставлен в DOM')
  },
  updated() {
    this.$emit('log', 'updated — компонент перерендерился')
  },
  unmounted() {
    this.$emit('log', 'unmounted — компонент удалён из DOM')
  },
  data() {
    return {
      tick: 0,
    }
  },
  methods: {
    bump(): void {
      this.tick += 1
    },
  },
})
</script>

<template>
  <div class="lifecycle-child">
    <p>Дочерний компонент активен. tick: {{ tick }}</p>
    <button type="button" @click="bump">Изменить tick (вызвать updated)</button>
  </div>
</template>

<style scoped>
.lifecycle-child {
  padding: 0.75rem;
  border: 1px dashed var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

button {
  margin-top: 0.5rem;
  padding: 0.45rem 0.8rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  cursor: pointer;
}
</style>
