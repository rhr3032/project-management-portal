<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Files & Resources</p>
        <h1 class="text-3xl font-semibold">Knowledge Vault</h1>
      </div>
      <button class="rounded-2xl bg-blue-500 px-4 py-2 text-xs font-semibold text-white">
        Upload
      </button>
    </div>

    <div class="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold">Recent Files</h3>
          <span class="text-xs text-slate-500">{{ files.length }} items</span>
        </div>
        <div class="mt-4 grid gap-3 text-sm text-slate-300">
          <div v-for="file in files" :key="file.id" class="flex items-center justify-between rounded-2xl bg-slate-950/60 px-4 py-3">
            <div>
              <p class="text-slate-200">{{ file.name }}</p>
              <p class="text-xs text-slate-500">{{ file.type }} · {{ file.size }}</p>
            </div>
            <button class="text-xs text-blue-300">Open</button>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold">Resource Links</h3>
          <span class="text-xs text-slate-500">{{ resources.length }} links</span>
        </div>
        <div class="mt-4 space-y-3 text-sm text-slate-300">
          <div v-for="resource in resources" :key="resource.id" class="rounded-2xl bg-slate-950/60 px-4 py-3">
            <p class="text-slate-200">{{ resource.title }}</p>
            <p class="text-xs text-slate-500">{{ resource.category }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-semibold">Shared Libraries</h3>
        <span class="text-xs text-slate-500">Updated weekly</span>
      </div>
      <div class="mt-4 grid gap-3 md:grid-cols-2">
        <div v-for="library in libraries" :key="library.id" class="rounded-2xl bg-slate-950/60 px-4 py-3">
          <p class="text-slate-200">{{ library.name }}</p>
          <p class="text-xs text-slate-500">{{ library.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const files = [
  { id: 'file-1', name: 'Aurora Onboarding Flow', type: 'Figma', size: '14 MB' },
  { id: 'file-2', name: 'Nova Dashboard Prototype', type: 'PDF', size: '4.8 MB' },
  { id: 'file-3', name: 'Lumen MVP Roadmap', type: 'Spreadsheet', size: '2.1 MB' }
]

const resources = [
  { id: 'res-1', title: 'Design System Guidelines', category: 'Design' },
  { id: 'res-2', title: 'Client Feedback Summary', category: 'Research' },
  { id: 'res-3', title: 'Release Playbook', category: 'Operations' }
]

const libraries = [
  { id: 'lib-1', name: 'Brand Assets', description: 'Logos, icons, and marketing visuals.' },
  { id: 'lib-2', name: 'UX Research Vault', description: 'Interview notes and usability sessions.' }
]
</script>
