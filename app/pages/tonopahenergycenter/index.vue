<script setup lang="ts">
definePageMeta({
  hideExploreProjects: true,
  hideSendDrawings: true,
})

useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: '/TEC/TEC2_desktop.webp',
      imagesrcset: '/TEC/TEC2_mobile.webp 768w, /TEC/TEC2_desktop.webp 1600w',
      imagesizes: '100vw',
      fetchpriority: 'high',
    },
  ],
})

useSeoMeta({
  title: 'Tonopah Energy Center (TEC) | Sons of Liberty Construction',
  description:
    'SOLC acquired the 110 MW, 1,100 MWh Tonopah Energy Center molten-salt solar power plant in Nevada, restoring American industrial craftsmanship to 24/7 clean power.',
})
</script>

<template>
  <main>
    <TecHero />
    <TecWhoWeAre />
    <TecPressFeature />
    <TecTechnology />
    <TecOperationsBanner />
    <TecMetrics />
    <TecFuture />
    <TecPowerCta />
  </main>
</template>
