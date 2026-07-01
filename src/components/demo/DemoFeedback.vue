<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>

<template>
  <p class="demo-feedback">{{ message }}</p>
</template>
