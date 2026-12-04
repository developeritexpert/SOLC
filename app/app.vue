<script setup lang="ts">
import SmoothScroll from '~/components/SmoothScroll.vue'
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />

    <SmoothScroll />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>