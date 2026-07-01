<script setup lang="ts">
import TopicPage from '@/components/layout/TopicPage.vue'
import RefReactiveDemo from '@/components/topics/vue3-reactivity/RefReactiveDemo.vue'
import ComputedWatchDemo from '@/components/topics/vue3-reactivity/ComputedWatchDemo.vue'
import ProxyEdgeCasesDemo from '@/components/topics/vue3-reactivity/ProxyEdgeCasesDemo.vue'
import ShallowReadonlyDemo from '@/components/topics/vue3-reactivity/ShallowReadonlyDemo.vue'
import ToRefDemo from '@/components/topics/vue3-reactivity/ToRefDemo.vue'
import { getTopicByPath } from '@/data/topics'

const topic = getTopicByPath('/vue3-reactivity')!
</script>

<template>
  <TopicPage
    :title="topic.title"
    :description="topic.description"
    :subtopics="topic.subtopics"
    :show-placeholder="false"
  >
    <div class="examples">
      <RefReactiveDemo />
      <ComputedWatchDemo />
      <ProxyEdgeCasesDemo />
      <ShallowReadonlyDemo />
      <ToRefDemo />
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
