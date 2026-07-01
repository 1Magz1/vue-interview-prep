import { computed, ref } from 'vue'

export function useCounter(initial = 0) {
  const count = ref(initial)
  const doubled = computed(() => count.value * 2)

  function increment(): void {
    count.value += 1
  }

  function decrement(): void {
    count.value -= 1
  }

  function reset(): void {
    count.value = initial
  }

  return {
    count,
    doubled,
    increment,
    decrement,
    reset,
  }
}
