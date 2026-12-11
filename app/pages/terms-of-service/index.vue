<script setup lang="ts">
definePageMeta({
  hideExploreProjects: true,
})

useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: '/tos_page/bg-img.webp',
      fetchpriority: 'high',
    },
  ],
})

useSeoMeta({
  title: 'Terms of Service | Sons of Liberty Construction',
  description:
    'Terms of Service governing access to and use of solc.co, operated by Sons of Liberty Construction Inc.',
})
</script>

<template>
  <main>
    <TermsHero />
    <TermsContent />
  </main>
</template>
