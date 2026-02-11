<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Tasks</p>
        <h1 class="text-3xl font-semibold">Execution Board</h1>
      </div>
      <button class="rounded-2xl bg-blue-500 px-4 py-2 text-xs font-semibold text-white" @click="addQuickTask">
        New Task
      </button>
    </div>

    <div class="grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 md:grid-cols-3">
      <div>
        <label class="text-xs text-slate-400">Priority</label>
        <select v-model="filters.priority" class="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs">
          <option value="">All</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Urgent">Urgent</option>
        </select>
      </div>
      <div>
        <label class="text-xs text-slate-400">Status</label>
        <select v-model="filters.status" class="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs">
          <option value="">All</option>
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Review">Review</option>
          <option value="Done">Done</option>
        </select>
      </div>
      <div>
        <label class="text-xs text-slate-400">Search</label>
        <input v-model="filters.search" class="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs" placeholder="Search tasks" />
      </div>
    </div>

    <KanbanBoard :tasks="filteredTasks" @move="moveTask" />

    <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 motion-fade-up">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-semibold">Upcoming Tasks</h3>
        <span class="text-xs text-slate-500">{{ filteredTasks.length }} tasks</span>
      </div>
      <div class="mt-4 space-y-3">
        <div v-for="task in filteredTasks" :key="task._id" class="flex items-center justify-between rounded-2xl bg-slate-950/60 px-4 py-3 text-sm">
          <div>
            <p class="text-slate-200">{{ task.title }}</p>
            <p class="text-xs text-slate-500">{{ task.priority }} · {{ task.status }}</p>
          </div>
          <span class="text-xs text-slate-400">{{ task.deadline || 'No deadline' }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive } from 'vue'
import KanbanBoard from '~~/components/KanbanBoard.vue'
import { useTaskStore } from '~~/stores/useTaskStore'

const taskStore = useTaskStore()
const filters = reactive({ priority: '', status: '', search: '' })

onMounted(() => {
  taskStore.fetchTasks()
})

const filteredTasks = computed(() =>
  taskStore.tasks.filter(task => {
    const matchesPriority = filters.priority ? task.priority === filters.priority : true
    const matchesStatus = filters.status ? task.status === filters.status : true
    const matchesSearch = filters.search
      ? task.title.toLowerCase().includes(filters.search.toLowerCase())
      : true
    return matchesPriority && matchesStatus && matchesSearch
  })
)

const moveTask = async (payload: { id: string; status: string }) => {
  await taskStore.updateTask(payload.id, { status: payload.status as any })
}

const addQuickTask = async () => {
  await taskStore.createTask({
    title: 'New task draft',
    status: 'Todo',
    priority: 'Medium'
  })
}
</script>
