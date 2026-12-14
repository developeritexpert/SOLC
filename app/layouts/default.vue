<script setup lang="ts">
const route = useRoute()
const showExploreProjects = computed(() => !route.meta.hideExploreProjects)
const showSendDrawings = computed(() => !route.meta.hideSendDrawings)
</script>

<template>
  <div>
    <SharedHeader />
    <slot />
    <SharedExploreProjects v-if="showExploreProjects" />
    <SharedSendDrawings v-if="showSendDrawings" />
    <SharedResultsBanner />
    <SharedFooter />
  </div>
</template>
