<script setup lang="ts">
const route = useRoute()
const showExploreProjects = computed(() => !route.meta.hideExploreProjects)
const showDrawingsCta = computed(() => !route.meta.hideDrawingsCta)
</script>

<template>
  <div>
    <SharedHeader />
    <slot />
    <SharedExploreProjects v-if="showExploreProjects" />
    <SharedSendDrawings v-if="showDrawingsCta" />
    <SharedResultsBanner />
    <SharedFooter />
  </div>
</template>
