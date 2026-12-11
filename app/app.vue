<script setup lang="ts">
import SmoothScroll from '~/components/SmoothScroll.vue'
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />

    <ClientOnly>
      <SmoothScroll />
    </ClientOnly>

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>