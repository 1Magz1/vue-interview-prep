<script setup lang="ts">
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
</script>

<template>
  <DemoCard
    title="Вложенные маршруты"
    description="Родительский маршрут рендерит layout, дочерний — содержимое во вложенном router-view."
  >
    <LessonKeyPoint>
      У раздела <code>/router</code> есть дочерние пути вроде <code>/router/catalog/:id</code>.
      Внутри этой страницы работает отдельный <code>&lt;RouterView /&gt;</code>.
    </LessonKeyPoint>

    <LessonDetails>
      <ul>
        <li>Родитель: <code>path: '/router'</code> → <code>RouterTopicView.vue</code>.</li>
        <li>Дети: <code>''</code>, <code>catalog</code>, <code>catalog/:id</code>, <code>lazy</code>, <code>admin</code>.</li>
        <li>Дочерний компонент отображается в блоке ниже.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>
