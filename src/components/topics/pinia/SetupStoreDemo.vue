<script setup lang="ts">
import { storeToRefs } from 'pinia'
import DemoCard from '@/components/demo/DemoCard.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'
import { useSessionStore } from '@/stores/session'

const session = useSessionStore()
const { userName, role, loginCount, isAuthenticated, badge } = storeToRefs(session)
const { loginAsEditor, loginAsAdmin, logout } = session
</script>

<template>
  <DemoCard
    title="Setup-style store"
    description="Pinia store можно описывать как composable: ref, computed и функции возвращаются наружу."
  >
    <LessonKeyPoint>
      Setup-store удобен, когда логика уже написана в Composition API стиле или store использует другие
      composables.
    </LessonKeyPoint>

    <div class="session">
      <p><strong>userName:</strong> {{ userName }}</p>
      <p><strong>role:</strong> {{ role }}</p>
      <p><strong>isAuthenticated:</strong> {{ isAuthenticated }}</p>
      <p><strong>badge getter:</strong> {{ badge }}</p>
      <p><strong>loginCount:</strong> {{ loginCount }}</p>
    </div>

    <div class="actions">
      <button type="button" class="demo-btn--success" @click="loginAsEditor">
        Войти как editor
      </button>
      <button type="button" class="demo-btn--success" @click="loginAsAdmin">
        Войти как admin
      </button>
      <button type="button" @click="logout">Выйти</button>
    </div>

    <LessonDetails>
      <ul>
        <li>В option-store Pinia сама создаёт <code>state/getters/actions</code>.</li>
        <li>В setup-store вы явно возвращаете публичные <code>ref</code>, <code>computed</code> и функции.</li>
        <li>Не вернули значение из setup-store — компонент и devtools его не увидят.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.session {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.5rem;
}

.session p {
  margin: 0;
  padding: 0.65rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
