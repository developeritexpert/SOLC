<script setup lang="ts">
const route = useRoute()
const showExploreProjects = computed(() => !route.meta.hideExploreProjects)
</script>

<template>
  <div>
    <SharedHeader />
    <slot />
    <SharedExploreProjects v-if="showExploreProjects" />
    <SharedSendDrawings />
    <SharedResultsBanner />
    <SharedFooter />
  </div>
</template>
