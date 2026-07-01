<script lang="ts">
import { defineComponent } from 'vue'

const sharedMixin = {
  methods: {
    formatStatus(): string {
      return 'из mixin A'
    },
    helperFromA(): string {
      return 'helper A'
    },
  },
}

const anotherMixin = {
  methods: {
    formatStatus(): string {
      return 'из mixin B'
    },
    helperFromB(): string {
      return 'helper B'
    },
  },
}

export default defineComponent({
  mixins: [sharedMixin, anotherMixin],
  methods: {
    formatStatus(): string {
      return 'из самого компонента'
    },
  },
})
</script>

<template>
  <div class="mixin-result">
    <p><strong>formatStatus():</strong> {{ formatStatus() }}</p>
    <p><strong>helperFromA():</strong> {{ helperFromA() }}</p>
    <p><strong>helperFromB():</strong> {{ helperFromB() }}</p>
  </div>
</template>

<style scoped>
.mixin-result p {
  margin: 0;
  font-family: ui-monospace, monospace;
  font-size: 0.88rem;
}

.mixin-result p + p {
  margin-top: 0.35rem;
}
</style>
