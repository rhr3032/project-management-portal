<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Projects</p>
        <h1 class="text-3xl font-semibold">Project Portfolio</h1>
      </div>
      <button class="rounded-2xl bg-blue-500 px-4 py-2 text-xs font-semibold text-white" @click="addQuickProject">
        New Project
      </button>
    </div>

    <div class="grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 md:grid-cols-3">
      <div>
        <label class="text-xs text-slate-400">Status</label>
        <select v-model="filters.status" class="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs">
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="Active">Active</option>
          <option value="On Hold">On Hold</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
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
        <label class="text-xs text-slate-400">Search</label>
        <input v-model="filters.search" class="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs" placeholder="Search projects" />
      </div>
    </div>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3 motion-stagger">
      <ProjectCard v-for="project in filteredProjects" :key="project._id" :project="project" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive } from 'vue'
import ProjectCard from '~~/components/ProjectCard.vue'
import { useProjectStore } from '~~/stores/useProjectStore'


const projectStore = useProjectStore()
const filters = reactive({ status: '', priority: '', search: '' })

onMounted(() => {
  projectStore.fetchProjects()
})

const filteredProjects = computed(() => {
  return projectStore.projects.filter(project => {
    const matchesStatus = filters.status ? project.status === filters.status : true
    const matchesPriority = filters.priority ? project.priority === filters.priority : true
    const matchesSearch = filters.search
      ? project.name.toLowerCase().includes(filters.search.toLowerCase())
      : true
    return matchesStatus && matchesPriority && matchesSearch
  })
})

const addQuickProject = async () => {
  await projectStore.createProject({
    name: 'New Project Draft',
    status: 'Pending',
    priority: 'Medium'
  })
}
</script>
