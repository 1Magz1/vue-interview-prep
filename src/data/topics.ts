export type TopicGroupId = 'vue2' | 'vue3' | 'ecosystem' | 'advanced'

export interface TopicGroup {
  id: TopicGroupId
  title: string
}

export interface Topic {
  id: string
  title: string
  path: string
  description: string
  group: TopicGroupId
  subtopics: string[]
}

export const topicGroups: TopicGroup[] = [
  { id: 'vue2', title: 'Vue 2 и Options API' },
  { id: 'vue3', title: 'Vue 3' },
  { id: 'ecosystem', title: 'Экосистема' },
  { id: 'advanced', title: 'Продвинутое' },
]

export const topics: Topic[] = [
  {
    id: 'vue2',
    title: 'Vue 2',
    path: '/vue2',
    description: 'Жизненный цикл, модель компонента и контекст миграции на Vue 3.',
    group: 'vue2',
    subtopics: [
      'Жизненный цикл и модель компонента',
      'Vuex, mixins, filters (legacy)',
      'Порядок выполнения mixins',
      'Отличия от Vue 3',
      'Типичные ошибки при миграции',
    ],
  },
  {
    id: 'options-api',
    title: 'Options API',
    path: '/options-api',
    description: 'Классический API Vue: data, methods, computed, watch и lifecycle.',
    group: 'vue2',
    subtopics: [
      'data, methods, computed, watch',
      'Хуки жизненного цикла',
      'props, emits, slots',
      'Когда Options API всё ещё уместен',
    ],
  },
  {
    id: 'vue2-reactivity',
    title: 'Реактивность Vue 2',
    path: '/vue2-reactivity',
    description: 'Как работает реактивность во Vue 2 через Object.defineProperty.',
    group: 'vue2',
    subtopics: [
      'Object.defineProperty',
      'Ограничения: добавление/удаление свойств, индексы массива',
      'Vue.set / this.$set',
      'Отслеживание зависимостей и обновление watchers',
      'Сравнение с Proxy-реактивностью Vue 3',
    ],
  },
  {
    id: 'vue3-reactivity',
    title: 'Реактивность Vue 3',
    path: '/vue3-reactivity',
    description: 'Реактивная система Vue 3 на основе Proxy.',
    group: 'vue3',
    subtopics: [
      'ref, reactive, computed, watch, watchEffect',
      'Proxy-реактивность и краевые случаи',
      'shallowRef, shallowReactive, readonly',
      'toRef, toRefs',
    ],
  },
  {
    id: 'composition-api',
    title: 'Composition API',
    path: '/composition-api',
    description: 'setup, composables и современные паттерны Vue.',
    group: 'vue3',
    subtopics: [
      'setup и script setup',
      'Composables',
      'Хуки жизненного цикла',
      'provide / inject',
      'Сравнение с Options API',
    ],
  },
  {
    id: 'router',
    title: 'Router',
    path: '/router',
    description: 'Маршрутизация, guards, lazy loading и вложенные маршруты.',
    group: 'ecosystem',
    subtopics: [
      'Навигационные хуки',
      'Ленивая загрузка',
      'Вложенные маршруты',
      'Route meta и программная навигация',
    ],
  },
  {
    id: 'pinia',
    title: 'Pinia',
    path: '/pinia',
    description: 'Управление состоянием с Pinia и сравнение с Vuex.',
    group: 'ecosystem',
    subtopics: [
      'Stores, state, getters, actions',
      'Composition vs Options стиль store',
      'Сравнение с Vuex (Vue 2)',
    ],
  },
  {
    id: 'performance',
    title: 'Производительность',
    path: '/performance',
    description: 'Производительность рендеринга и реактивности во Vue.',
    group: 'advanced',
    subtopics: [
      'v-memo, keep-alive, ленивые компоненты',
      'Оптимизация реактивности',
    ],
  },
  {
    id: 'testing',
    title: 'Тестирование',
    path: '/testing',
    description: 'Тестирование компонентов и unit-тесты с Vitest.',
    group: 'advanced',
    subtopics: [
      'Основы Vitest',
      'Тестирование компонентов',
      'Моки composables и stores',
    ],
  },
]

export function getTopicByPath(path: string): Topic | undefined {
  return topics.find((topic) => topic.path === path)
}

export function getTopicsByGroup(groupId: TopicGroupId): Topic[] {
  return topics.filter((topic) => topic.group === groupId)
}
