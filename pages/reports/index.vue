<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Reports</p>
        <h1 class="text-3xl font-semibold">Performance Snapshot</h1>
      </div>
      <button class="rounded-2xl bg-blue-500 px-4 py-2 text-xs font-semibold text-white">
        Export PDF
      </button>
    </div>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <div v-for="stat in stats" :key="stat.label" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
        <p class="text-xs uppercase tracking-wide text-slate-500">{{ stat.label }}</p>
        <p class="mt-3 text-2xl font-semibold text-white">{{ stat.value }}</p>
        <p class="mt-1 text-xs text-slate-500">{{ stat.caption }}</p>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 class="text-sm font-semibold">Project Health</h3>
        <div class="mt-4 space-y-3">
          <div v-for="row in healthRows" :key="row.name" class="flex items-center justify-between rounded-2xl bg-slate-950/60 px-4 py-3 text-sm">
            <div>
              <p class="text-slate-200">{{ row.name }}</p>
              <p class="text-xs text-slate-500">{{ row.summary }}</p>
            </div>
            <span class="text-xs" :class="row.tone">{{ row.status }}</span>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 class="text-sm font-semibold">Team Utilization</h3>
        <div class="mt-4 space-y-4">
          <div v-for="member in utilization" :key="member.name" class="rounded-2xl bg-slate-950/60 px-4 py-3">
            <div class="flex items-center justify-between text-sm">
              <span class="text-slate-200">{{ member.name }}</span>
              <span class="text-slate-400">{{ member.percent }}%</span>
            </div>
            <div class="mt-2 h-2 w-full rounded-full bg-slate-800">
              <div class="h-2 rounded-full bg-blue-500" :style="{ width: member.percent + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  { label: 'Delivery Rate', value: '92%', caption: 'On-time milestones' },
  { label: 'Budget Health', value: '74%', caption: 'Remaining budget' },
  { label: 'Client NPS', value: '48', caption: 'Rolling 90 days' },
  { label: 'Risk Flags', value: '3', caption: 'Active watchlist' }
]

const healthRows = [
  {
    name: 'Aurora Health Portal',
    summary: 'On track with UX refinements',
    status: 'Healthy',
    tone: 'text-emerald-300'
  },
  {
    name: 'Nova Analytics Revamp',
    summary: 'Awaiting stakeholder feedback',
    status: 'At Risk',
    tone: 'text-amber-300'
  },
  {
    name: 'Lumen Mobile Launch',
    summary: 'Scope locked, dev ramping',
    status: 'Attention',
    tone: 'text-rose-300'
  }
]

const utilization = [
  { name: 'Jordan Lee', percent: 84 },
  { name: 'Avery Kim', percent: 72 },
  { name: 'Riley Park', percent: 65 }
]
</script>
