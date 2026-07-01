<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<template>
  <aside class="key-point">
    <p class="key-point__label">{{ title ?? 'Главная мысль' }}</p>
    <div class="key-point__content">
      <slot />
    </div>
  </aside>
</template>

<style scoped>
.key-point {
  padding: 0.9rem 1rem;
  border-left: 4px solid hsla(160, 100%, 37%, 0.9);
  border-radius: 0 8px 8px 0;
  background: hsla(160, 100%, 37%, 0.1);
}

.key-point__label {
  margin: 0 0 0.35rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: hsla(160, 100%, 30%, 1);
}

.key-point__content {
  color: var(--color-heading);
  font-size: 0.95rem;
  line-height: 1.5;
}
</style>
