<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Clients</p>
        <h1 class="text-3xl font-semibold">Client Directory</h1>
      </div>
      <button class="rounded-2xl bg-blue-500 px-4 py-2 text-xs font-semibold text-white" @click="addQuickClient">
        New Client
      </button>
    </div>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3 motion-stagger">
      <div v-for="client in clientStore.clients" :key="client._id" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-lg font-semibold text-white">{{ client.name }}</p>
            <p class="mt-1 text-xs text-slate-500">{{ client.company || 'Independent' }}</p>
          </div>
          <span class="rounded-full bg-blue-500/20 px-2 py-1 text-xs text-blue-200">
            {{ client.paymentStatus }}
          </span>
        </div>
        <p class="mt-3 text-sm text-slate-400">{{ client.email }}</p>
        <div class="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>{{ client.phone || 'No phone' }}</span>
          <NuxtLink class="text-blue-300" :to="`/clients/${client._id}`">View</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useClientStore } from '~~/stores/useClientStore'


const clientStore = useClientStore()

onMounted(() => {
  clientStore.fetchClients()
})

const addQuickClient = async () => {
  await clientStore.createClient({
    name: 'New Client',
    email: 'client@example.com',
    paymentStatus: 'Pending'
  })
}
</script>
