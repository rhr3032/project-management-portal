<template>
  <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
    <div class="flex items-center justify-between">
      <h3 class="text-sm font-semibold">Recent Activity</h3>
      <span class="text-xs text-slate-500">Live updates</span>
    </div>
    <div class="mt-4 space-y-3 text-sm text-slate-300">
      <div v-for="item in items" :key="item.id" class="flex items-start gap-3">
        <span class="mt-1 h-2 w-2 rounded-full bg-blue-400"></span>
        <div>
          <p class="text-slate-200">{{ item.title }}</p>
          <p class="text-xs text-slate-500">{{ item.time }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const items = [
  { id: 1, title: 'Nova redesign moved to Review', time: '2 hours ago' },
  { id: 2, title: 'Client invoice sent to Aurora Health', time: '5 hours ago' },
  { id: 3, title: 'New brief uploaded for Pulse Analytics', time: 'Yesterday' }
]
</script>
