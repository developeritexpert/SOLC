<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'

const items = [
  {
    number: '01',
    title: 'Data centers and chip fabs',
    description:
      'CUPs, data halls, cooling piping, fire-suppression stands, cable bridges, battery rooms.',
  },
  {
    number: '02',
    title: 'Launch and space infrastructure',
    description: 'Pad structures, column repairs, clean tubing, 24/7 field support',
  },
  {
    number: '03',
    title: 'Power and renewables',
    description: 'CSP restoration, turbine work, PV, bridge power',
  },
]

const activeIndex = ref(0)
const isMobile = ref(false)
const cardRefs = ref<(HTMLElement | null)[]>([])
const cardStates = ref(
  items.map(() => ({ opacity: 1, scale: 1, y: 0 })),
)

const progressPercent = computed(() => ((activeIndex.value + 1) / items.length) * 100)

function setCardRef(el: Element | ComponentPublicInstance | null, index: number) {
  cardRefs.value[index] = el instanceof HTMLElement ? el : null
}

function getCardStyle(index: number) {
  if (!isMobile.value) return {}
  const state = cardStates.value[index]
  if (!state) return {}
  return {
    opacity: state.opacity.toFixed(3),
    transform: `translate3d(0, ${state.y.toFixed(1)}px, 0) scale(${state.scale.toFixed(4)})`,
  }
}

function updateMobileCards() {
  isMobile.value = window.innerWidth < 768
  if (!isMobile.value) return

  const vh = window.innerHeight
  let closestIdx = 0
  let closestDist = Infinity

  cardStates.value = items.map((_, index) => {
    const el = cardRefs.value[index]
    if (!el) return { opacity: 1, scale: 1, y: 0 }

    const rect = el.getBoundingClientRect()
    const cardCenter = rect.top + rect.height / 2
    const norm = (cardCenter - vh * 0.5) / Math.max(1, vh * 0.52)
    const absNorm = Math.abs(norm)

    if (absNorm < closestDist) {
      closestDist = absNorm
      closestIdx = index
    }

    const edgeT = absNorm <= 0.35 ? 0 : Math.min(1, (absNorm - 0.35) / 0.72)
    return {
      opacity: 1 - edgeT * 0.82,
      scale: 1 - edgeT * 0.06,
      y: (norm >= 0 ? 1 : -1) * edgeT * 20,
    }
  })

  activeIndex.value = closestIdx
}

let rafId = 0
function onScrollOrResize() {
  if (rafId) return
  rafId = window.requestAnimationFrame(() => {
    rafId = 0
    updateMobileCards()
  })
}

