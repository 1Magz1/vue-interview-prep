// @vitest-environment node

import { describe, expect, it } from 'vitest'
import {
  createVue2LikeState,
  toSnapshot,
  trackArray,
  trackObject,
  vueSet,
  watchEffect,
} from '@/utils/vue2Reactivity'

describe('vue2Reactivity', () => {
  it('обновляет watcher при Vue.set для нового свойства', () => {
    const state = createVue2LikeState<{ name: string; surname?: string }>({ name: 'Анна' })
    let runs = 0
    let snapshot = ''

    watchEffect(() => {
      trackObject(state)
      runs += 1
      snapshot = toSnapshot(state)
    })

    expect(runs).toBe(1)
    expect(snapshot).toBe('{"name":"Анна"}')

    vueSet(state, 'surname', 'Петрова')

    expect(runs).toBe(2)
    expect(snapshot).toBe('{"name":"Анна","surname":"Петрова"}')
  })

  it('не уведомляет watcher при прямом добавлении свойства', () => {
    const state = createVue2LikeState<{ name: string; surname?: string }>({ name: 'Анна' })
    let runs = 0
    let snapshot = ''

    watchEffect(() => {
      trackObject(state)
      runs += 1
      snapshot = toSnapshot(state)
    })

    state.surname = 'Иванова'

    expect(runs).toBe(1)
    expect(snapshot).toBe('{"name":"Анна"}')
  })

  it('делает реактивным свойство, добавленное ранее напрямую', () => {
    const state = createVue2LikeState<{ name: string; surname?: string }>({ name: 'Анна' })
    let runs = 0
    let snapshot = ''

    watchEffect(() => {
      trackObject(state)
      runs += 1
      snapshot = toSnapshot(state)
    })

    state.surname = 'Иванова'
    vueSet(state, 'surname', 'Петрова')

    expect(runs).toBe(2)
    expect(snapshot).toBe('{"name":"Анна","surname":"Петрова"}')
  })

  it('обновляет watcher при push, но не при записи по индексу', () => {
    const state = createVue2LikeState<{ items: string[] }>({ items: ['Vue', 'React'] })
    let runs = 0
    let items = ''

    watchEffect(() => {
      trackObject(state)
      runs += 1
      items = trackArray(state.items)
    })

    state.items[0] = 'Svelte'
    expect(runs).toBe(1)
    expect(items).toBe('Vue, React')

    state.items.push('Angular')
    expect(runs).toBe(2)
    // push реактивен: watcher перечитал массив и увидел нереактивное изменение индекса.
    expect(items).toBe('Svelte, React, Angular')
  })

  it('обновляет watcher при Vue.set для индекса массива', () => {
    const state = createVue2LikeState<{ items: string[] }>({ items: ['Vue', 'React'] })
    let runs = 0
    let items = ''

    watchEffect(() => {
      trackObject(state)
      runs += 1
      items = trackArray(state.items)
    })

    vueSet(state.items, 0, 'Solid')

    expect(runs).toBe(2)
    expect(items).toBe('Solid, React')
  })
})
