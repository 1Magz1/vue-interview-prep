import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useSessionStore = defineStore('session', () => {
  const userName = ref('Гость')
  const role = ref<'guest' | 'editor' | 'admin'>('guest')
  const loginCount = ref(0)

  const isAuthenticated = computed(() => role.value !== 'guest')
  const badge = computed(() => (isAuthenticated.value ? `${userName.value} / ${role.value}` : 'Гость'))

  function loginAsEditor() {
    userName.value = 'Марина'
    role.value = 'editor'
    loginCount.value += 1
  }

  function loginAsAdmin() {
    userName.value = 'Алексей'
    role.value = 'admin'
    loginCount.value += 1
  }

  function logout() {
    userName.value = 'Гость'
    role.value = 'guest'
  }

  return {
    userName,
    role,
    loginCount,
    isAuthenticated,
    badge,
    loginAsEditor,
    loginAsAdmin,
    logout,
  }
})
