import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TopicView from '../views/TopicView.vue'
import Vue2ReactivityView from '../views/topics/Vue2ReactivityView.vue'
import OptionsApiView from '../views/topics/OptionsApiView.vue'
import Vue2OverviewView from '../views/topics/Vue2OverviewView.vue'
import Vue3ReactivityView from '../views/topics/Vue3ReactivityView.vue'
import CompositionApiView from '../views/topics/CompositionApiView.vue'
import RouterTopicView from '../views/topics/RouterTopicView.vue'
import PiniaTopicView from '../views/topics/PiniaTopicView.vue'
import { topics } from '@/data/topics'
import {
  isDemoAuthenticated,
  pushRouterLog,
} from '@/router/navigationLog'

const customViews: Record<string, typeof TopicView> = {
  vue2: Vue2OverviewView,
  'vue2-reactivity': Vue2ReactivityView,
  'options-api': OptionsApiView,
  'vue3-reactivity': Vue3ReactivityView,
  'composition-api': CompositionApiView,
  router: RouterTopicView,
  pinia: PiniaTopicView,
}

const topicRoutes = topics
  .filter((topic) => topic.id !== 'router')
  .map((topic) => ({
    path: topic.path,
    name: topic.id,
    component: customViews[topic.id] ?? TopicView,
  }))

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    ...topicRoutes,
    {
      path: '/router',
      name: 'router',
      component: RouterTopicView,
      children: [
        {
          path: '',
          name: 'router-demo-home',
          component: () => import('../components/topics/router/pages/DemoHomePage.vue'),
        },
        {
          path: 'catalog',
          name: 'router-demo-catalog',
          component: () => import('../components/topics/router/pages/DemoCatalogPage.vue'),
        },
        {
          path: 'catalog/:id',
          name: 'router-demo-product',
          component: () => import('../components/topics/router/pages/DemoProductPage.vue'),
          props: true,
        },
        {
          path: 'lazy',
          name: 'router-demo-lazy',
          component: () => import('../components/topics/router/pages/DemoLazyPage.vue'),
        },
        {
          path: 'admin',
          name: 'router-demo-admin',
          meta: { requiresAuth: true, title: 'Админка' },
          component: () => import('../components/topics/router/pages/DemoAdminPage.vue'),
        },
      ],
    },
  ],
})

router.beforeEach((to, from, next) => {
  if (to.path.startsWith('/router') || from.path.startsWith('/router')) {
    pushRouterLog(`beforeEach: ${from.fullPath || '(старт)'} → ${to.fullPath}`)
  }

  if (to.meta.requiresAuth && !isDemoAuthenticated()) {
    pushRouterLog('beforeEach: переход отменён — requiresAuth')
    next(false)
    return
  }

  next()
})

export default router
