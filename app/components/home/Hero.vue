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
        scale: 1.3,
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

const pillars = [
  {
    id: 'service-excellence',
    title: 'Service Excellence',
    icon: '/home_page/pillar-service-excellence.svg',
    description:
      'Delivering excellence through expert knowledge, exceptional support, and unmatched adaptability.',
  },
  {
    id: 'long-term-partnership',
    title: 'Long-Term Partnership',
    icon: '/home_page/pillar-long-term-partnership.svg',
    description:
      'Your success comes first. We deliver reliable services, fair pricing, and quality work done right the first time.',
  },
  {
    id: 'uncompromising-safety',
    title: 'Uncompromising Safety',
    icon: '/home_page/pillar-uncompromising-safety.svg',
    description:
      'Safety is our core value. We go beyond compliance to protect our people and every facility we serve.',
  },
]
</script>

<template>
  <section ref="heroSection" class="hero-section" aria-labelledby="home-hero-heading">
    <!-- Hero Background Layer -->
    <div ref="heroBg" class="hero-bg" aria-hidden="true">
      <img src="/common/industrial-piping-hero.avif" alt="" class="hero-bg-img">
      <div class="hero-bg-overlay" />
    </div>

    <div class="container hero-container">
      <!-- Top Two-Column Hero Content -->
      <div class="hero-main">
        <div class="hero-copy" data-aos="fade-up" data-aos-duration="800">
          <div class="hero-badge">
            <span>INDUSTRIAL GENERAL CONTRACTOR</span>
            <span class="badge-dot" aria-hidden="true">•</span>
            <span>SELF-PERFORM</span>
          </div>

          <h1 id="home-hero-heading" class="hero-title">
            Built For The<br>
            Schedules Nobody<br>
            Else Will Sign.
          </h1>

          <div class="hero-actions">
            <NuxtLink to="/contact-us" class="btn-primary">
              Start a project
            </NuxtLink>
            <NuxtLink to="/services" class="btn-secondary">
              See what we self-perform
            </NuxtLink>
          </div>
        </div>

        <!-- Right Floating "Connect with us" Glass Card -->
        <aside class="connect-card" aria-label="Connect with us">
          <h2 class="connect-title">
            Connect<br>
            with us
          </h2>

          <ul class="connect-list">
            <li class="connect-item">
              <img src="/home_page/connect-location.svg" alt="" aria-hidden="true" class="connect-icon" width="16"
                height="24">
              <span class="connect-text">
                1337 W 43rd St., Unit #1182,<br>
                Houston, TX 77018
              </span>
            </li>
            <li class="connect-item">
              <img src="/home_page/connect-phone.svg" alt="" aria-hidden="true" class="connect-icon" width="16"
                height="16">
              <a href="tel:+19019791563" class="connect-text connect-link">
                +1 901-979-1563
              </a>
            </li>
          </ul>
        </aside>
      </div>

      <!-- Centered Critical Path Statement -->
      <p class="hero-statement" data-aos="fade-up" data-aos-duration="800">
        We self-perform the steel, piping, civil and fabrication that drive the
        critical path, and we run everything else under one contract. 600+ craft,
        owners on every job, 24/7 when the schedule says so.
      </p>





    </div>

    <div class="container-fluid">
      <!-- Bottom 3-Pillar White Card -->
      <div class="pillars-card relative" style="background-color: #fff;">
        <div v-for="pillar in pillars" :key="pillar.id" class="pillar-item" data-aos="zoom-in" data-aos-duration="800">
          <div class="pillar-icon-wrap" aria-hidden="true">
            <img :src="pillar.icon" alt="" class="pillar-icon">
          </div>
          <h3 class="pillar-title">{{ pillar.title }}</h3>
          <p class="pillar-description">{{ pillar.description }}</p>
        </div>
      </div>
    </div>

  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-navy-950);
  padding-top: 136px;
  padding-bottom: 40px;
}

.relative {
  position: relative;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-color: var(--color-navy-900);
  overflow: hidden;
  transform-origin: center top;
  will-change: transform;
}

.hero-bg-img {
  width: 100%;
  height: 78%;
  object-fit: cover;
  object-position: 72% 12%;
  display: block;
}

