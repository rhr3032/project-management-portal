<template>
  <header class="sticky top-0 z-20 border-b border-slate-900 bg-slate-950/80 backdrop-blur">
    <div class="flex items-center justify-between gap-4 px-6 py-4">
      <div class="flex flex-1 items-center gap-3">
        <div class="relative w-full max-w-xl">
          <input
            v-model="search"
            type="text"
            placeholder="Search projects, clients, tasks..."
            class="w-full rounded-2xl border border-slate-800 bg-slate-900/50 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500"
            @input="runSearch"
          />
          <div
            v-if="searchResults"
            class="absolute left-0 right-0 mt-2 rounded-2xl border border-slate-800 bg-slate-950 p-4 text-sm shadow-xl"
          >
            <p class="text-xs uppercase tracking-wide text-slate-500">Search results</p>
            <div class="mt-3 grid gap-3">
              <div v-if="!hasResults" class="text-slate-500">No results.</div>
              <div v-for="project in searchResults.projects" :key="project._id">
                <NuxtLink class="text-blue-300" :to="`/projects/${project._id}`">
                  {{ project.name }}
                </NuxtLink>
              </div>
              <div v-for="client in searchResults.clients" :key="client._id">
                <NuxtLink class="text-blue-300" :to="`/clients/${client._id}`">
                  {{ client.name }}
                </NuxtLink>
              </div>
              <div v-for="task in searchResults.tasks" :key="task._id" class="text-slate-300">
                {{ task.title }}
              </div>
              <div v-for="invoice in searchResults.invoices" :key="invoice._id">
                <NuxtLink class="text-blue-300" :to="`/invoices/${invoice._id}`">
                  {{ invoice.number }} · {{ invoice.clientName }}
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <button
          class="rounded-2xl border border-slate-800 bg-slate-900/40 px-3 py-2 text-xs text-slate-200"
          @click="toggleTheme"
        >
          {{ theme === 'dark' ? 'Dark' : 'Light' }} Mode
        </button>
        <div class="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs">
          <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
          <span>Workspace</span>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useClientStore } from '~~/stores/useClientStore'
import { useInvoiceStore } from '~~/stores/useInvoiceStore'
import { useProjectStore } from '~~/stores/useProjectStore'
import { useTaskStore } from '~~/stores/useTaskStore'

const projectStore = useProjectStore()
const clientStore = useClientStore()
const taskStore = useTaskStore()
const invoiceStore = useInvoiceStore()
const search = ref('')
const searchResults = ref<any | null>(null)
const theme = ref<'light' | 'dark'>('dark')
const files = ref<any[]>([])
const links = ref<any[]>([])

const hasResults = computed(() => {
  const results = searchResults.value
  if (!results) return false
  return (
    results.projects.length ||
    results.clients.length ||
    results.tasks.length ||
    results.files.length ||
    results.links.length ||
    results.invoices.length
  )
})

const runSearch = () => {
  const term = search.value.trim().toLowerCase()
  if (!term) {
    searchResults.value = null
    return
  }

  const matches = <T extends { name?: string; title?: string }>(items: T[]) =>
    items.filter(item => {
      const haystack = `${item.name || ''} ${item.title || ''}`.toLowerCase()
      return haystack.includes(term)
    })

  searchResults.value = {
    projects: matches(projectStore.projects),
    clients: matches(clientStore.clients),
    tasks: matches(taskStore.tasks),
    files: matches(files.value),
    links: matches(links.value),
    invoices: matches(invoiceStore.invoices)
  }
}

const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  if (process.client) {
    document.documentElement.classList.toggle('dark', theme.value === 'dark')
  }
}

if (process.client) {
  document.documentElement.classList.toggle('dark', theme.value === 'dark')
}

onMounted(() => {
  projectStore.fetchProjects()
  clientStore.fetchClients()
  taskStore.fetchTasks()
  invoiceStore.fetchInvoices()
})
</script>
