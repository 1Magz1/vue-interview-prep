<script lang="ts">
import { defineComponent } from 'vue'
import { logMixinOrder } from '@/components/topics/vue2/mixinOrderLogger'

const mixinA = {
  beforeCreate() {
    logMixinOrder('beforeCreate → mixin A')
  },
  created() {
    logMixinOrder('created → mixin A')
  },
  beforeMount() {
    logMixinOrder('beforeMount → mixin A')
  },
  mounted() {
    logMixinOrder('mounted → mixin A')
  },
  beforeUnmount() {
    logMixinOrder('beforeUnmount → mixin A')
  },
  unmounted() {
    logMixinOrder('unmounted → mixin A')
  },
}

const mixinB = {
  beforeCreate() {
    logMixinOrder('beforeCreate → mixin B')
  },
  created() {
    logMixinOrder('created → mixin B')
  },
  beforeMount() {
    logMixinOrder('beforeMount → mixin B')
  },
  mounted() {
    logMixinOrder('mounted → mixin B')
  },
  beforeUnmount() {
    logMixinOrder('beforeUnmount → mixin B')
  },
  unmounted() {
    logMixinOrder('unmounted → mixin B')
  },
}

export default defineComponent({
  mixins: [mixinA, mixinB],
  beforeCreate() {
    logMixinOrder('beforeCreate → компонент')
  },
  created() {
    logMixinOrder('created → компонент')
  },
  beforeMount() {
    logMixinOrder('beforeMount → компонент')
  },
  mounted() {
    logMixinOrder('mounted → компонент')
  },
  beforeUnmount() {
    logMixinOrder('beforeUnmount → компонент')
  },
  unmounted() {
    logMixinOrder('unmounted → компонент')
  },
})
</script>

<template>
  <p class="child">Дочерний компонент с <code>mixins: [mixinA, mixinB]</code></p>
</template>

<style scoped>
.child {
  margin: 0;
  padding: 0.75rem;
  border: 1px dashed var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
  font-size: 0.9rem;
}

code {
  font-family: ui-monospace, monospace;
  font-size: 0.85em;
}
</style>
