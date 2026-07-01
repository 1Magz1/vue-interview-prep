<script setup lang="ts">
import { reactive, readonly, ref, shallowReactive, shallowRef } from 'vue'
import DemoButtonLegend from '@/components/demo/DemoButtonLegend.vue'
import DemoCard from '@/components/demo/DemoCard.vue'
import DemoFeedback from '@/components/demo/DemoFeedback.vue'
import LessonDetails from '@/components/demo/LessonDetails.vue'
import LessonKeyPoint from '@/components/demo/LessonKeyPoint.vue'

const deepList = ref([{ text: 'глубокий' }])
const shallowList = shallowRef([{ text: 'shallow' }])
const shallowState = shallowReactive({ nested: { count: 1 } })
const frozen = readonly(reactive({ title: 'Только чтение' }))

const deepUiUpdates = ref(0)
const shallowRefUiUpdates = ref(0)
const shallowReactiveUiUpdates = ref(0)
const lastAction = ref('Нажмите кнопку, чтобы увидеть разницу между UI и памятью')

const memoryShallowText = ref(shallowList.value[0]?.text ?? '')
const memoryNestedCount = ref(shallowState.nested.count)

function syncMemory(): void {
  memoryShallowText.value = shallowList.value[0]?.text ?? ''
  memoryNestedCount.value = shallowState.nested.count
}

function touchDeep(): void {
  deepList.value[0]!.text = `глубокий ${deepUiUpdates.value + 1}`
  deepUiUpdates.value += 1
  syncMemory()
  lastAction.value =
    'ref (глубокий): вложенное поле изменилось — UI обновился, потому что глубокая реактивность отслеживает внутренние поля.'
}

function replaceShallowRef(): void {
  shallowList.value = [{ text: `shallow ${shallowRefUiUpdates.value + 1}` }]
  shallowRefUiUpdates.value += 1
  syncMemory()
  lastAction.value =
    'shallowRef: заменили весь .value — UI обновился. Именно замена верхнего уровня отслеживается.'
}

function mutateShallowRefInner(): void {
  shallowList.value[0]!.text = 'изменено в памяти'
  syncMemory()
  lastAction.value =
    'shallowRef: вложенное поле изменилось в памяти, но UI не обновился — .value массива тот же.'
}

function touchShallowReactiveRoot(): void {
  shallowState.nested = { count: shallowState.nested.count + 1 }
  shallowReactiveUiUpdates.value += 1
  syncMemory()
  lastAction.value = 'shallowReactive: заменили корневой ключ nested — UI обновился.'
}

function touchShallowReactiveNested(): void {
  shallowState.nested.count += 1
  syncMemory()
  lastAction.value =
    'shallowReactive: nested.count++ изменил память, но UI не обновился — отслеживается только верхний уровень.'
}

function tryReadonlyWrite(): void {
  ;(frozen as { title: string }).title = 'Новый заголовок'
  lastAction.value =
    'readonly: попытка записи заблокирована. Откройте консоль — Vue выведет предупреждение.'
}
</script>

<template>
  <DemoCard
    title="shallowRef, shallowReactive, readonly"
    description="Не всегда нужна глубокая реактивность — Vue 3 даёт более лёгкие режимы."
  >
    <LessonKeyPoint>
      <code>shallowRef</code> и <code>shallowReactive</code> обновляют UI только при изменении
      верхнего уровня. Глубокие мутации меняют данные в памяти, но экран может остаться прежним.
    </LessonKeyPoint>

    <DemoFeedback :message="lastAction" />

    <div class="grid">
      <div>
        <h4>ref (глубокий)</h4>
        <p><strong>В UI:</strong> {{ deepList[0]?.text }}</p>
        <p><strong>Обновлений UI:</strong> {{ deepUiUpdates }}</p>
        <button type="button" class="demo-btn--success" @click="touchDeep">Изменить вложенное поле</button>
      </div>

      <div>
        <h4>shallowRef</h4>
        <p><strong>В UI:</strong> {{ shallowList[0]?.text }}</p>
        <p><strong>В памяти:</strong> {{ memoryShallowText }}</p>
        <p><strong>Обновлений UI:</strong> {{ shallowRefUiUpdates }}</p>
        <button type="button" class="demo-btn--success" @click="replaceShallowRef">Заменить .value</button>
        <button type="button" class="demo-btn--warn" @click="mutateShallowRefInner">
          Мутировать вложенное
        </button>
      </div>

      <div>
        <h4>shallowReactive</h4>
        <p><strong>В UI:</strong> {{ shallowState.nested.count }}</p>
        <p><strong>В памяти:</strong> {{ memoryNestedCount }}</p>
        <p><strong>Обновлений UI:</strong> {{ shallowReactiveUiUpdates }}</p>
        <button type="button" class="demo-btn--success" @click="touchShallowReactiveRoot">
          Заменить nested
        </button>
        <button type="button" class="demo-btn--warn" @click="touchShallowReactiveNested">
          nested.count++
        </button>
      </div>

      <div>
        <h4>readonly</h4>
        <p><strong>В UI:</strong> {{ frozen.title }}</p>
        <button type="button" class="demo-btn--warn" @click="tryReadonlyWrite">
          frozen.title = '...'
        </button>
      </div>
    </div>

    <DemoButtonLegend />

    <LessonDetails>
      <ul>
        <li><code>shallowRef</code> — UI реагирует только на <code>ref.value = ...</code>.</li>
        <li><code>shallowReactive</code> — UI реагирует на замену корневых ключей, не на глубокие мутации.</li>
        <li>Если «В памяти» и «В UI» расходятся — это ожидаемое поведение shallow API.</li>
        <li><code>readonly</code> блокирует запись и пишет предупреждение в консоль.</li>
      </ul>
    </LessonDetails>
  </DemoCard>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.75rem;
}

.grid div {
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}

.grid h4 {
  margin: 0 0 0.5rem;
  color: var(--color-heading);
}

.grid p {
  margin: 0.15rem 0;
  font-size: 0.9rem;
}

.grid button {
  margin-top: 0.45rem;
  margin-right: 0.35rem;
}
</style>
