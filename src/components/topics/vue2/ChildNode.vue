<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    label: {
      type: String,
      required: true,
    },
    value: {
      type: Number,
      required: true,
    },
  },
})
</script>

<template>
  <div class="child-node">
    <strong>{{ label }}</strong>
    <span>получил value: {{ value }}</span>
  </div>
</template>

<style scoped>
.child-node {
  margin-top: 0.5rem;
  margin-left: 1rem;
  padding: 0.6rem 0.8rem;
  border-left: 3px solid hsla(160, 100%, 37%, 0.7);
  background: var(--color-background);
  border-radius: 0 6px 6px 0;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-size: 0.9rem;
}
</style>
