import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Task {
  _id: string
  projectId: string
  title: string
  description?: string
  status: 'Todo' | 'In Progress' | 'Review' | 'Done'
  priority: 'Low' | 'Medium' | 'High' | 'Urgent'
  assignedTo?: string
  deadline?: string
}

export const useTaskStore = defineStore('tasks', () => {
  const allTasks = ref<Task[]>([])
  const tasks = ref<Task[]>([])
  const loading = ref(false)
  const currentProjectId = ref<string | null>(null)

  const seedTasks: Task[] = [
    {
      _id: 'task-aurora-1',
      projectId: 'proj-aurora',
      title: 'Finalize onboarding flow',
      description: 'Lock down steps and copy for patient intake.',
      status: 'In Progress',
      priority: 'High',
      assignedTo: 'Jordan Lee',
      deadline: '2026-02-20'
    },
    {
      _id: 'task-aurora-2',
      projectId: 'proj-aurora',
      title: 'QA new dashboard widgets',
      description: 'Validate metrics tiles and alerts.',
      status: 'Review',
      priority: 'Medium',
      assignedTo: 'Avery Kim',
      deadline: '2026-02-25'
    },
    {
      _id: 'task-nova-1',
      projectId: 'proj-nova',
      title: 'Design backlog grooming',
      description: 'Reprioritize widgets for Q1.',
      status: 'Todo',
      priority: 'Low',
      assignedTo: 'Riley Park',
      deadline: '2026-03-05'
    },
    {
      _id: 'task-lumen-1',
      projectId: 'proj-lumen',
      title: 'Define MVP feature list',
      description: 'Align stakeholders on launch scope.',
      status: 'Todo',
      priority: 'Urgent',
      assignedTo: 'Jordan Lee',
      deadline: '2026-02-18'
    }
  ]

  const createId = () =>
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `local-${Date.now()}-${Math.random().toString(16).slice(2)}`

  const syncTasks = (projectId?: string) => {
    currentProjectId.value = projectId || null
    tasks.value = projectId
      ? allTasks.value.filter(task => task.projectId === projectId)
      : [...allTasks.value]
  }

  const fetchTasks = async (projectId?: string) => {
    loading.value = true
    try {
      if (!allTasks.value.length) {
        allTasks.value = [...seedTasks]
      }
      syncTasks(projectId)
      return tasks.value
    } finally {
      loading.value = false
    }
  }

  const createTask = async (payload: Partial<Task>) => {
    const task: Task = {
      _id: payload._id || createId(),
      projectId: payload.projectId || currentProjectId.value || '',
      title: payload.title || 'New Task',
      description: payload.description,
      status: payload.status || 'Todo',
      priority: payload.priority || 'Medium',
      assignedTo: payload.assignedTo,
      deadline: payload.deadline
    }

    allTasks.value = [task, ...allTasks.value]
    if (!currentProjectId.value || task.projectId === currentProjectId.value) {
      tasks.value = [task, ...tasks.value]
    }
    return task
  }

  const updateTask = async (id: string, payload: Partial<Task>) => {
    allTasks.value = allTasks.value.map(task =>
      task._id === id ? { ...task, ...payload, _id: id } : task
    )
    tasks.value = tasks.value.map(task =>
      task._id === id ? { ...task, ...payload, _id: id } : task
    )
    return allTasks.value.find(task => task._id === id) || null
  }

  return { tasks, loading, fetchTasks, createTask, updateTask }
})