onMounted(() => {
  updateMobileCards()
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
  <section class="reind-cards-section" aria-labelledby="about-reind-heading">
    <span class="watermark-text" aria-hidden="true">LIBERTY</span>

    <div class="container reind-inner">
      <p class="eyebrow">WHERE WE BUILD</p>
      <h2 id="about-reind-heading" class="section-heading">
        The Re-Industrialization Cycle,<br>
        From The Ground Up.
      </h2>
      <p class="section-subtitle">
        Hyperscale compute, launch pads and power plants are being built on
        schedules the industry has never seen. That is the work we are built for.
      </p>

      <div class="cards-grid">
        <article
          v-for="(item, index) in items"
          :key="item.number"
          :ref="(el) => setCardRef(el, index)"
          class="reind-card"
          :class="{ 'is-active': activeIndex === index }"
          :style="getCardStyle(index)"
          tabindex="0"
          @click="activeIndex = index"
          @keydown.enter="activeIndex = index"
        >
          <span class="card-num">{{ item.number }}</span>
          <h3 class="card-title">{{ item.title }}</h3>
          <p class="card-description">{{ item.description }}</p>
        </article>
      </div>

      <div class="progress-track" role="tablist" aria-label="Where we build indicator">
        <button
          v-for="(item, index) in items"
          :key="item.number"
          type="button"
          class="progress-step"
          :aria-label="`Select ${item.title}`"
          @click="activeIndex = index"
        />
        <span
          class="progress-fill"
          :style="{ width: `${progressPercent}%` }"
          aria-hidden="true"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.reind-cards-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-block: 28px 56px;
}

.watermark-text {
  position: absolute;
  bottom: -14px;
  right: -24px;
  font-family: var(--font-display);
  font-size: clamp(5rem, 11vw, 9.5rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  line-height: 0.9;
  color: var(--color-watermark);
  pointer-events: none;
  user-select: none;
}

.reind-inner {
  position: relative;
  z-index: 1;
  max-width: 960px;
}

.eyebrow {
  text-align: center;
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.section-heading {
  text-align: center;
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.85rem, 3.4vw, 2.55rem);
  font-weight: 400;
  line-height: 1.15;
  margin-bottom: 12px;
}

.section-subtitle {
  max-width: 560px;
  margin: 0 auto 40px;
  text-align: center;
  color: #64748b;
  font-size: 12.5px;
  line-height: 1.6;
}

.cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.reind-card {
  background-color: var(--color-white);
  border: 1px solid #eef2f6;
  border-radius: 14px;
  padding: 28px 24px;
  cursor: pointer;
  box-shadow: 0 12px 36px rgba(8, 27, 51, 0.05);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.reind-card.is-active,
.reind-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 18px 44px rgba(8, 27, 51, 0.085);
}

.card-num {
  display: block;
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 400;
  line-height: 1;
  margin-bottom: 14px;
}

.card-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 400;
  margin-bottom: 8px;
}

.card-description {
  color: #64748b;
  font-size: 12px;
  line-height: 1.55;
}

.progress-track {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: min(100%, 340px);
  height: 2px;
  margin: 28px auto 0;
  background-color: #e2e8f0;
  border-radius: 9999px;
  overflow: hidden;
}

.progress-step {
  position: relative;
  z-index: 2;
  border: 0;
  background: transparent;
  height: 100%;
  padding: 0;
}

.progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  background-color: var(--color-navy-900);
  border-radius: 9999px;
  transition: width 0.25s ease;
}

@media (min-width: 768px) {
  .reind-cards-section {
    padding-block: 36px 88px;
  }

  .cards-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1600px) {
  .reind-cards-section {
    padding-block: 48px 108px;
  }

  .watermark-text {
    font-size: 11.5rem;
  }

  .reind-inner {
    max-width: 1280px;
  }

  .eyebrow {
    font-size: 15.5px;
    margin-bottom: 14px;
  }

  .section-heading {
    font-size: 52px;
    margin-bottom: 16px;
  }

  .section-subtitle {
    max-width: 700px;
    font-size: 15.5px;
    margin-bottom: 52px;
  }

  .cards-grid {
    gap: 28px;
  }

  .reind-card {
    padding: 36px 32px;
    border-radius: 18px;
  }

  .card-num {
    font-size: 32px;
    margin-bottom: 18px;
  }

  .card-title {
    font-size: 20px;
    margin-bottom: 10px;
  }

  .card-description {
    font-size: 15px;
  }

  .progress-track {
    width: 420px;
    margin-top: 36px;
  }
}

@media (min-width: 2200px) {
  .reind-cards-section {
    padding-block: 64px 128px;
  }

  .watermark-text {
    font-size: 14rem;
  }

  .reind-inner {
    max-width: 1600px;
  }

  .eyebrow {
    font-size: 18.5px;
    margin-bottom: 16px;
  }

  .section-heading {
    font-size: 64px;
    margin-bottom: 20px;
  }

  .section-subtitle {
    max-width: 860px;
    font-size: 19px;
    margin-bottom: 64px;
  }

  .cards-grid {
    gap: 36px;
  }

  .reind-card {
    padding: 44px 40px;
    border-radius: 22px;
  }

  .card-num {
    font-size: 40px;
    margin-bottom: 22px;
  }

  .card-title {
    font-size: 25px;
    margin-bottom: 12px;
  }

  .card-description {
    font-size: 18.5px;
  }

  .progress-track {
    width: 520px;
    height: 3px;
    margin-top: 44px;
  }
}
</style>
