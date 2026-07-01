<script setup lang="ts">
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
</script>

<template>
  <DemoCard
    title="Ленивая загрузка"
    description="Компонент маршрута можно подгружать только при первом заходе на страницу."
  >
    <LessonKeyPoint>
      <code>component: () => import('./Page.vue')</code> разбивает код на отдельный chunk и
      уменьшает стартовый bundle.
    </LessonKeyPoint>

    <p>
      Перейдите по ссылке <RouterLink :to="{ name: 'router-demo-lazy' }">Lazy</RouterLink>
      в блоке навигации выше — страница покажет время монтирования.
    </p>

    <LessonDetails>
      <ul>
        <li>До первого визита chunk не загружается.</li>
        <li>Повторный визит обычно берёт компонент из кеша модуля.</li>
        <li>Для кеша компонента на уровне UI используют <code>keep-alive</code>.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>
