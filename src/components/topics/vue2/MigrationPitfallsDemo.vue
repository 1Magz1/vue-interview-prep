<script setup lang="ts">
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const pitfalls = [
  {
    title: 'Ожидать реактивность у новых полей',
    problem: 'this.user.age = 25 не обновит UI во Vue 2.',
    fix: 'Использовать this.$set(user, "age", 25) или заранее объявлять поля в data.',
  },
  {
    title: 'Менять массив по индексу',
    problem: 'items[0] = value и items.length = n могут не сработать.',
    fix: 'Использовать splice, Vue.set или методы push/pop.',
  },
  {
    title: 'Переносить filters как есть',
    problem: 'Во Vue 3 filters больше нет.',
    fix: 'Заменить на computed или функции форматирования.',
  },
  {
    title: 'Использовать $on / $off как event bus',
    problem: 'API событий на экземпляре удалён во Vue 3.',
    fix: 'Использовать mitt, Pinia или provide/inject.',
  },
  {
    title: 'Игнорировать переименование lifecycle-хуков',
    problem: 'beforeDestroy / destroyed не вызываются во Vue 3.',
    fix: 'Заменить на beforeUnmount / unmounted.',
  },
]
</script>

<template>
  <DemoCard
    title="Типичные ошибки при миграции"
    description="Список проблем, которые чаще всего встречаются при переходе с Vue 2 на Vue 3."
  >
    <LessonKeyPoint>
      Большинство ошибок миграции связано не с шаблонами, а с изменениями в реактивности,
      глобальных API и экосистеме.
    </LessonKeyPoint>

    <ul class="pitfalls">
      <li v-for="item in pitfalls" :key="item.title">
        <strong>{{ item.title }}</strong>
        <p><span>Проблема:</span> {{ item.problem }}</p>
        <p><span>Решение:</span> {{ item.fix }}</p>
      </li>
    </ul>
  </DemoCard>
</template>

<style scoped>
.pitfalls {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pitfalls li {
  padding: 0.85rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.pitfalls p {
  margin: 0.35rem 0 0;
  font-size: 0.9rem;
}

.pitfalls span {
  font-weight: 600;
  color: var(--color-heading);
}
</style>
