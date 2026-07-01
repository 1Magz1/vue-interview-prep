<script setup lang="ts">
import TopicPage from '@/components/layout/TopicPage.vue'
import PiniaStateActionsDemo from '@/components/topics/pinia/PiniaStateActionsDemo.vue'
import SetupStoreDemo from '@/components/topics/pinia/SetupStoreDemo.vue'
import StoreToRefsDemo from '@/components/topics/pinia/StoreToRefsDemo.vue'
import VuexComparisonDemo from '@/components/topics/pinia/VuexComparisonDemo.vue'
import { getTopicByPath } from '@/data/topics'

const topic = getTopicByPath('/pinia')!
</script>

<template>
  <TopicPage
    :title="topic.title"
    :description="topic.description"
    :subtopics="topic.subtopics"
    :show-placeholder="false"
  >
    <div class="examples">
      <PiniaStateActionsDemo />
      <StoreToRefsDemo />
      <SetupStoreDemo />
      <VuexComparisonDemo />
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
