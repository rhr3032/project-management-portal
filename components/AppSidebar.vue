<template>
  <aside class="hidden w-64 flex-col border-r border-slate-900 bg-slate-950/70 p-6 lg:flex">
    <div class="flex items-center gap-3">
      <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-200">
        PM
      </div>
      <div>
        <p class="text-sm uppercase tracking-[0.2em] text-slate-400">Portal</p>
        <p class="text-lg font-semibold">Project Hub</p>
      </div>
    </div>

    <nav class="mt-10 space-y-2 text-sm">
      <NuxtLink class="sidebar-link" to="/">Dashboard</NuxtLink>
      <NuxtLink class="sidebar-link" to="/projects">Projects</NuxtLink>
      <NuxtLink class="sidebar-link" to="/clients">Clients</NuxtLink>
      <NuxtLink class="sidebar-link" to="/tasks">Tasks</NuxtLink>
      <NuxtLink class="sidebar-link" to="/files">Files & Resources</NuxtLink>
      <NuxtLink class="sidebar-link" to="/notes">Notes</NuxtLink>
      <NuxtLink class="sidebar-link" to="/reports">Reports</NuxtLink>
      <NuxtLink class="sidebar-link" to="/invoices">Invoices</NuxtLink>
    </nav>

    <div class="mt-auto rounded-2xl border border-slate-800 bg-slate-900/40 p-4 text-xs text-slate-300">
      <p class="font-semibold">Pro Insights</p>
      <p class="mt-2 text-slate-400">
        Track performance, automate follow-ups, and keep every project on time.
      </p>
    </div>
  </aside>
</template>

<style scoped>
.sidebar-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.9rem;
  border-radius: 1rem;
  color: #cbd5f5;
  transition: all 150ms ease;
}

.sidebar-link:hover {
  background: rgba(59, 130, 246, 0.12);
  color: #fff;
}

.router-link-active.sidebar-link {
  background: rgba(59, 130, 246, 0.24);
  color: #fff;
}
</style>
