<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  data() {
    return {
      count: 0,
    }
  },
  computed: {
    doubled(): number {
      return this.count * 2
    },
    label(): string {
      return this.count % 2 === 0 ? 'чётное' : 'нечётное'
    },
  },
  methods: {
    increment(): void {
      this.count += 1
    },
    decrement(): void {
      this.count -= 1
    },
  },
})
</script>

<template>
  <div class="counter">
    <p><strong>count:</strong> {{ count }}</p>
    <p><strong>doubled (computed):</strong> {{ doubled }}</p>
    <p><strong>label (computed):</strong> {{ label }}</p>
    <div class="actions">
      <button type="button" @click="decrement">−</button>
      <button type="button" @click="increment">+</button>
    </div>
  </div>
</template>

<style scoped>
.counter {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.25rem;
}

button {
  padding: 0.45rem 0.8rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-background);
  color: var(--color-heading);
  cursor: pointer;
}
</style>
