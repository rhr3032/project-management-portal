import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Project {
  _id: string
  name: string
  description?: string
  clientId?: string
  status: 'Pending' | 'Active' | 'On Hold' | 'Completed'
  priority: 'Low' | 'Medium' | 'High' | 'Urgent'
  startDate?: string
  deadline?: string
  budget?: number
  progress: number
  tags: string[]
}

export const useProjectStore = defineStore('projects', () => {
  const projects = ref<Project[]>([])
  const recentCache = projects
  const activeProject = ref<Project | null>(null)
  const loading = ref(false)

  const seedProjects: Project[] = [
    {
      _id: 'proj-aurora',
      name: 'Aurora Health Portal',
      description: 'Patient onboarding and care plan dashboard refresh.',
      clientId: 'client-aurora',
      status: 'Active',
      priority: 'High',
      startDate: '2026-01-10',
      deadline: '2026-03-15',
      budget: 84000,
      progress: 62,
      tags: ['Healthcare', 'UX']
    },
    {
      _id: 'proj-nova',
      name: 'Nova Analytics Revamp',
      description: 'Design system refresh and new reporting widgets.',
      clientId: 'client-nova',
      status: 'On Hold',
      priority: 'Medium',
      startDate: '2025-12-05',
      deadline: '2026-04-02',
      budget: 56000,
      progress: 38,
      tags: ['Analytics', 'Design']
    },
    {
      _id: 'proj-lumen',
      name: 'Lumen Mobile Launch',
      description: 'MVP build for the client mobile experience.',
      clientId: 'client-lumen',
      status: 'Pending',
      priority: 'Urgent',
      startDate: '2026-02-01',
      deadline: '2026-05-20',
      budget: 120000,
      progress: 12,
      tags: ['Mobile', 'MVP']
    }
  ]

  const createId = () =>
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `local-${Date.now()}-${Math.random().toString(16).slice(2)}`

  const fetchProjects = async () => {
    loading.value = true
    try {
      if (!projects.value.length) {
        projects.value = [...seedProjects]
      }
      projects.value = [...projects.value]
      return projects.value
    } catch {
      projects.value = [...projects.value]
    } finally {
      loading.value = false
    }
  }

  const fetchProjectById = async (id: string) => {
    loading.value = true
    try {
      const project = projects.value.find(item => item._id === id) || null
      activeProject.value = project
      return project
    } finally {
      loading.value = false
    }
  }

  const createProject = async (payload: Partial<Project>) => {
    const project: Project = {
      _id: payload._id || createId(),
      name: payload.name || 'Untitled Project',
      description: payload.description,
      clientId: payload.clientId,
      status: payload.status || 'Pending',
      priority: payload.priority || 'Medium',
      startDate: payload.startDate,
      deadline: payload.deadline,
      budget: payload.budget,
      progress: payload.progress ?? 0,
      tags: payload.tags || []
    }
    projects.value = [project, ...projects.value]
    return project
  }

  const updateProject = async (id: string, payload: Partial<Project>) => {
    const next = projects.value.map(project =>
      project._id === id ? { ...project, ...payload, _id: id } : project
    )
    const updated = next.find(project => project._id === id) || null
    projects.value = next
    if (activeProject.value?._id === id) {
      activeProject.value = updated
    }
    return updated
  }

  const deleteProject = async (id: string) => {
    projects.value = projects.value.filter(project => project._id !== id)
  }

  return {
    projects,
    recentCache,
    activeProject,
    loading,
    fetchProjects,
    fetchProjectById,
    createProject,
    updateProject,
    deleteProject
  }
})
