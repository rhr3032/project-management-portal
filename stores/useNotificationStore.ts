import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface Notification {
  _id: string
  title: string
  body?: string
  type: string
  read: boolean
  createdAt: string
}

export const useNotificationStore = defineStore('notifications', () => {
  const notifications = ref<Notification[]>([])
  const loading = ref(false)

  const unreadCount = computed(() =>
    notifications.value.filter(item => !item.read).length
  )

  const fetchNotifications = async () => {
    loading.value = true
    try {
      notifications.value = [...notifications.value]
      return notifications.value
    } finally {
      loading.value = false
    }
  }

  return { notifications, loading, unreadCount, fetchNotifications }
})
