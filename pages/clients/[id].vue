<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Client</p>
        <h1 class="text-3xl font-semibold">{{ client?.name || 'Loading...' }}</h1>
      </div>
      <button class="rounded-2xl border border-slate-800 bg-slate-900/40 px-4 py-2 text-xs">
        Message Client
      </button>
    </div>

    <div class="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 class="text-sm font-semibold">Linked Projects</h3>
        <div class="mt-4 space-y-3">
          <div v-for="project in linkedProjects" :key="project._id" class="flex items-center justify-between rounded-2xl bg-slate-950/60 px-4 py-3 text-sm">
            <span>{{ project.name }}</span>
            <span class="text-xs text-slate-500">{{ project.status }}</span>
          </div>
        </div>
      </div>
      <div class="space-y-4">
        <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 class="text-sm font-semibold">Client Details</h3>
          <div class="mt-4 space-y-2 text-sm text-slate-300">
            <p>{{ client?.email }}</p>
            <p>{{ client?.phone || 'No phone' }}</p>
            <p>{{ client?.company || 'Independent' }}</p>
          </div>
        </div>
        <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 class="text-sm font-semibold">Payment History</h3>
          <p class="mt-3 text-sm text-slate-400">Payment data will appear here.</p>
        </div>
      </div>
    </div>

    <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <h3 class="text-sm font-semibold">Notes & Communication</h3>
      <p class="mt-3 text-sm text-slate-400">
        Track meeting summaries, follow-ups, and deliverable approvals here.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useClientStore } from '~~/stores/useClientStore'
import { useProjectStore } from '~~/stores/useProjectStore'


const route = useRoute()
const clientStore = useClientStore()
const projectStore = useProjectStore()
const client = ref<any | null>(null)

const linkedProjects = computed(() =>
  projectStore.projects.filter(project => project.clientId === client.value?._id)
)

onMounted(async () => {
  const id = route.params.id as string
  client.value = await clientStore.fetchClientById(id)
  if (!projectStore.projects.length) {
    await projectStore.fetchProjects()
  }
})
</script>
