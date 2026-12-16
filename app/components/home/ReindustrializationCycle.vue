<script setup lang="ts">
const sectors = [
  {
    title: 'Data centers and chip fabs',
    description:
      'Central utility plants, data halls, cooling water piping, power and control cable pull and terminations, fire-suppression risers, cable bridges, battery rooms',
  },
  {
    title: 'Launch and space infrastructure',
    description: 'Launch pad structures, structural repairs, high-purity tubing, 24/7 field support',
  },
  {
    title: 'Power and renewables',
    description: 'Concentrated solar (CSP) restoration, turbine installation and support, solar PV, bridge and backup power',
  },
]

const sectionRef = ref<HTMLElement | null>(null)
const viewportRef = ref<HTMLElement | null>(null)
const listRef = ref<HTMLElement | null>(null)

const scrollProgress = ref(0)
const maxTravel = ref(0)

const translateY = computed(() => -(scrollProgress.value * maxTravel.value))

function updateMetrics() {
  const desktop = window.innerWidth >= 1024
  if (listRef.value && viewportRef.value) {
    const overflow = Math.max(
      0,
      listRef.value.scrollHeight - viewportRef.value.clientHeight,
    )
    maxTravel.value = desktop ? Math.min(44, overflow) : overflow
  }
}

function updateScroll() {
  if (!sectionRef.value) {
    scrollProgress.value = 0
    return
  }

  const rect = sectionRef.value.getBoundingClientRect()
  const vh = window.innerHeight
  const desktop = window.innerWidth >= 1024
  const bottomPad = desktop ? 40 : 16

  // Wait until the entire section card is visible in the viewport before starting scroll travel
  const startTop = Math.max(desktop ? 40 : 20, vh - rect.height - bottomPad)
  const span = desktop ? Math.max(220, vh * 0.28) : 220
  const raw = (startTop - rect.top) / span
  scrollProgress.value = Math.min(1, Math.max(0, raw))
}

let rafId = 0
let resizeRafId = 0

function onScroll() {
  if (rafId) return
  rafId = window.requestAnimationFrame(() => {
    rafId = 0
    updateScroll()
  })
}

function onResize() {
  if (resizeRafId) return
  resizeRafId = window.requestAnimationFrame(() => {
    resizeRafId = 0
    updateMetrics()
    updateScroll()
  })
}

onMounted(() => {
  updateMetrics()
  updateScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId) window.cancelAnimationFrame(rafId)
  if (resizeRafId) window.cancelAnimationFrame(resizeRafId)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <section ref="sectionRef" class="cycle-section" aria-labelledby="reindustrialization-heading">
    <div class="container-fluid">
      <div class="cycle-card">
        <img
          src="/home_page/utv-steel-bg.webp"
          alt=""
          aria-hidden="true"
          class="cycle-bg-img"
          width="1200"
          height="695"
          decoding="async"
        >
        <div class="cycle-overlay" aria-hidden="true" />

        <div class="cycle-grid">
          <div class="cycle-copy">
            <h2 id="reindustrialization-heading" class="cycle-title">
              The Re-industrialization<br>
              Cycle, From The<br>
              Ground Up.
            </h2>

            <p class="cycle-description">
              America is building again. AI campuses, chip fabs, launch pads and
              the power plants behind them are going up on schedules the industry
              has never seen, and SOLC is already on those sites. We've mobilized
              hundreds of craft in days for hyperscale AI campuses, supported
              active launch infrastructure around the clock, and taken on the
              ownership of a 110 MW power plant. When the next wave breaks
              ground, we're the crew that's already done it.
            </p>
          </div>

          <div ref="viewportRef" class="sectors-viewport" :class="{ 'is-scrolled': scrollProgress > 0.6 }">
            <ul ref="listRef" class="sectors-list" :style="{ transform: `translate3d(0, ${translateY}px, 0)` }">
              <li v-for="sector in sectors" :key="sector.title" class="sector-item">
                <h3 class="sector-title">{{ sector.title }}</h3>
                <p class="sector-description">{{ sector.description }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cycle-section {
  background-color: var(--color-white);
  padding-block: 24px 64px;
}

.cycle-card {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  background-color: #021c3a;
  padding: 40px 20px 0;
}

/* Mobile vertical crop + stronger dark scrim so copy stays crisp at narrow widths */
.cycle-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 72% top;
  opacity: 0.72;
}

.cycle-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(2, 28, 58, 0.88) 0%,
    rgba(2, 28, 58, 0.74) 45%,
    rgba(2, 22, 48, 0.92) 100%
  );
}

.cycle-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
  align-items: center;
}

.cycle-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.6vw, 3.25rem);
  font-weight: 400;
  line-height: 1.1;
  margin-bottom: 18px;
}

.cycle-description {
  max-width: 410px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14.5px;
  line-height: 1.5;
  letter-spacing: -0.015em;
}

.sectors-viewport {
  position: relative;
  max-height: 450px;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 76%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0%, #000 76%, transparent 100%);
  transition: -webkit-mask-image 0.3s ease, mask-image 0.3s ease;
}

.sectors-viewport.is-scrolled {
  -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 94%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0%, #000 94%, transparent 100%);
}

