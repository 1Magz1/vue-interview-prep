<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    title: {
      type: String,
      required: true,
    },
    likes: {
      type: Number,
      default: 0,
    },
  },
  emits: {
    like: () => true,
    save: (title: string) => typeof title === 'string',
  },
  methods: {
    handleLike(): void {
      this.$emit('like')
    },
    handleSave(): void {
      this.$emit('save', this.title)
    },
  },
})
</script>

<template>
  <article class="profile-card">
    <header>
      <h4>{{ title }}</h4>
      <span>❤️ {{ likes }}</span>
    </header>

    <div class="profile-card__content">
      <slot>Слот по умолчанию</slot>
    </div>

    <footer>
      <button type="button" @click="handleLike">Лайк</button>
      <button type="button" @click="handleSave">Сохранить</button>
    </footer>
  </article>
</template>

<style scoped>
.profile-card {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
  overflow: hidden;
}

header,
footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
}

header {
  border-bottom: 1px solid var(--color-border);
}

header h4 {
  margin: 0;
  color: var(--color-heading);
}

.profile-card__content {
  padding: 0.75rem 1rem;
}

footer {
  border-top: 1px solid var(--color-border);
}

button {
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  cursor: pointer;
}
</style>
