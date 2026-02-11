import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface InvoiceLineItem {
  description: string
  quantity: number
  rate: number
}

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue'

export interface Invoice {
  _id: string
  number: string
  clientId?: string
  clientName: string
  status: InvoiceStatus
  issueDate: string
  dueDate: string
  currency: string
  lineItems: InvoiceLineItem[]
  total: number
  notes?: string
}

export const useInvoiceStore = defineStore('invoices', () => {
  const invoices = ref<Invoice[]>([])
  const loading = ref(false)

  const seedInvoices: Invoice[] = [
    {
      _id: 'inv-1001',
      number: 'INV-1001',
      clientId: 'client-aurora',
      clientName: 'Aurora Health',
      status: 'Sent',
      issueDate: '2026-01-20',
      dueDate: '2026-02-20',
      currency: 'USD',
      lineItems: [
        { description: 'Onboarding UX refresh', quantity: 1, rate: 18000 },
        { description: 'Dashboard QA support', quantity: 12, rate: 180 }
      ],
      total: 20160,
      notes: 'Net 30, ACH preferred.'
    },
    {
      _id: 'inv-1002',
      number: 'INV-1002',
      clientId: 'client-nova',
      clientName: 'Nova Analytics',
      status: 'Overdue',
      issueDate: '2025-12-12',
      dueDate: '2026-01-12',
      currency: 'USD',
      lineItems: [
        { description: 'Design system audit', quantity: 1, rate: 9600 },
        { description: 'Widget redesigns', quantity: 6, rate: 1200 }
      ],
      total: 16800,
      notes: 'Please confirm new billing contact.'
    },
    {
      _id: 'inv-1003',
      number: 'INV-1003',
      clientId: 'client-lumen',
      clientName: 'Lumen Retail',
      status: 'Paid',
      issueDate: '2026-01-05',
      dueDate: '2026-02-05',
      currency: 'USD',
      lineItems: [
        { description: 'MVP scope workshop', quantity: 1, rate: 4200 }
      ],
      total: 4200,
      notes: 'Paid via card on 2026-01-28.'
    }
  ]

  const createId = () =>
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `local-${Date.now()}-${Math.random().toString(16).slice(2)}`

  const nextNumber = () => {
    const next = invoices.value.length + 1001
    return `INV-${next}`
  }

  const recalcTotal = (items: InvoiceLineItem[]) =>
    items.reduce((sum, item) => sum + item.quantity * item.rate, 0)

  const fetchInvoices = async () => {
    loading.value = true
    try {
      if (!invoices.value.length) {
        invoices.value = [...seedInvoices]
      }
      return invoices.value
    } finally {
      loading.value = false
    }
  }

  const fetchInvoiceById = async (id: string) => {
    loading.value = true
    try {
      return invoices.value.find(invoice => invoice._id === id) || null
    } finally {
      loading.value = false
    }
  }

  const createInvoice = async (payload: Partial<Invoice>) => {
    const lineItems = payload.lineItems?.length
      ? payload.lineItems
      : [{ description: 'Service package', quantity: 1, rate: 0 }]
    const invoice: Invoice = {
      _id: payload._id || createId(),
      number: payload.number || nextNumber(),
      clientId: payload.clientId,
      clientName: payload.clientName || 'New Client',
      status: payload.status || 'Draft',
      issueDate: payload.issueDate || new Date().toISOString().slice(0, 10),
      dueDate: payload.dueDate || new Date().toISOString().slice(0, 10),
      currency: payload.currency || 'USD',
      lineItems,
      total: payload.total ?? recalcTotal(lineItems),
      notes: payload.notes
    }
    invoices.value = [invoice, ...invoices.value]
    return invoice
  }

  const updateInvoice = async (id: string, payload: Partial<Invoice>) => {
    invoices.value = invoices.value.map(invoice => {
      if (invoice._id !== id) return invoice
      const nextItems = payload.lineItems || invoice.lineItems
      return {
        ...invoice,
        ...payload,
        _id: id,
        total: payload.total ?? recalcTotal(nextItems)
      }
    })
    return invoices.value.find(invoice => invoice._id === id) || null
  }

  return {
    invoices,
    loading,
    fetchInvoices,
    fetchInvoiceById,
    createInvoice,
    updateInvoice
  }
})
