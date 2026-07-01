<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TopicPage from '@/components/layout/TopicPage.vue'
import { getTopicByPath } from '@/data/topics'

const route = useRoute()

const topic = computed(() => getTopicByPath(route.path))
</script>

<template>
  <TopicPage
    v-if="topic"
    :title="topic.title"
    :description="topic.description"
    :subtopics="topic.subtopics"
  />
</template>
