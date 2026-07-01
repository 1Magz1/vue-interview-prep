<script setup lang="ts">
import TopicPage from '@/components/layout/TopicPage.vue'
import DataComputedDemo from '@/components/topics/options-api/DataComputedDemo.vue'
import WatchDemo from '@/components/topics/options-api/WatchDemo.vue'
import LifecycleDemo from '@/components/topics/options-api/LifecycleDemo.vue'
import PropsEmitsSlotsDemo from '@/components/topics/options-api/PropsEmitsSlotsDemo.vue'
import WhenToUseDemo from '@/components/topics/options-api/WhenToUseDemo.vue'
import { getTopicByPath } from '@/data/topics'

const topic = getTopicByPath('/options-api')!
</script>

<template>
  <TopicPage
    :title="topic.title"
    :description="topic.description"
    :subtopics="topic.subtopics"
    :show-placeholder="false"
  >
    <div class="examples">
      <DataComputedDemo />
      <WatchDemo />
      <LifecycleDemo />
      <PropsEmitsSlotsDemo />
      <WhenToUseDemo />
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
