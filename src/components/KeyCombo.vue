<script setup lang="ts">
defineProps<{ keys: string[] }>()
</script>

<template>
  <span class="key-combo">
    <template v-for="(k, i) in keys" :key="i">
      <span v-if="i > 0" class="key-plus">+</span>
      <kbd class="kbd">{{ k }}</kbd>
    </template>
  </span>
</template>

<style scoped>
.key-combo { display: inline-flex; align-items: center; gap: 0.25rem; white-space: nowrap; vertical-align: middle; }
.key-plus { color: var(--text-muted); font-size: 0.75rem; }
</style>
