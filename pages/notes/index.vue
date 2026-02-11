<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Notes</p>
        <h1 class="text-3xl font-semibold">Team Notes</h1>
      </div>
      <button class="rounded-2xl bg-blue-500 px-4 py-2 text-xs font-semibold text-white" @click="addNewNote">
        New Note
      </button>
    </div>

    <div class="grid gap-6 lg:grid-cols-[1fr,1.2fr]">
      <div class="space-y-3">
        <div v-for="note in notes" :key="note.id" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
          <p class="text-sm font-semibold text-slate-200">{{ note.title }}</p>
          <p class="mt-2 text-xs text-slate-500">{{ note.summary }}</p>
          <p class="mt-3 text-xs text-slate-400">{{ note.updated }}</p>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 class="text-sm font-semibold">Draft Workspace</h3>
        <textarea
          v-model="draft"
          class="mt-4 h-64 w-full rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-200"
          placeholder="Capture meeting summaries, decisions, and follow-ups..."
        ></textarea>
        <div class="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>Drafts are not persisted.</span>
          <button class="rounded-2xl bg-blue-500 px-3 py-2 text-xs font-semibold text-white">
            Save Note
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const draft = ref('')

const notes = ref([
  {
    id: 'note-1',
    title: 'Aurora kickoff recap',
    summary: 'Aligned on onboarding milestones and success metrics.',
    updated: 'Updated 2 hours ago'
  },
  {
    id: 'note-2',
    title: 'Nova sprint planning',
    summary: 'Confirmed backlog priorities for the next release cycle.',
    updated: 'Updated yesterday'
  },
  {
    id: 'note-3',
    title: 'Lumen MVP risks',
    summary: 'Outlined dependencies and rollout sequencing.',
    updated: 'Updated last week'
  }
])

const addNewNote = () => {
  const newNote = {
    id: `note-${Date.now()}`,
    title: 'New Note Draft',
    summary: 'Click to edit this note...',
    updated: 'Just now'
  }
  notes.value = [newNote, ...notes.value]
}
</script>
