import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TopicView from '../views/TopicView.vue'
import { topics } from '@/data/topics'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    ...topics.map((topic) => ({
      path: topic.path,
      name: topic.id,
      component: TopicView,
    })),
  ],
})

export default router