.hero-bg-overlay {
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

.hero-main {
  display: flex;
  /* flex-direction: column; */
  gap: 36px;
}

.hero-copy {
  max-width: 660px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  margin-bottom: 20px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: transparent;
  color: rgba(255, 255, 255, 0.92);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.055em;
  white-space: nowrap;
}

.badge-dot {
  opacity: 0.85;
}

.hero-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 11vw, 4.15rem);
  font-weight: 400;
  line-height: 1.06;
  margin-bottom: 26px;
}

.hero-actions {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 10px;
}

.btn-primary,
.btn-secondary {
  position: relative;
  isolation: isolate;
  overflow: hidden;
}

/* Primary Button */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 15px 22px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  transition: color 0.3s ease;
}

.btn-primary::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: var(--color-red-700);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}

.btn-primary:hover::before {
  transform: scaleX(1);
}


/* Secondary Button */
.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 1 auto;
  padding: 15px 16px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(8px);
  color: var(--color-white);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  transition: border-color 0.3s ease;
}

.btn-secondary::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: var(--color-white);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}

.btn-secondary:hover::before {
  transform: scaleX(1);
}

.btn-secondary:hover {
  color: var(--color-navy-900);
  border-color: var(--color-white);
}


.connect-card {
  width: 100%;
  max-width: 380px;
  padding: 28px 24px;
  border-radius: 19px;
  border: 1px solid rgba(255, 255, 255, 0.39);
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(22px);
}

.connect-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 400;
  line-height: 1.12;
  margin-bottom: 22px;
}

.connect-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.connect-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.connect-icon {
  flex-shrink: 0;
  width: 16px;
  height: 18px;
  margin-top: 2px;
  object-fit: contain;
}

.connect-text {
  color: rgba(255, 255, 255, 0.86);
  font-size: 12.5px;
  line-height: 1.5;
}

.connect-link:hover {
  color: var(--color-white);
  text-decoration: underline;
}

.hero-statement {
  max-width: 690px;
  margin: 48px auto 36px;
  text-align: center;
  color: rgba(255, 255, 255, 0.92);
  font-size: clamp(1rem, 1.8vw, 1.25rem);
  font-weight: 400;
  line-height: 1.55;
}

.pillars-card {
  display: grid;
  grid-template-columns: 1fr;
  background-color: var(--color-white);
  border-radius: 20px;
  padding: 20px 16px;
  box-shadow: 0 24px 60px rgba(3, 12, 26, 0.25);
}

.pillar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 28px 24px;
}

.pillar-item+.pillar-item {
  border-top: 1px solid var(--color-border-light);
}

.pillar-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 52px;
  margin-bottom: 18px;
}

