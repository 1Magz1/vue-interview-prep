<script setup lang="ts">
import TopicPage from '@/components/layout/TopicPage.vue'
import ScriptSetupDemo from '@/components/topics/composition-api/ScriptSetupDemo.vue'
import ComposablesDemo from '@/components/topics/composition-api/ComposablesDemo.vue'
import LifecycleCompositionDemo from '@/components/topics/composition-api/LifecycleCompositionDemo.vue'
import ProvideInjectDemo from '@/components/topics/composition-api/ProvideInjectDemo.vue'
import OptionsVsCompositionDemo from '@/components/topics/composition-api/OptionsVsCompositionDemo.vue'
import { getTopicByPath } from '@/data/topics'

const topic = getTopicByPath('/composition-api')!
</script>

<template>
  <TopicPage
    :title="topic.title"
    :description="topic.description"
    :subtopics="topic.subtopics"
    :show-placeholder="false"
  >
    <div class="examples">
      <ScriptSetupDemo />
      <ComposablesDemo />
      <LifecycleCompositionDemo />
      <ProvideInjectDemo />
      <OptionsVsCompositionDemo />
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
