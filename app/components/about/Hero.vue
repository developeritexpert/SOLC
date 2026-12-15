<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const heroSection = ref<HTMLElement | null>(null)
const heroBg = ref<HTMLDivElement | null>(null)

let ctx: gsap.Context | undefined
let isUnmounted = false

onMounted(async () => {
  gsap.registerPlugin(ScrollTrigger)

  await nextTick()

  if (isUnmounted || !heroSection.value || !heroBg.value) return

  ctx = gsap.context(() => {
    gsap.fromTo(
      heroBg.value,
      {
        scale: 1,
      },
      {
        scale: 1.4,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: heroSection.value,
          start: 'top top',
          end: 'bottom 20%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    )
  }, heroSection.value)

  ScrollTrigger.refresh()
  document.fonts?.ready.then(() => {
    if (!isUnmounted) ScrollTrigger.refresh()
  })
})

onBeforeUnmount(() => {
  isUnmounted = true
  ctx?.revert()
})
</script>

<template>
  <section ref="heroSection" class="about-hero" aria-labelledby="about-hero-heading">
    <div ref="heroBg" class="hero-bg" aria-hidden="true">
      <img src="/aboutus_page/about-hero-bg.webp" alt="Sons of Liberty Construction logo on office building" class="hero-bg-img" width="2172" height="724" fetchpriority="high" decoding="sync">
      <div class="hero-overlay" />
    </div>

    <div class="container hero-container">
      <div class="hero-copy">
        <span class="hero-eyebrow">ABOUT US</span>

        <h1 id="about-hero-heading" class="hero-title">
          Built on<br>
          Experience. Driven<br>
          by Reliability.
        </h1>
      </div>

      <p class="hero-subcopy" data-aos="fade-up" data-aos-duration="800">
        Founded by three brothers on a refreshing &ldquo;old school&rdquo; standard of
        ownership, craftsmanship, and on-site accountability.
      </p>
    </div>
  </section>
</template>

<style scoped>
.about-hero {
  position: relative;
  overflow: hidden;
  background-color: var(--color-navy-950);
  padding-top: 256px;
  padding-bottom: 48px;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 272px;
  z-index: 0;
  background-color: var(--color-navy-950);
  overflow: hidden;
  transform-origin: center top;
  will-change: transform;
}

.hero-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 86% center;
  display: block;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg,
      rgba(7, 29, 47, 0.48) 0%,
      rgba(7, 29, 47, 0.1) 42%,
      rgba(7, 29, 47, 0.72) 82%,
      #071d2f 100%);
}

.hero-container {
  position: relative;
  z-index: 1;
}

.hero-copy {
  max-width: 680px;
  margin-bottom: 36px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  padding: 6px 16px;
  margin-bottom: 18px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: transparent;
  color: rgba(255, 255, 255, 0.9);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.15rem, 4.5vw, 3.5rem);
  font-weight: 400;
  line-height: 1.09;
}

.hero-subcopy {
  max-width: 660px;
  margin-inline: auto;
  text-align: center;
  color: rgba(255, 255, 255, 0.92);
  font-size: clamp(0.95rem, 1.55vw, 1.15rem);
  line-height: 1.58;
}

@media (min-width: 768px) {
  .about-hero {
    padding-top: 164px;
    padding-bottom: 56px;
  }

  .hero-bg {
    inset: 0;
    height: auto;
  }

  .hero-bg-img {
    object-position: 74% center;
  }

  .hero-overlay {
    background:
      linear-gradient(90deg,
        rgba(7, 29, 47, 0.8) 0%,
        rgba(7, 29, 47, 0.45) 52%,
        rgba(7, 29, 47, 0.14) 100%),
      linear-gradient(180deg,
        rgba(7, 29, 47, 0.12) 0%,
        rgba(7, 29, 47, 0.28) 58%,
        #071d2f 100%);
  }

  .hero-copy {
    margin-bottom: 76px;
  }
}

@media (min-width: 1024px) {
  .about-hero {
    padding-top: 184px;
    padding-bottom: 64px;
  }

  .hero-bg-img {
    object-position: center 42%;
  }

  .hero-copy {
    margin-bottom: 104px;
  }
}

@media (min-width: 1600px) {
  .about-hero {
    padding-top: 210px;
    padding-bottom: 80px;
  }

  .hero-copy {
    max-width: 860px;
    margin-bottom: 120px;
  }

  .hero-eyebrow {
    padding: 8px 20px;
    font-size: 14px;
    margin-bottom: 22px;
  }

  .hero-title {
    font-size: 80px;
  }

  .hero-subcopy {
    max-width: 820px;
    font-size: 32px;
  }
}

@media (min-width: 2200px) {
  .about-hero {
    padding-top: 250px;
    padding-bottom: 96px;
  }

  .hero-copy {
    max-width: 1040px;
    margin-bottom: 144px;
  }

  .hero-eyebrow {
    padding: 10px 24px;
    font-size: 14px;
    margin-bottom: 26px;
  }

  .hero-title {
    font-size: 84px;
  }

  .hero-subcopy {
    max-width: 980px;
    font-size: 25px;
  }
}

@media(max-width:575px) {
  .hero-title {
    font-size: 40px;
  }

  .hero-subcopy {
    font-size: 16px;
  }
}
</style>
