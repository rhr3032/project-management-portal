import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Client {
  _id: string
  name: string
  email: string
  phone?: string
  company?: string
  paymentStatus: string
}

export const useClientStore = defineStore('clients', () => {
  const clients = ref<Client[]>([])
  const loading = ref(false)

  const seedClients: Client[] = [
    {
      _id: 'client-aurora',
      name: 'Aurora Health',
      email: 'hello@aurorahealth.io',
      phone: '+1 (415) 555-1031',
      company: 'Aurora Health',
      paymentStatus: 'On Track'
    },
    {
      _id: 'client-nova',
      name: 'Nova Analytics',
      email: 'ops@novaanalytics.com',
      phone: '+1 (212) 555-2874',
      company: 'Nova Analytics',
      paymentStatus: 'Delayed'
    },
    {
      _id: 'client-lumen',
      name: 'Lumen Retail',
      email: 'team@lumenretail.co',
      phone: '+1 (646) 555-9822',
      company: 'Lumen Retail',
      paymentStatus: 'Paid'
    }
  ]

  const createId = () =>
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `local-${Date.now()}-${Math.random().toString(16).slice(2)}`

  const fetchClients = async () => {
    loading.value = true
    try {
      if (!clients.value.length) {
        clients.value = [...seedClients]
      }
      clients.value = [...clients.value]
      return clients.value
    } finally {
      loading.value = false
    }
  }

  const fetchClientById = async (id: string) => {
    loading.value = true
    try {
      return clients.value.find(client => client._id === id) || null
    } finally {
      loading.value = false
    }
  }

  const createClient = async (payload: Partial<Client>) => {
    const client: Client = {
      _id: payload._id || createId(),
      name: payload.name || 'New Client',
      email: payload.email || 'client@example.com',
      phone: payload.phone,
      company: payload.company,
      paymentStatus: payload.paymentStatus || 'Pending'
    }
    clients.value = [client, ...clients.value]
    return client
  }

  return { clients, loading, fetchClients, fetchClientById, createClient }
})
