<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Dashboard</p>
        <h1 class="text-3xl font-semibold">Overview</h1>
      </div>
      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 px-4 py-2 text-xs text-slate-300">
        Last sync: {{ new Date().toLocaleDateString() }}
      </div>
    </div>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <StatCard label="Total Projects" :value="stats.total" tone="Focus" />
      <StatCard label="Active Projects" :value="stats.active" tone="Up" />
      <StatCard label="Completed" :value="stats.completed" tone="Focus" />
      <StatCard label="Overdue" :value="stats.overdue" tone="Alert" />
      <StatCard label="High Priority" :value="stats.highPriority" tone="Alert" />
      <StatCard label="Upcoming Deadlines" :value="stats.upcoming" tone="Up" />
    </div>

    <div class="grid gap-6 lg:grid-cols-[1.6fr,1fr]">
      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold">Analytics Summary</h3>
          <span class="text-xs text-slate-500">Last 30 days</span>
        </div>
        <div class="mt-6 grid gap-4 md:grid-cols-3">
          <div class="rounded-2xl bg-slate-950/60 p-4">
            <p class="text-xs text-slate-500">Velocity</p>
            <p class="mt-2 text-2xl font-semibold">+18%</p>
          </div>
          <div class="rounded-2xl bg-slate-950/60 p-4">
            <p class="text-xs text-slate-500">Budget Used</p>
            <p class="mt-2 text-2xl font-semibold">62%</p>
          </div>
          <div class="rounded-2xl bg-slate-950/60 p-4">
            <p class="text-xs text-slate-500">Client Health</p>
            <p class="mt-2 text-2xl font-semibold">92%</p>
          </div>
        </div>
      </div>
      <ActivityFeed />
    </div>

    <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-semibold">Recent Projects</h3>
        <NuxtLink class="text-xs text-blue-300" to="/projects">View all</NuxtLink>
      </div>
      <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <ProjectCard v-for="project in projectStore.projects.slice(0, 6)" :key="project._id" :project="project" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import ActivityFeed from '~~/components/ActivityFeed.vue'
import ProjectCard from '~~/components/ProjectCard.vue'
import StatCard from '~~/components/StatCard.vue'
import { useProjectStore } from '~~/stores/useProjectStore'


const projectStore = useProjectStore()

onMounted(() => {
  projectStore.fetchProjects()
})

const stats = computed(() => {
  const projects = projectStore.projects
  const now = new Date().toISOString()
  return {
    total: projects.length,
    active: projects.filter(project => project.status === 'Active').length,
    completed: projects.filter(project => project.status === 'Completed').length,
    overdue: projects.filter(project => project.deadline && project.deadline < now).length,
    highPriority: projects.filter(project => project.priority === 'High' || project.priority === 'Urgent').length,
    upcoming: projects.filter(project => project.deadline && project.deadline >= now).length
  }
})
</script>
