<script setup lang="ts">
import TopicPage from '@/components/layout/TopicPage.vue'
import ComponentModelDemo from '@/components/topics/vue2/ComponentModelDemo.vue'
import LegacyPatternsDemo from '@/components/topics/vue2/LegacyPatternsDemo.vue'
import MixinOrderDemo from '@/components/topics/vue2/MixinOrderDemo.vue'
import FiltersLegacyDemo from '@/components/topics/vue2/FiltersLegacyDemo.vue'
import Vue2Vue3DiffDemo from '@/components/topics/vue2/Vue2Vue3DiffDemo.vue'
import MigrationPitfallsDemo from '@/components/topics/vue2/MigrationPitfallsDemo.vue'
import { getTopicByPath } from '@/data/topics'

const topic = getTopicByPath('/vue2')!
</script>

<template>
  <TopicPage
    :title="topic.title"
    :description="topic.description"
    :subtopics="topic.subtopics"
    :show-placeholder="false"
  >
    <div class="examples">
      <ComponentModelDemo />
      <LegacyPatternsDemo />
      <MixinOrderDemo />
      <FiltersLegacyDemo />
      <Vue2Vue3DiffDemo />
      <MigrationPitfallsDemo />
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
