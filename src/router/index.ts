import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TopicView from '../views/TopicView.vue'
import Vue2ReactivityView from '../views/topics/Vue2ReactivityView.vue'
import OptionsApiView from '../views/topics/OptionsApiView.vue'
import Vue2OverviewView from '../views/topics/Vue2OverviewView.vue'
import Vue3ReactivityView from '../views/topics/Vue3ReactivityView.vue'
import CompositionApiView from '../views/topics/CompositionApiView.vue'
import { topics } from '@/data/topics'

const customViews: Record<string, typeof TopicView> = {
  vue2: Vue2OverviewView,
  'vue2-reactivity': Vue2ReactivityView,
  'options-api': OptionsApiView,
  'vue3-reactivity': Vue3ReactivityView,
  'composition-api': CompositionApiView,
}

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
      component: customViews[topic.id] ?? TopicView,
    })),
  ],
})

export default router