.sectors-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 28px;
  will-change: transform;
}

.sector-item {
  padding: 28px 24px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(6, 24, 48, 0.56);
  backdrop-filter: blur(14px);
  transition: border-color 0.25s ease, background-color 0.25s ease;
}

.sector-item:hover {
  border-color: rgba(255, 255, 255, 0.44);
  background: rgba(6, 24, 48, 0.7);
}

@media (hover: none) {
  .sector-item {
    backdrop-filter: none;
    background: rgba(6, 24, 48, 0.86);
  }
}

.sector-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 400;
  line-height: 1.2;
  margin-bottom: 10px;
}

.sector-description {
  color: rgba(255, 255, 255, 0.85);
  font-size: 13.5px;
  line-height: 1.5;
}

@media (min-width: 1024px) {
  .cycle-card {
    border-radius: 26px;
    height: 560px;
    padding: 72px 56px 0 68px;
  }

  .cycle-bg-img {
    object-position: center;
    opacity: 1;
  }

  .cycle-overlay {
    background:
      linear-gradient(90deg,
        rgba(2, 28, 58, 0.82) 0%,
        rgba(3, 45, 92, 0.36) 50%,
        rgba(2, 32, 68, 0.22) 100%),
      linear-gradient(180deg,
        rgba(2, 24, 52, 0.14) 0%,
        rgba(2, 24, 52, 0.06) 60%,
        rgba(2, 22, 48, 0.88) 100%);
  }

  .cycle-grid {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 48px;
    align-items: start;
    height: 100%;
  }

  .cycle-copy {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    padding-top: 0;
    padding-bottom: 48px;
  }

  .cycle-title {
    margin-bottom: 0;
  }

  .sectors-viewport {
    position: relative;
    height: 488px;
    max-height: none;
    overflow: hidden;
    -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 76%, transparent 100%);
    mask-image: linear-gradient(180deg, #000 0%, #000 76%, transparent 100%);
    transition: -webkit-mask-image 0.3s ease, mask-image 0.3s ease;
  }

  .sectors-viewport.is-scrolled {
    -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 94%, transparent 100%);
    mask-image: linear-gradient(180deg, #000 0%, #000 94%, transparent 100%);
  }

  .sectors-list {
    gap: 18px;
    padding-top: 94px;
    padding-bottom: 40px;
    will-change: transform;
  }

  .sector-item {
    padding: 22px 26px;
    border-radius: 10px;
    border-color: rgba(255, 255, 255, 0.28);
    background: rgba(0, 0, 0, 0.12);
    backdrop-filter: blur(8px);
  }

  .sector-title {
    font-size: 18px;
    margin-bottom: 8px;
  }

  .sector-description {
    font-size: 13px;
  }
}

@media (min-width: 1600px) {
  .cycle-section {
    padding-block: 36px 84px;
  }

  .cycle-card {
    height: 658px;
    border-radius: 32px;
    padding: 86px 68px 0 82px;
  }

  .cycle-grid {
    gap: 56px;
  }

  .cycle-copy {
    padding-bottom: 58px;
  }

  .cycle-title {
    font-size: 62px;
    margin-bottom: 0;
  }

  .cycle-description {
    max-width: 500px;
    font-size: 17.5px;
  }

  .sectors-viewport {
    height: 572px;
  }

  .sectors-list {
    gap: 22px;
    padding-top: 112px;
    padding-bottom: 48px;
  }

  .sector-item {
    padding: 28px 32px;
    border-radius: 13px;
  }

  .sector-title {
    font-size: 22px;
    margin-bottom: 10px;
  }

  .sector-description {
    font-size: 15.5px;
  }
}

@media (min-width: 2200px) {
  .cycle-section {
    padding-block: 48px 104px;
  }

  .cycle-card {
    height: 794px;
    border-radius: 38px;
    padding: 104px 82px 0 98px;
  }

  .cycle-grid {
    gap: 72px;
  }

  .cycle-copy {
    padding-bottom: 72px;
  }

  .cycle-title {
    font-size: 78px;
    margin-bottom: 0;
  }

  .cycle-description {
    max-width: 620px;
    font-size: 21.5px;
  }

  .sectors-viewport {
    height: 690px;
  }

  .sectors-list {
    gap: 26px;
    padding-top: 136px;
    padding-bottom: 56px;
  }

  .sector-item {
    padding: 34px 38px;
    border-radius: 15px;
  }

  .sector-title {
    font-size: 27px;
    margin-bottom: 12px;
  }

  .sector-description {
    font-size: 19px;
  }
}

@media (max-width: 575px) {
  .cycle-section {
    padding-top: 0;
    padding-bottom: 0;
  }

  .cycle-card {
    padding: 36px 18px 12px;
  }

  .cycle-title {
    font-size: 30px;
  }

  .cycle-description {
    font-size: 15px;
  }

  .sectors-list {
    transform: unset !important;
  }

  .sector-item {
    padding: 20px 18px;
  }

  .sector-title {
    font-size: 22px;
  }

  .sector-description {
    font-size: 16px;
  }

  .sectors-viewport {
    height: unset;
    max-height: unset;
    -webkit-mask-image: none;
    mask-image: none;
  }
}
</style>
