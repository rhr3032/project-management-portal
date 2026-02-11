<template>
  <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 motion-card">
    <p class="text-xs uppercase tracking-wide text-slate-500">{{ label }}</p>
    <div class="mt-3 flex items-center justify-between">
      <p class="text-2xl font-semibold text-white">{{ value }}</p>
      <span class="rounded-full px-2 py-1 text-xs" :class="toneClass">{{ tone }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ label: string; value: string | number; tone: string }>()

const toneClass = computed(() => {
  switch (props.tone) {
    case 'Up':
      return 'bg-emerald-500/20 text-emerald-200'
    case 'Alert':
      return 'bg-rose-500/20 text-rose-200'
    case 'Focus':
      return 'bg-blue-500/20 text-blue-200'
    default:
      return 'bg-slate-500/20 text-slate-200'
  }
})
</script>
