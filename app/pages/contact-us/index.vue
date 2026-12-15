<script setup lang="ts">
definePageMeta({
  hideExploreProjects: true,
})

useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: '/contact_page/contact-hero-bg.webp',
      imagesrcset: '/contact_page/contact-hero-bg-mobile.webp 768w, /contact_page/contact-hero-bg.webp 1200w',
      imagesizes: '100vw',
      fetchpriority: 'high',
    },
  ],
})

useSeoMeta({
  title: 'Contact Us | Sons of Liberty Construction',
  description:
    'Get in touch with Sons of Liberty Construction Inc. in Houston, TX. Call +1 901-979-1563 or email info@solc.co to discuss your industrial project.',
})
</script>

<template>
  <main>
    <ContactHero />
    <ContactInfoRows />
    <ContactMessageForm />
  </main>
</template>
