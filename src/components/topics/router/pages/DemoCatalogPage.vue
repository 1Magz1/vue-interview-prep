<template>
  <p class="demo-page">
    Каталог: <code>/router/catalog</code>. Выберите товар ниже.
  </p>
  <div class="links">
    <RouterLink :to="{ name: 'router-demo-product', params: { id: 'vue' } }">Vue</RouterLink>
    <RouterLink :to="{ name: 'router-demo-product', params: { id: 'router' } }">Router</RouterLink>
  </div>
</template>

<style scoped>
.demo-page {
  margin: 0 0 0.5rem;
  padding: 0.75rem;
  border: 1px dashed var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.links {
  display: flex;
  gap: 0.75rem;
}

code {
  font-family: ui-monospace, monospace;
}
</style>
