<script setup lang="ts">
const sectors = [
  {
    title: 'Data centers and chip fabs',
    description:
      'CUPs, data halls, cooling piping, fire-suppression stands, cable bridges, battery rooms',
  },
  {
    title: 'Launch and space infrastructure',
    description: 'Pad structures, column repairs, clean tubing, 24/7 field support',
  },
  {
    title: 'Power and renewables',
    description: 'CSP restoration, turbine work, PV, bridge power',
  },
]

const sectionRef = ref<HTMLElement | null>(null)
const viewportRef = ref<HTMLElement | null>(null)
const listRef = ref<HTMLElement | null>(null)

const scrollProgress = ref(0)
const maxTravel = ref(0)
const isDesktop = ref(false)

const translateY = computed(() =>
  isDesktop.value ? -(scrollProgress.value * maxTravel.value) : 0,
)

function updateMetrics() {
  isDesktop.value = window.innerWidth >= 1024
  if (listRef.value && viewportRef.value) {
    const overflow = Math.max(
      0,
      listRef.value.scrollHeight - viewportRef.value.clientHeight,
    )
    maxTravel.value = Math.min(44, overflow)
  }
}

function updateScroll() {
  if (!isDesktop.value || !sectionRef.value) {
    scrollProgress.value = 0
    return
  }

  const rect = sectionRef.value.getBoundingClientRect()
  const vh = window.innerHeight
  const startTop = vh * 0.72
  const endTop = Math.min(vh * 0.16, vh - rect.height - 60)
  const span = Math.max(1, startTop - endTop)
  const raw = (startTop - rect.top) / span
  scrollProgress.value = Math.min(1, Math.max(0, raw))
}

let rafId = 0
function onScrollOrResize() {
  if (rafId) return
  rafId = window.requestAnimationFrame(() => {
    rafId = 0
    updateMetrics()
    updateScroll()
  })
}

onMounted(() => {
  updateMetrics()
  updateScroll()
  window.addEventListener('scroll', onScrollOrResize, { passive: true })
  window.addEventListener('resize', onScrollOrResize, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId) window.cancelAnimationFrame(rafId)
  window.removeEventListener('scroll', onScrollOrResize)
  window.removeEventListener('resize', onScrollOrResize)
})
</script>

<template>
  <section
    ref="sectionRef"
    class="cycle-section"
    aria-labelledby="reindustrialization-heading"
  >
    <div class="container">
      <div class="cycle-card">
        <img
          src="/home_page/reindustrialization-plant-sky.png"
          alt=""
          aria-hidden="true"
          class="cycle-bg-img"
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
              Hyperscale compute, launch pads and power plants are being built on
              schedules the industry has never seen. That is the work we are built for.
            </p>
          </div>

          <div
            ref="viewportRef"
            class="sectors-viewport"
            :class="{ 'is-scrolled': scrollProgress > 0.6 }"
          >
            <ul
              ref="listRef"
              class="sectors-list"
              :style="{ transform: `translate3d(0, ${translateY}px, 0)` }"
            >
              <li
                v-for="sector in sectors"
                :key="sector.title"
                class="sector-item"
              >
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
  padding: 40px 28px;
}

/* Flipped horizontally so the plant towers sit behind left copy and sky sits behind right cards */
.cycle-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: scaleX(-1);
}

.cycle-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      90deg,
      rgba(2, 28, 58, 0.82) 0%,
      rgba(3, 45, 92, 0.36) 50%,
      rgba(2, 32, 68, 0.22) 100%
    ),
    linear-gradient(
      180deg,
      rgba(2, 24, 52, 0.14) 0%,
      rgba(2, 24, 52, 0.06) 60%,
      rgba(2, 22, 48, 0.88) 100%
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

.sectors-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.sector-item {
  padding: 22px 26px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(0, 0, 0, 0.12);
  backdrop-filter: blur(8px);
  transition: border-color 0.25s ease, background-color 0.25s ease;
}

.sector-item:hover {
  border-color: rgba(255, 255, 255, 0.48);
  background: rgba(0, 0, 0, 0.24);
}

.sector-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 400;
  margin-bottom: 8px;
}

.sector-description {
  color: rgba(255, 255, 255, 0.86);
  font-size: 13px;
  line-height: 1.5;
}

@media (min-width: 1024px) {
  .cycle-card {
    border-radius: 26px;
    height: 560px;
    padding: 72px 56px 0 68px;
  }

  .cycle-grid {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 48px;
    align-items: start;
    height: 100%;
  }

  .cycle-copy {
    padding-top: 0;
    padding-bottom: 72px;
  }

  .sectors-viewport {
    position: relative;
    height: 488px;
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
    padding-top: 94px;
    padding-bottom: 40px;
    will-change: transform;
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

  .cycle-title {
    font-size: 62px;
    margin-bottom: 22px;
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

  .cycle-title {
    font-size: 78px;
    margin-bottom: 28px;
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
</style>
