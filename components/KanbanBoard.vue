<template>
  <div class="grid gap-4 lg:grid-cols-4">
    <div
      v-for="column in columns"
      :key="column"
      class="rounded-2xl border border-slate-800 bg-slate-900/40 p-4"
      @dragover.prevent
      @drop="handleDrop(column)"
    >
      <div class="flex items-center justify-between">
        <h4 class="text-sm font-semibold text-slate-200">{{ column }}</h4>
        <span class="text-xs text-slate-500">{{ tasksByStatus(column).length }}</span>
      </div>
      <div class="mt-4 space-y-3">
        <div
          v-for="task in tasksByStatus(column)"
          :key="task._id"
          class="cursor-move rounded-2xl border border-slate-800 bg-slate-950/40 p-3 text-xs text-slate-300"
          draggable="true"
          @dragstart="handleDrag(task._id)"
        >
          <p class="text-sm text-white">{{ task.title }}</p>
          <p class="mt-1 text-xs text-slate-500">{{ task.priority }} priority</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Task } from '~~/stores/useTaskStore'

const props = defineProps<{ tasks: Task[] }>()
const emit = defineEmits(['move'])
const dragged = ref<string | null>(null)

const columns: Task['status'][] = ['Todo', 'In Progress', 'Review', 'Done']

const tasksByStatus = (status: Task['status']) =>
  props.tasks.filter(task => task.status === status)

const handleDrag = (id: string) => {
  dragged.value = id
}

const handleDrop = (status: Task['status']) => {
  if (!dragged.value) return
  emit('move', { id: dragged.value, status })
  dragged.value = null
}
</script>
