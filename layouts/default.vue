<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <div class="flex">
      <AppSidebar />
      <div class="flex min-h-screen flex-1 flex-col">
        <AppTopbar />
        <main class="flex-1 px-6 pb-10 pt-6 motion-fade-up">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppSidebar from '~~/components/AppSidebar.vue'
import AppTopbar from '~~/components/AppTopbar.vue'
</script>
