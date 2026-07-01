<script setup lang="ts">
import TopicPage from '@/components/layout/TopicPage.vue'
import DefinePropertyDemo from '@/components/topics/vue2-reactivity/DefinePropertyDemo.vue'
import AddPropertyDemo from '@/components/topics/vue2-reactivity/AddPropertyDemo.vue'
import ArrayLimitationDemo from '@/components/topics/vue2-reactivity/ArrayLimitationDemo.vue'
import ProxyComparisonDemo from '@/components/topics/vue2-reactivity/ProxyComparisonDemo.vue'
import { getTopicByPath } from '@/data/topics'

const topic = getTopicByPath('/vue2-reactivity')!
</script>

<template>
  <TopicPage
    :title="topic.title"
    :description="topic.description"
    :subtopics="topic.subtopics"
    :show-placeholder="false"
  >
    <div class="examples">
      <DefinePropertyDemo />
      <AddPropertyDemo />
      <ArrayLimitationDemo />
      <ProxyComparisonDemo />
    </div>
  </TopicPage>
</template>

<style scoped>
.examples {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
