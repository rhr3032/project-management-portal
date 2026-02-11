<template>
  <div class="flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-slate-900/40 p-2">
    <button
      v-for="tab in tabs"
      :key="tab"
      class="rounded-2xl px-4 py-2 text-xs"
      :class="tab === modelValue ? 'bg-blue-500/20 text-blue-100' : 'text-slate-400'"
      @click="$emit('update:modelValue', tab)"
    >
      {{ tab }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ tabs: string[]; modelValue: string }>()
defineEmits(['update:modelValue'])
</script>
