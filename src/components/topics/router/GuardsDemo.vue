<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import DemoButtonLegend from '@/components/demo/DemoButtonLegend.vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import DemoFeedback from '@/components/demo/DemoFeedback.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import {
  clearRouterLog,
  isDemoAuthenticated,
  routerNavigationLog,
  setDemoAuthenticated,
} from '@/router/navigationLog'

const router = useRouter()
const isAuth = ref(isDemoAuthenticated())
const lastAction = ref('Попробуйте открыть Admin без входа')

function login(): void {
  setDemoAuthenticated(true)
  isAuth.value = true
  lastAction.value = 'Вход выполнен. Теперь guard пропустит на /router/admin.'
}

function logout(): void {
  setDemoAuthenticated(false)
  isAuth.value = false
  lastAction.value = 'Выход выполнен. Admin снова заблокирован guard-ом.'
}

function goAdmin(): void {
  if (!isAuth.value) {
    void router.push({ name: 'router-demo-admin' }).catch(() => undefined)
    lastAction.value = 'Навигация на Admin отменена guard-ом (requiresAuth).'
    return
  }

  void router.push({ name: 'router-demo-admin' })
  lastAction.value = 'Навигация на Admin разрешена guard-ом.'
}
</script>

<template>
  <DemoCard
    title="Навигационные хуки"
    description="beforeEach проверяет маршрут до перехода и может отменить навигацию."
  >
    <LessonKeyPoint>
      <code>beforeEach</code> запускается при каждом переходе. Если guard вызывает
      <code>next(false)</code>, URL не меняется.
    </LessonKeyPoint>

    <p><strong>Авторизация в демо:</strong> {{ isAuth ? 'вошли' : 'гость' }}</p>
    <DemoFeedback :message="lastAction" />

    <div class="actions">
      <button type="button" class="demo-btn--success" @click="login">Войти</button>
      <button type="button" @click="logout">Выйти</button>
      <button type="button" class="demo-btn--warn" @click="goAdmin">Перейти в Admin</button>
      <button type="button" @click="clearRouterLog">Очистить лог guard</button>
    </div>

    <ul v-if="routerNavigationLog.length" class="logs">
      <li v-for="(log, index) in routerNavigationLog" :key="index">{{ log }}</li>
    </ul>

    <DemoButtonLegend />

    <LessonDetails>
      <ul>
        <li>Для <code>/router/admin</code> в meta задано <code>requiresAuth: true</code>.</li>
        <li>Глобальный <code>beforeEach</code> пишет шаги в лог выше.</li>
        <li>Красная кнопка без входа не меняет страницу — это ожидаемое поведение.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.logs {
  margin: 0;
  padding-left: 1.2rem;
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
}
</style>
