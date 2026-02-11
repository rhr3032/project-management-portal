<template>
  <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 motion-card">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-lg font-semibold text-white">{{ project.name }}</p>
        <p class="mt-1 text-xs text-slate-500">{{ project.status }} · {{ project.priority }}</p>
      </div>
      <span class="rounded-full bg-blue-500/20 px-2 py-1 text-xs text-blue-200">
        {{ project.progress }}%
      </span>
    </div>
    <p class="mt-3 text-sm text-slate-400 line-clamp-2">
      {{ project.description || 'No description yet.' }}
    </p>
    <div class="mt-4 flex items-center justify-between text-xs text-slate-500">
      <span>Deadline: {{ project.deadline || 'TBD' }}</span>
      <NuxtLink class="text-blue-300" :to="`/projects/${project._id}`">
        View
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Project } from '~~/stores/useProjectStore'

defineProps<{ project: Project }>()
</script>
