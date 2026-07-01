/**
 * Упрощённая учебная реализация реактивности Vue 2.
 *
 * Цель файла — показать, как Vue 2 отслеживал изменения до появления Proxy в Vue 3.
 * Это не production-код, а модель для глоссария: здесь видно, почему во Vue 2
 * нужны были Vue.set и переопределённые методы массивов.
 *
 * Общая схема:
 * 1. observe() обходит объект и для каждого ключа вызывает defineReactive().
 * 2. defineReactive() заменяет поле на getter/setter через Object.defineProperty.
 * 3. При чтении свойства getter подписывает активный watcher на Dep этого поля.
 * 4. При записи setter вызывает dep.notify(), и все подписанные watcher-ы перезапускаются.
 * 5. Для массивов дополнительно переопределяются методы-мутаторы (push, splice и т.д.).
 */

type Effect = () => void

interface ReactiveEffect {
  run: Effect
  deps: Set<Dep>
}

/**
 * Dep (dependency) — список подписчиков на одно реактивное поле.
 * В Vue 2 у каждого реактивного свойства был свой Dep.
 */
class Dep {
  private subs = new Set<Effect>()

  depend(effect: ReactiveEffect): void {
    effect.deps.add(this)
    this.subs.add(effect.run)
  }

  removeSub(effect: Effect): void {
    this.subs.delete(effect)
  }

  notify(): void {
    // Копируем подписчиков, чтобы безопасно вызывать эффекты во время обхода.
    ;[...this.subs].forEach((effect) => effect())
  }
}

/** Активный watcher, который сейчас собирает зависимости. */
let activeEffect: ReactiveEffect | null = null

/**
 * Dep на уровне всего объекта.
 * Нужен для Vue.set: когда добавляется новый ключ, у него ещё нет своего Dep,
 * но объект всё равно должен уведомить подписчиков.
 */
const objectDeps = new WeakMap<object, Dep>()

function getObjectDep(obj: object): Dep {
  let dep = objectDeps.get(obj)
  if (!dep) {
    dep = new Dep()
    objectDeps.set(obj, dep)
  }
  return dep
}

function cleanup(effect: ReactiveEffect): void {
  effect.deps.forEach((dep) => dep.removeSub(effect.run))
  effect.deps.clear()
}

/**
 * Упрощённый аналог watchEffect / Watcher в Vue 2.
 * На каждом запуске эффект заново собирает зависимости.
 */
export function watchEffect(effect: Effect): () => void {
  const reactiveEffect: ReactiveEffect = {
    deps: new Set(),
    run: () => {
      cleanup(reactiveEffect)
      activeEffect = reactiveEffect
      effect()
      activeEffect = null
    },
  }

  reactiveEffect.run()

  return () => {
    cleanup(reactiveEffect)
    if (activeEffect === reactiveEffect) {
      activeEffect = null
    }
  }
}

function depend(dep: Dep): void {
  if (activeEffect) {
    dep.depend(activeEffect)
  }
}

/** Методы массива, которые Vue 2 переопределял для отслеживания мутаций. */
const ARRAY_MUTATOR_METHODS = [
  'push',
  'pop',
  'shift',
  'unshift',
  'splice',
  'sort',
  'reverse',
] as const

/**
 * Vue 2 не мог перехватить arr[i] = value и arr.length = n через defineProperty.
 * Поэтому он патчил прототипные методы массива и вызывал notify() после них.
 */
function observeArray(arr: unknown[], notify: () => void): void {
  ARRAY_MUTATOR_METHODS.forEach((method) => {
    const original = Array.prototype[method] as (...args: unknown[]) => unknown

    Object.defineProperty(arr, method, {
      value(...args: unknown[]) {
        const result = original.apply(this, args)
        notify()
        return result
      },
      writable: true,
      enumerable: false,
      configurable: true,
    })
  })
}

/**
 * Делает одно поле объекта реактивным.
 * Важно: реактивным становится только этот ключ, объявленный во время observe().
 */
function defineReactive<T extends Record<string, unknown>>(obj: T, key: string, value: unknown): void {
  const dep = new Dep()

  const notify = (): void => {
    dep.notify()
    getObjectDep(obj).notify()
  }

  if (Array.isArray(value)) {
    // Для мутаций массива достаточно уведомить Dep поля items.
    // Watcher уже подписан на него, когда читает state.items.
    observeArray(value, () => dep.notify())
  }

  Object.defineProperty(obj, key, {
    enumerable: true,
    configurable: true,
    get() {
      depend(dep)
      depend(getObjectDep(obj))
      return value
    },
    set(newValue: unknown) {
      if (newValue === value) return
      value = newValue

      if (Array.isArray(value)) {
        observeArray(value, () => dep.notify())
      }

      notify()
    },
  })
}

/**
 * Точка входа: превращает обычный объект в "vue2-подобный" реактивный объект.
 */
export function observe<T extends Record<string, unknown>>(obj: T): T {
  getObjectDep(obj)
  Object.keys(obj).forEach((key) => {
    defineReactive(obj, key, obj[key])
  })

  return obj
}

/**
 * Явно читает все текущие ключи объекта, чтобы watcher подписался на них.
 * Используется в демо вместо JSON.stringify, потому что stringify
 * не всегда надёжно собирает зависимости в учебной модели.
 */
export function trackObject<T extends Record<string, unknown>>(obj: T): void {
  depend(getObjectDep(obj))
  Object.keys(obj).forEach((key) => {
    void (obj as Record<string, unknown>)[key]
  })
}

/** Снимок объекта для отображения в UI. */
export function toSnapshot<T extends Record<string, unknown>>(obj: T): string {
  const snapshot: Record<string, unknown> = {}

  Object.keys(obj).forEach((key) => {
    snapshot[key] = (obj as Record<string, unknown>)[key]
  })

  return JSON.stringify(snapshot)
}

/** Читает массив как зависимость watcher-а. */
export function trackArray(arr: unknown[]): string {
  return arr.join(', ')
}

/**
 * Аналог Vue.set / this.$set.
 *
 * Для объектов:
 * - если ключ новый, создаём getter/setter и уведомляем object Dep;
 * - если ключ уже реактивный, просто присваиваем через setter.
 *
 * Для массивов:
 * - Vue 2 использовал splice, чтобы изменение прошло через мутатор и вызвало notify().
 */
export function vueSet(
  target: Record<string, unknown> | unknown[],
  key: string | number,
  value: unknown,
): void {
  if (Array.isArray(target)) {
    const index = Number(key)

    if (index >= target.length) {
      target.splice(index, 0, value)
    } else {
      target.splice(index, 1, value)
    }

    return
  }

  const descriptor = Object.getOwnPropertyDescriptor(target, key)
  const record = target as Record<string, unknown>

  if (descriptor?.get) {
    record[key] = value
    return
  }

  if (descriptor) {
    delete record[key]
  }

  defineReactive(target, String(key), value)
  getObjectDep(target).notify()
}

export function createVue2LikeState<T extends Record<string, unknown>>(initial: T): T {
  return observe({ ...initial })
}

/** Возвращает фактическое содержимое массива (включая нереактивные изменения). */
export function readArrayCopy(arr: unknown[]): unknown[] {
  return [...arr]
}
