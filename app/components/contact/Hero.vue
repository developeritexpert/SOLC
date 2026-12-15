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
        scale: 1.08,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: heroSection.value,
          start: 'top top',
          end: 'bottom 25%',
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
  <section ref="heroSection" class="contact-hero" aria-labelledby="contact-hero-heading">
    <div ref="heroBg" class="hero-bg" aria-hidden="true">
      <img
        srcset="/contact_page/contact-hero-bg-mobile.webp 768w, /contact_page/contact-hero-bg.webp 1200w"
        sizes="100vw"
        src="/contact_page/contact-hero-bg.webp"
        alt=""
        class="hero-bg-img"
        width="1200"
        height="900"
        fetchpriority="high"
        decoding="sync"
      >
      <div class="hero-overlay" />
    </div>

    <div class="container hero-container">
      <div class="hero-copy">
        <span class="hero-eyebrow">CONTACT US</span>

        <h1 id="contact-hero-heading" class="hero-title">
          Let's Talk<br>
          About Your<br>
          Needs
        </h1>
      </div>

      <p class="hero-subcopy" data-aos="fade-up" data-aos-duration="800">
        Have a question or need support? Our team is here to help<br>
        with your project and service needs.
      </p>
    </div>
  </section>
</template>

<style scoped>
.contact-hero {
  position: relative;
  overflow: hidden;
  background-color: var(--color-navy-950);
  padding-top: 164px;
  padding-bottom: 56px;
}

.hero-bg {
  position: absolute;
  inset: 0;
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
  object-position: center 22%;
  display: block;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(0deg, rgba(17, 50, 81, 0.15), rgba(17, 50, 81, 0.15)),
    linear-gradient(180deg,
      rgba(7, 29, 47, 0) 34.51%,
      #071d2f 70.45%,
      #071d2f 100%);
}

.hero-container {
  position: relative;
  z-index: 1;
}

.hero-copy {
  max-width: 640px;
  margin-bottom: 72px;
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
  max-width: 620px;
  margin-inline: auto;
  text-align: center;
  color: rgba(255, 255, 255, 0.92);
  font-size: clamp(0.95rem, 1.5vw, 1.12rem);
  line-height: 1.58;
}

@media (min-width: 1024px) {
  .contact-hero {
    padding-top: 184px;
    padding-bottom: 64px;
  }

  .hero-copy {
    margin-bottom: 92px;
  }
}

@media (min-width: 1600px) {
  .contact-hero {
    padding-top: 210px;
    padding-bottom: 80px;
  }

  .hero-copy {
    max-width: 820px;
    margin-bottom: 112px;
  }

  .hero-eyebrow {
    padding: 8px 20px;
    font-size: 12px;
    margin-bottom: 22px;
  }

  .hero-title {
    font-size: 80px;
  }

  .hero-subcopy {
    max-width: 892px;
    font-size: 28px;
  }
}

@media (min-width: 2200px) {
  .contact-hero {
    padding-top: 250px;
    padding-bottom: 96px;
  }

  .hero-copy {
    max-width: 980px;
    margin-bottom: 132px;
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
    max-width: 940px;
    font-size: 24.5px;
  }
}

@media(max-width:575px) {
  .hero-title {
    font-size: 45px;
  }

  .hero-subcopy {
    font-size: 17px;
  }
}
</style>
