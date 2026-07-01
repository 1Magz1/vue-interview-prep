<script setup lang="ts">
import TopicPage from '@/components/layout/TopicPage.vue'
import RouterNavigationDemo from '@/components/topics/router/RouterNavigationDemo.vue'
import NestedRoutesDemo from '@/components/topics/router/NestedRoutesDemo.vue'
import GuardsDemo from '@/components/topics/router/GuardsDemo.vue'
import LazyLoadingDemo from '@/components/topics/router/LazyLoadingDemo.vue'
import RouteMetaDemo from '@/components/topics/router/RouteMetaDemo.vue'
import { getTopicByPath } from '@/data/topics'

const topic = getTopicByPath('/router')!
</script>

<template>
  <TopicPage
    :title="topic.title"
    :description="topic.description"
    :subtopics="topic.subtopics"
    :show-placeholder="false"
  >
    <div class="examples">
      <RouterNavigationDemo />
      <NestedRoutesDemo />
      <section class="nested-view">
        <h2>Вложенный RouterView</h2>
        <RouterView />
      </section>
      <GuardsDemo />
      <LazyLoadingDemo />
      <RouteMetaDemo />
    </div>
  </TopicPage>
</template>

<style scoped>
.examples {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.nested-view h2 {
  color: var(--color-heading);
  font-size: 1rem;
  margin-bottom: 0.5rem;
}
</style>
