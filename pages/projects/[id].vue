<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Project</p>
        <h1 class="text-3xl font-semibold">{{ project?.name || 'Loading...' }}</h1>
      </div>
      <div class="flex items-center gap-3">
        <button class="rounded-2xl border border-slate-800 bg-slate-900/40 px-4 py-2 text-xs">
          Share
        </button>
        <button class="rounded-2xl bg-blue-500 px-4 py-2 text-xs font-semibold text-white">
          Edit Project
        </button>
      </div>
    </div>

    <TabNav v-model="activeTab" :tabs="tabs" />

    <div v-if="activeTab === 'Overview'" class="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 class="text-sm font-semibold">Project Overview</h3>
        <p class="mt-3 text-sm text-slate-400">
          {{ project?.description || 'No description provided.' }}
        </p>
        <div class="mt-6 grid gap-4 md:grid-cols-2">
          <div class="rounded-2xl bg-slate-950/60 p-4 text-xs">
            <p class="text-slate-500">Status</p>
            <p class="mt-2 text-slate-200">{{ project?.status }}</p>
          </div>
          <div class="rounded-2xl bg-slate-950/60 p-4 text-xs">
            <p class="text-slate-500">Priority</p>
            <p class="mt-2 text-slate-200">{{ project?.priority }}</p>
          </div>
          <div class="rounded-2xl bg-slate-950/60 p-4 text-xs">
            <p class="text-slate-500">Deadline</p>
            <p class="mt-2 text-slate-200">{{ project?.deadline || 'TBD' }}</p>
          </div>
          <div class="rounded-2xl bg-slate-950/60 p-4 text-xs">
            <p class="text-slate-500">Budget</p>
            <p class="mt-2 text-slate-200">${{ project?.budget || 0 }}</p>
          </div>
        </div>
      </div>
      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 class="text-sm font-semibold">Team Members</h3>
        <div class="mt-4 space-y-3 text-sm text-slate-300">
          <div v-for="member in teamMembers" :key="member" class="flex items-center justify-between">
            <span>{{ member }}</span>
            <span class="text-xs text-slate-500">Active</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="activeTab === 'Tasks'" class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-semibold">Tasks</h3>
        <button class="rounded-2xl bg-blue-500 px-3 py-2 text-xs font-semibold text-white">
          Add Task
        </button>
      </div>
      <KanbanBoard :tasks="taskStore.tasks" @move="moveTask" />
    </div>

    <div v-else-if="activeTab === 'Files'" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <h3 class="text-sm font-semibold">Files</h3>
      <div class="mt-4 grid gap-3 text-sm text-slate-300">
        <div v-for="file in files" :key="file._id" class="flex items-center justify-between rounded-2xl bg-slate-950/60 px-4 py-3">
          <div>
            <p class="text-slate-200">{{ file.name }}</p>
            <p class="text-xs text-slate-500">{{ file.type }} · {{ file.size }}kb</p>
          </div>
          <button class="text-xs text-blue-300">Download</button>
        </div>
      </div>
    </div>

    <div v-else-if="activeTab === 'Links'" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <h3 class="text-sm font-semibold">Links</h3>
      <div class="mt-4 space-y-3 text-sm text-slate-300">
        <div v-for="link in links" :key="link._id" class="flex items-center justify-between rounded-2xl bg-slate-950/60 px-4 py-3">
          <div>
            <p class="text-slate-200">{{ link.title }}</p>
            <p class="text-xs text-slate-500">{{ link.category }}</p>
          </div>
          <a class="text-xs text-blue-300" :href="link.url" target="_blank">Open</a>
        </div>
      </div>
    </div>

    <div v-else-if="activeTab === 'Resources'" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <h3 class="text-sm font-semibold">Resources</h3>
      <div class="mt-4 space-y-3 text-sm text-slate-300">
        <div v-for="resource in resources" :key="resource._id" class="rounded-2xl bg-slate-950/60 px-4 py-3">
          <p class="text-slate-200">{{ resource.name }}</p>
          <p class="text-xs text-slate-500">{{ resource.notes || 'No notes' }}</p>
        </div>
      </div>
    </div>

    <div v-else-if="activeTab === 'Assets'" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <h3 class="text-sm font-semibold">Assets</h3>
      <div class="mt-4 grid gap-3 text-sm text-slate-300 md:grid-cols-2">
        <div v-for="asset in assets" :key="asset._id" class="rounded-2xl bg-slate-950/60 px-4 py-3">
          <p class="text-slate-200">{{ asset.name }}</p>
          <p class="text-xs text-slate-500">{{ asset.category }}</p>
        </div>
      </div>
    </div>

    <div v-else-if="activeTab === 'Notes'" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <h3 class="text-sm font-semibold">Notes</h3>
      <textarea
        v-model="notesDraft"
        class="mt-4 h-48 w-full rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-200"
        placeholder="Write meeting notes..."
      ></textarea>
      <p class="mt-2 text-xs text-slate-500">Draft notes are not persisted.</p>
    </div>

    <div v-else-if="activeTab === 'Activity'" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <h3 class="text-sm font-semibold">Activity</h3>
      <ActivityFeed class="mt-4" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import ActivityFeed from '~~/components/ActivityFeed.vue'
import KanbanBoard from '~~/components/KanbanBoard.vue'
import TabNav from '~~/components/TabNav.vue'
import { useProjectStore } from '~~/stores/useProjectStore'
import { useTaskStore } from '~~/stores/useTaskStore'

const route = useRoute()
const projectStore = useProjectStore()
const taskStore = useTaskStore()
const projectId = route.params.id as string

const tabs = ['Overview', 'Tasks', 'Files', 'Links', 'Resources', 'Assets', 'Notes', 'Activity']
const activeTab = ref('Overview')
const project = ref<any | null>(null)
const files = ref<any[]>([])
const links = ref<any[]>([])
const resources = ref<any[]>([])
const assets = ref<any[]>([])
const teamMembers = ['Jordan Lee', 'Avery Kim', 'Riley Park']
const notesDraft = ref('')

const fetchAll = async () => {
  project.value = await projectStore.fetchProjectById(projectId)
  await taskStore.fetchTasks(projectId)
}

const moveTask = async (payload: { id: string; status: string }) => {
  await taskStore.updateTask(payload.id, { status: payload.status as any })
}

onMounted(() => {
  fetchAll()
})
</script>
