import { defineStore } from 'pinia'

export interface CounterHistoryEntry {
  label: string
  value: number
}

export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0,
    step: 1,
    history: [] as CounterHistoryEntry[],
  }),
  getters: {
    doubleCount: (state) => state.count * 2,
    isEven: (state) => state.count % 2 === 0,
    status(): string {
      return this.isEven ? 'чётное значение' : 'нечётное значение'
    },
  },
  actions: {
    increment() {
      this.count += this.step
      this.history.unshift({ label: `increment +${this.step}`, value: this.count })
    },
    decrement() {
      this.count -= this.step
      this.history.unshift({ label: `decrement -${this.step}`, value: this.count })
    },
    setStep(step: number) {
      this.step = step
      this.history.unshift({ label: `step = ${step}`, value: this.count })
    },
    reset() {
      this.count = 0
      this.step = 1
      this.history = [{ label: 'reset', value: this.count }]
    },
    async incrementLater() {
      await new Promise((resolve) => window.setTimeout(resolve, 350))
      this.increment()
      this.history.unshift({ label: 'async action resolved', value: this.count })
    },
  },
})
