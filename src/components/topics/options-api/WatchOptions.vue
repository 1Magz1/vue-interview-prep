<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  data() {
    return {
      query: 'vue',
      logs: [] as string[],
    }
  },
  watch: {
    query(newValue: string, oldValue: string) {
      this.logs.unshift(`query: "${oldValue}" → "${newValue}"`)
      if (this.logs.length > 5) {
        this.logs.pop()
      }
    },
  },
  methods: {
    clearLogs(): void {
      this.logs = []
    },
  },
})
</script>

<template>
  <div class="watch-demo">
    <label>
      Поиск:
      <input v-model="query" type="text" placeholder="Введите запрос" />
    </label>
    <p><strong>Длина запроса:</strong> {{ query.length }}</p>
    <button type="button" @click="clearLogs">Очистить лог</button>
    <ul v-if="logs.length">
      <li v-for="(log, index) in logs" :key="index">{{ log }}</li>
    </ul>
    <p v-else class="empty">Измените поле, чтобы увидеть срабатывание watch.</p>
  </div>
</template>

<style scoped>
.watch-demo {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.9rem;
}

input {
  padding: 0.5rem 0.7rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-background);
  color: var(--color-heading);
}

button {
  align-self: flex-start;
  padding: 0.45rem 0.8rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-background);
  cursor: pointer;
}

ul {
  margin: 0;
  padding-left: 1.2rem;
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
}

.empty {
  font-size: 0.9rem;
  color: var(--color-text);
}
</style>
