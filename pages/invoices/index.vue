<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Invoices</p>
        <h1 class="text-3xl font-semibold">Billing Center</h1>
      </div>
      <button class="rounded-2xl bg-blue-500 px-4 py-2 text-xs font-semibold text-white" @click="toggleComposer">
        {{ showComposer ? 'Close' : 'New Invoice' }}
      </button>
    </div>

    <div v-if="showComposer" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <div class="grid gap-4 md:grid-cols-2">
        <div>
          <label class="text-xs text-slate-400">Client</label>
          <input v-model="draft.clientName" class="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs" placeholder="Client name" />
        </div>
        <div>
          <label class="text-xs text-slate-400">Status</label>
          <select v-model="draft.status" class="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs">
            <option value="Draft">Draft</option>
            <option value="Sent">Sent</option>
            <option value="Paid">Paid</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>
        <div>
          <label class="text-xs text-slate-400">Issue Date</label>
          <input v-model="draft.issueDate" type="date" class="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs" />
        </div>
        <div>
          <label class="text-xs text-slate-400">Due Date</label>
          <input v-model="draft.dueDate" type="date" class="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs" />
        </div>
        <div class="md:col-span-2">
          <label class="text-xs text-slate-400">Line Item</label>
          <div class="mt-2 grid gap-3 md:grid-cols-[2fr,1fr,1fr]">
            <input v-model="draft.item.description" class="rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs" placeholder="Description" />
            <input v-model.number="draft.item.quantity" type="number" min="1" class="rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs" placeholder="Qty" />
            <input v-model.number="draft.item.rate" type="number" min="0" class="rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs" placeholder="Rate" />
          </div>
        </div>
      </div>
      <div class="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>Total: {{ formattedTotal }}</span>
        <button class="rounded-2xl bg-blue-500 px-3 py-2 text-xs font-semibold text-white" @click="createInvoice">
          Create Invoice
        </button>
      </div>
    </div>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3 motion-stagger">
      <NuxtLink
        v-for="invoice in invoiceStore.invoices"
        :key="invoice._id"
        :to="`/invoices/${invoice._id}`"
        class="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 transition hover:border-blue-500/40"
      >
        <div class="flex items-start justify-between">
          <div>
            <p class="text-sm uppercase tracking-wide text-slate-500">{{ invoice.number }}</p>
            <p class="mt-2 text-lg font-semibold text-white">{{ invoice.clientName }}</p>
          </div>
          <span class="rounded-full px-2 py-1 text-xs" :class="statusTone(invoice.status)">
            {{ invoice.status }}
          </span>
        </div>
        <div class="mt-4 text-xs text-slate-500">
          <p>Issue: {{ invoice.issueDate }}</p>
          <p>Due: {{ invoice.dueDate }}</p>
        </div>
        <div class="mt-4 text-sm font-semibold text-slate-200">
          {{ formatCurrency(invoice.total, invoice.currency) }}
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useInvoiceStore } from '~~/stores/useInvoiceStore'

const invoiceStore = useInvoiceStore()
const showComposer = ref(false)

const draft = reactive({
  clientName: '',
  status: 'Draft',
  issueDate: new Date().toISOString().slice(0, 10),
  dueDate: new Date().toISOString().slice(0, 10),
  item: {
    description: 'Service package',
    quantity: 1,
    rate: 0
  }
})

onMounted(() => {
  invoiceStore.fetchInvoices()
})

const toggleComposer = () => {
  showComposer.value = !showComposer.value
}

const formattedTotal = computed(() =>
  formatCurrency(draft.item.quantity * draft.item.rate, 'USD')
)

const createInvoice = async () => {
  await invoiceStore.createInvoice({
    clientName: draft.clientName || 'New Client',
    status: draft.status as any,
    issueDate: draft.issueDate,
    dueDate: draft.dueDate,
    lineItems: [
      {
        description: draft.item.description,
        quantity: draft.item.quantity,
        rate: draft.item.rate
      }
    ],
    currency: 'USD'
  })

  draft.clientName = ''
  draft.status = 'Draft'
  draft.item.description = 'Service package'
  draft.item.quantity = 1
  draft.item.rate = 0
  showComposer.value = false
}

const formatCurrency = (value: number, currency: string) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  }).format(value)

const statusTone = (status: string) => {
  switch (status) {
    case 'Paid':
      return 'bg-emerald-500/20 text-emerald-200'
    case 'Overdue':
      return 'bg-rose-500/20 text-rose-200'
    case 'Sent':
      return 'bg-blue-500/20 text-blue-200'
    default:
      return 'bg-slate-500/20 text-slate-200'
  }
}
</script>