.pillar-icon {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.pillar-title {
  color: #000;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 400;
  margin-bottom: 10px;
}

.pillar-description {
  max-width: 265px;
  color: #767676;
  font-size: 12.5px;
  line-height: 1.55;
}

@media (min-width: 768px) {
  .hero-bg-img {
    object-position: center 22%;
  }

  .hero-badge {
    gap: 8px;
    padding: 6px 14px;
    margin-bottom: 24px;
    font-size: 10px;
    letter-spacing: 0.07em;
  }

  .hero-title {
    font-size: clamp(2.65rem, 5vw, 4.15rem);
    line-height: 1.08;
    margin-bottom: 30px;
  }

  .pillars-card {
    grid-template-columns: repeat(3, 1fr);
    padding: 36px 24px;
  }

  .connect-card {
    max-width: 310px;
  }

  .pillar-item {
    padding: 18px 28px;
  }

  .pillar-item+.pillar-item {
    border-top: none;
    border-left: 1px solid var(--color-border-light);
  }
}

@media (min-width: 1024px) {
  .hero-section {
    padding-top: 190px;
    padding-bottom: 56px;
  }

  .hero-main {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }

  .hero-statement {
    margin: 96px auto 56px;
  }

  .hero-actions {
    flex-wrap: wrap;
    gap: 14px;
  }

  .btn-primary {
    padding: 14px 28px;
    font-size: 13px;
  }

  .btn-secondary {
    flex: 0 0 auto;
    padding: 14px 26px;
    font-size: 13px;
  }

  .connect-card {
    max-width: 310px;
    padding: 34px 28px;
    margin-bottom: -16px;
  }
}

@media (min-width: 1600px) {
  .hero-section {
    padding-top: 220px;
    padding-bottom: 72px;
  }

  .hero-copy {
    max-width: 840px;
  }

  .hero-badge {
    padding: 8px 18px;
    font-size: 14px;
    margin-bottom: 28px;
  }

  .hero-title {
    font-size: 90px;
    margin-bottom: 36px;
  }

  .btn-primary,
  .btn-secondary {
    padding: 20px 37px;
    font-size: 16px;
  }

  .connect-card {
    max-width: 370px;
    padding: 60px;
    border-radius: 22px;
  }

  .connect-title {
    font-size: 31px;
    margin-bottom: 26px;
  }

  .connect-text {
    font-size: 15px;
  }

  .hero-statement {
    max-width: 860px;
    margin: 112px auto 68px;
    font-size: 33px;
  }

  .pillars-card {
    border-radius: 24px;
    padding: 44px 32px;
  }

  .pillar-icon-wrap {
    width: 68px;
    height: 62px;
    margin-bottom: 22px;
  }

  .pillar-title {
    font-size: 22px;
    margin-bottom: 12px;
  }

  .pillar-description {
    max-width: 330px;
    font-size: 15px;
  }
}

@media (min-width: 2200px) {
  .hero-section {
    padding-top: 260px;
    padding-bottom: 88px;
  }

  .hero-copy {
    max-width: 1020px;
  }

  .hero-badge {
    padding: 10px 22px;
    font-size: 14px;
    margin-bottom: 34px;
  }

  .hero-title {
    font-size: 94px;
    margin-bottom: 44px;
  }

  .hero-actions {
    gap: 18px;
  }

  .btn-primary,
  .btn-secondary {
    padding: 20px 42px;
    border-radius: 8px;
    font-size: 18.5px;
  }

  .connect-card {
    max-width: 450px;
    padding: 48px 42px;
    border-radius: 26px;
  }

  .connect-title {
    font-size: 38px;
    margin-bottom: 30px;
  }

  .connect-list {
    gap: 20px;
  }

  .connect-icon {
    width: 20px;
    height: 22px;
  }

  .connect-text {
    font-size: 18px;
  }

  .hero-statement {
    max-width: 1040px;
    margin: 136px auto 80px;
    font-size: 29px;
  }

  .pillars-card {
    border-radius: 28px;
    padding: 54px 40px;
  }

  .pillar-item {
    padding: 24px 36px;
  }

  .pillar-icon-wrap {
    width: 82px;
    height: 76px;
    margin-bottom: 26px;
  }

  .pillar-title {
    font-size: 27px;
    margin-bottom: 14px;
  }

  .pillar-description {
    max-width: 410px;
    font-size: 18px;
  }
}

@media(max-width:991px) {
  .pillar-item {
    padding: 11px 23px;
  }

  .pillars-card {
    padding: 20px;
  }
}

@media(max-width:767px) {
  .hero-main {
    flex-direction: column;
  }

  .hero-title {
    font-size: 50px;
  }
}

@media(max-width:767px) {
  .connect-card {
    max-width: 100%;
  }

  .pillars-card {
    padding-inline: 0;
  }

  .pillar-item {
    padding: 20px 23px;
  }
}

@media(max-width:575px) {
  .hero-badge {
    font-size: 10px;
  }

  .hero-title {
    font-size: 60px;
  }

  .connect-title {
    max-width: 150px;
    font-size: 32px;
  }

  .btn-primary {
    padding: 16px 30px;
  }

  .connect-text[data-v-2ffab164] {
    font-size: 15px;
    max-width: 200px;
  }

  .hero-statement {
    font-size: 25px;
    margin-bottom: 60px;
  }

  .pillar-title {
    font-size: 24px;
    margin-bottom: 10px;
  }

  .pillar-description {
    font-size: 14px;
  }
}

@media(max-width:375px) {
  .hero-title {
    font-size: 48px;
  }

  .hero-badge {
    font-size: 8px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: start;
  }

  .hero-actions a {
    width: 100%;
  }

  .connect-title {
    font-size: 28px;
  }

  .hero-statement {
    font-size: 16px;
    margin-bottom: 30px;
  }

  .pillar-title {
    font-size: 20px;
    margin-bottom: 0;
  }

  .pillar-description {
    font-size: 13px;
  }
}
</style>
