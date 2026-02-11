<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Invoice</p>
        <h1 class="text-3xl font-semibold">
          {{ invoice?.number || 'Invoice Detail' }}
        </h1>
      </div>
      <div class="flex items-center gap-3">
        <button class="rounded-2xl border border-slate-800 bg-slate-900/40 px-4 py-2 text-xs" @click="markSent">
          Mark Sent
        </button>
        <button class="rounded-2xl bg-blue-500 px-4 py-2 text-xs font-semibold text-white" @click="markPaid">
          Mark Paid
        </button>
      </div>
    </div>

    <div v-if="!invoice" class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 text-sm text-slate-400">
      Invoice not found.
    </div>

    <div v-else class="grid gap-6 lg:grid-cols-[1.4fr,1fr]">
      <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs uppercase tracking-wide text-slate-500">Client</p>
            <p class="mt-2 text-lg font-semibold text-white">{{ invoice.clientName }}</p>
          </div>
          <span class="rounded-full px-2 py-1 text-xs" :class="statusTone(invoice.status)">
            {{ invoice.status }}
          </span>
        </div>

        <div class="mt-6 grid gap-4 md:grid-cols-3">
          <div class="rounded-2xl bg-slate-950/60 p-4 text-xs">
            <p class="text-slate-500">Issue Date</p>
            <p class="mt-2 text-slate-200">{{ invoice.issueDate }}</p>
          </div>
          <div class="rounded-2xl bg-slate-950/60 p-4 text-xs">
            <p class="text-slate-500">Due Date</p>
            <p class="mt-2 text-slate-200">{{ invoice.dueDate }}</p>
          </div>
          <div class="rounded-2xl bg-slate-950/60 p-4 text-xs">
            <p class="text-slate-500">Total</p>
            <p class="mt-2 text-slate-200">{{ formatCurrency(invoice.total, invoice.currency) }}</p>
          </div>
        </div>

        <div class="mt-6">
          <h3 class="text-sm font-semibold">Line Items</h3>
          <div class="mt-4 space-y-3">
            <div v-for="item in invoice.lineItems" :key="item.description" class="flex items-center justify-between rounded-2xl bg-slate-950/60 px-4 py-3 text-sm">
              <div>
                <p class="text-slate-200">{{ item.description }}</p>
                <p class="text-xs text-slate-500">Qty {{ item.quantity }} · Rate {{ item.rate }}</p>
              </div>
              <span class="text-slate-200">{{ formatCurrency(item.quantity * item.rate, invoice.currency) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 class="text-sm font-semibold">Invoice Notes</h3>
          <p class="mt-3 text-sm text-slate-400">
            {{ invoice.notes || 'No notes added yet.' }}
          </p>
        </div>
        <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 class="text-sm font-semibold">Activity</h3>
          <div class="mt-3 space-y-2 text-xs text-slate-500">
            <p>Invoice created on {{ invoice.issueDate }}</p>
            <p>Status currently set to {{ invoice.status }}</p>
            <p>Reminder scheduled two days before {{ invoice.dueDate }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useInvoiceStore } from '~~/stores/useInvoiceStore'

const route = useRoute()
const invoiceStore = useInvoiceStore()
const invoice = ref(null)

onMounted(async () => {
  await invoiceStore.fetchInvoices()
  invoice.value = await invoiceStore.fetchInvoiceById(route.params.id as string)
})

const markPaid = async () => {
  if (!invoice.value) return
  invoice.value = await invoiceStore.updateInvoice(invoice.value._id, { status: 'Paid' })
}

const markSent = async () => {
  if (!invoice.value) return
  invoice.value = await invoiceStore.updateInvoice(invoice.value._id, { status: 'Sent' })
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
