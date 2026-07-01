import { ref } from 'vue'

export const routerNavigationLog = ref<string[]>([])

export function pushRouterLog(message: string): void {
  const time = new Date().toLocaleTimeString('ru-RU')
  routerNavigationLog.value.unshift(`[${time}] ${message}`)
  if (routerNavigationLog.value.length > 8) {
    routerNavigationLog.value.pop()
  }
}

export function clearRouterLog(): void {
  routerNavigationLog.value = []
}

const AUTH_KEY = 'router-demo-auth'

export function isDemoAuthenticated(): boolean {
  return sessionStorage.getItem(AUTH_KEY) === '1'
}

export function setDemoAuthenticated(value: boolean): void {
  sessionStorage.setItem(AUTH_KEY, value ? '1' : '0')
}
