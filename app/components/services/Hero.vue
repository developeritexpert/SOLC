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
  <section ref="heroSection" class="services-hero" aria-labelledby="services-hero-heading">
    <div ref="heroBg" class="hero-bg" aria-hidden="true">
      <img src="/service_page/services-hero-bg.avif" alt="" class="hero-bg-img" fetchpriority="high" decoding="sync">
      <div class="hero-overlay" />
    </div>
    <div class="container hero-container">
      <div class="hero-copy">
        <span class="hero-eyebrow">OUR SERVICES</span>
        <h1 id="services-hero-heading" class="hero-title">
          Take The Whole Project,<br>
          Or The Scope That Is<br>
          Killing Your Schedule.
        </h1>
      </div>
      <p class="hero-subcopy" data-aos="fade-up" data-aos-duration="800">
        We hold the prime contract on ground-up industrial builds, or we take the
        steel, piping or electrical package that's holding up yours. Either way,
        SOLC runs the work.
      </p>

      <div class="hero-cta-wrap">
        <a href="#send-drawings" class="hero-cta">Send Us The Drawings</a>
      </div>
    </div>

    <div class="hero-bottom-bar">
      <div class="container">
        <p class="hero-footnote">
          Mechanical &amp; Piping · Structural Steel &amp; PEMB · Electrical · Civil &amp; Concrete ·
          Fabrication · Turnarounds &amp; Decommissioning
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-hero {
  position: relative;
  overflow: hidden;
  background-color: var(--color-navy-950);
  padding-top: 164px;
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
  object-position: center 35%;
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
  max-width: 720px;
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
  max-width: 690px;
  margin-inline: auto;
  text-align: center;
  color: rgba(255, 255, 255, 0.9);
  font-size: clamp(0.95rem, 1.55vw, 1.15rem);
  line-height: 1.6;
}

.hero-cta-wrap {
  display: flex;
  justify-content: center;
  margin-top: 26px;
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 28px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 14px;
  font-weight: 600;
  transition: background-color 0.25s ease, transform 0.25s ease;
}

.hero-cta:hover {
  background-color: var(--color-red-700);
  transform: translateY(-1px);
}

.hero-bottom-bar {
  position: relative;
  z-index: 1;
  padding-block: 45px;
}

.hero-footnote {
  text-align: center;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
}

@media (min-width: 1024px) {
  .services-hero {
    padding-top: 184px;
  }

  .hero-copy {
    margin-bottom: 92px;
  }
}

@media (min-width: 1600px) {
  .services-hero {
    padding-top: 210px;
  }

  .container {
    max-width: 1520px;
    padding-inline: 64px;
  }


  .hero-copy {
    max-width: 920px;
    margin-bottom: 108px;
  }

  .hero-eyebrow {
    padding: 8px 20px;
    font-size: 14px;
    margin-bottom: 22px;
  }

  .hero-title {
    font-size: 82px;
  }

  .hero-subcopy {
    max-width: 860px;
    font-size: 34px;
  }

  .hero-bottom-bar {
    padding-block: 45px;
  }

  .hero-footnote {
    font-size: 21px;
  }
}

@media (min-width: 2200px) {
  .services-hero {
    padding-top: 250px;
  }

  .container {
    max-width: 1840px;
    padding-inline: 80px;
  }

  .hero-copy {
    max-width: 1120px;
    margin-bottom: 128px;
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
    max-width: 1040px;
    font-size: 25px;
    line-height: 1.58;
  }

  .hero-bottom-bar {
    padding-block: 24px;
  }

  .hero-footnote {
    font-size: 16.5px;
  }
}

@media(max-width:991px) {
  .discipline-trigger {
    grid-template-columns: 170px 1fr;
  }

  .discipline-body {
    padding-left: 190px;
  }
}

@media(max-width:575px) {
  .hero-title {
    font-size: 43px;
    line-height: 1.2;
  }

  .hero-subcopy {
    font-size: 23px;
  }

  .hero-footnote {
    font-size: 15px;
  }
}

@media(max-width:375px) {
  .hero-title {
    font-size: 38px;
  }

  .hero-subcopy {
    font-size: 18px;
  }
}
</style>
