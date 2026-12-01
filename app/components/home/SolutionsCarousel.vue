<script setup lang="ts">
interface SolutionCard {
  id: string
  title: string
  description: string
  image: string
  alt: string
}

const solutions: SolutionCard[] = [
  {
    id: 'construction',
    title: 'Construction',
    description:
      "As a full-service industrial construction company with a handpicked top-tier workforce, we're built from the ground up to exceed your expectations in civil and mechanical construction.",
    image: '/common/Rectangle%2030-002.jpg',
    alt: 'Industrial construction facility and process towers',
  },
  {
    id: 'maintenance',
    title: 'Maintenance',
    description:
      'Our proven expertise in full lifecycle asset maintenance and management services will ensure dependable run-time, decreased costs, and increased overall profitability for your assets.',
    image: '/home_page/Rectangle%2031-003.png',
    alt: 'Craft technician performing industrial equipment maintenance',
  },
  {
    id: 'decommissioning',
    title: 'Decommissioning',
    description:
      "Our highly skilled professionals quickly and safely handle your toughest industrial demolition, whether you're relocating a plant or replacing aged assets, we'll see you through this process start to finish.",
    image: '/common/Rectangle%2032-004.png',
    alt: 'Large-scale industrial chemical complex aerial view',
  },
]

const sectionRef = ref<HTMLElement | null>(null)
const scrollerRef = ref<HTMLElement | null>(null)

const enterProgress = ref(0)
const scrollProgress = ref(0)
const isDesktop = ref(false)
const isDragging = ref(false)

let dragStartX = 0
let dragStartScrollLeft = 0
let userOverrodeScroll = false

const headerStyle = computed(() => ({
  opacity: enterProgress.value,
  transform: `translate3d(${(1 - enterProgress.value) * 100}px, 0, 0)`,
}))

const scrollerRevealStyle = computed(() => ({
  opacity: enterProgress.value,
  transform: `translate3d(${(1 - enterProgress.value) * 200}px, 0, 0)`,
}))

function updateProgressBarFromScroller() {
  const el = scrollerRef.value
  if (!el) return
  const maxScroll = el.scrollWidth - el.clientWidth
  scrollProgress.value = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0
}

function updateFromPageScroll() {
  isDesktop.value = window.innerWidth >= 1024
  const section = sectionRef.value
  if (!section) return

  const rect = section.getBoundingClientRect()
  const vh = window.innerHeight

  // 1. Right-to-left entrance progress as the section enters the viewport
  const startY = vh * 0.92
  const endY = vh * 0.45
  const enterSpan = Math.max(1, startY - endY)
  enterProgress.value = Math.min(1, Math.max(0, (startY - rect.top) / enterSpan))

  // 2. Smooth horizontal card scrub on desktop as the section travels naturally up the screen
  if (isDesktop.value && scrollerRef.value && !isDragging.value && !userOverrodeScroll) {
    const el = scrollerRef.value
    const maxHorizontal = Math.max(0, el.scrollWidth - el.clientWidth)
    const scrubStart = vh * 0.55
    const scrubEnd = Math.min(vh * 0.08, vh - rect.height - 60)
    const scrubSpan = Math.max(1, scrubStart - scrubEnd)

    if (maxHorizontal > 0) {
      const progress = Math.min(1, Math.max(0, (scrubStart - rect.top) / scrubSpan))
      el.scrollLeft = progress * maxHorizontal
      scrollProgress.value = progress
    }
  }
}

function onPointerDown(event: PointerEvent) {
  const el = scrollerRef.value
  if (!el || event.button !== 0) return
  isDragging.value = true
  userOverrodeScroll = true
  dragStartX = event.clientX
  dragStartScrollLeft = el.scrollLeft
  el.setPointerCapture(event.pointerId)
}

function onPointerMove(event: PointerEvent) {
  const el = scrollerRef.value
  if (!isDragging.value || !el) return
  const deltaX = event.clientX - dragStartX
  el.scrollLeft = dragStartScrollLeft - deltaX
  updateProgressBarFromScroller()
}

function onPointerUp(event: PointerEvent) {
  const el = scrollerRef.value
  if (!isDragging.value) return
  isDragging.value = false
  if (el?.hasPointerCapture(event.pointerId)) {
    el.releasePointerCapture(event.pointerId)
  }
}

let rafId = 0
function onPageScrollOrResize() {
  userOverrodeScroll = false
  if (rafId) return
  rafId = window.requestAnimationFrame(() => {
    rafId = 0
    updateFromPageScroll()
  })
}

onMounted(() => {
  updateFromPageScroll()
  updateProgressBarFromScroller()
  window.addEventListener('scroll', onPageScrollOrResize, { passive: true })
  window.addEventListener('resize', onPageScrollOrResize, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId) window.cancelAnimationFrame(rafId)
  window.removeEventListener('scroll', onPageScrollOrResize)
  window.removeEventListener('resize', onPageScrollOrResize)
})
</script>

<template>
  <section
    id="solutions"
    ref="sectionRef"
    class="solutions-section"
    aria-labelledby="solutions-heading"
  >
    <div class="container">
      <div class="solutions-header" :style="headerStyle">
        <h2 id="solutions-heading" class="solutions-title">
          Solutions We<br>
          Provide
        </h2>

        <p class="solutions-intro">
          With decades of experience, we execute your complex industrial
          construction projects with precision, efficiency, safety, and the
          urgency that makes schedules work in the real world.
        </p>
      </div>
    </div>

    <div
      ref="scrollerRef"
      class="solutions-scroller"
      :class="{ 'is-dragging': isDragging }"
      :style="scrollerRevealStyle"
      role="region"
      aria-label="Solutions carousel"
      tabindex="0"
      @scroll.passive="updateProgressBarFromScroller"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <div class="solutions-track">
        <article
          v-for="item in solutions"
          :key="item.id"
          class="solution-card"
        >
          <img
            :src="item.image"
            :alt="item.alt"
            draggable="false"
            class="card-img"
          >
          <div class="card-overlay" aria-hidden="true" />
          <div class="card-content">
            <h3 class="card-title">{{ item.title }}</h3>
            <p class="card-description">{{ item.description }}</p>
          </div>
        </article>
      </div>
    </div>

    <div class="container">
      <!-- Progress Indicator Track -->
      <div class="progress-track" :style="{ opacity: enterProgress }" aria-hidden="true">
        <span
          class="progress-fill"
          :style="{ transform: `translateX(${scrollProgress * 200}%)` }"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.solutions-section {
  background-color: var(--color-white);
  padding-block: 56px 76px;
  overflow: hidden;
}

.solutions-header {
  display: flex;
  flex-direction: column;
  gap: 20px;
  justify-content: space-between;
  margin-bottom: 40px;
  will-change: transform, opacity;
}

.solutions-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.4vw, 2.75rem);
  font-weight: 400;
  line-height: 1.1;
}

.solutions-intro {
  max-width: 470px;
  color: #475569;
  font-size: 13px;
  line-height: 1.65;
}

/* Full-bleed horizontal scroller aligned with .container left edge */
.solutions-scroller {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding-left: 24px;
  padding-right: 24px;
  cursor: grab;
  user-select: none;
  scrollbar-width: none;
  -ms-overflow-style: none;
  touch-action: pan-y;
  will-change: transform, opacity;
}

.solutions-scroller::-webkit-scrollbar {
  display: none;
}

.solutions-scroller.is-dragging {
  cursor: grabbing;
}

.solutions-track {
  display: flex;
  gap: 24px;
  width: max-content;
}

.solution-card {
  position: relative;
  flex: 0 0 min(82vw, 490px);
  aspect-ratio: 583 / 512;
  overflow: hidden;
  border-radius: 20px;
  background-color: var(--color-navy-900);
}

.card-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  transition: transform 0.45s ease;
}

.solution-card:hover .card-img {
  transform: scale(1.04);
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0) 35%,
    rgba(0, 0, 0, 0.85) 100%
  );
  transition: background 0.3s ease;
}

.solution-card:hover .card-overlay {
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.12) 15%,
    rgba(0, 0, 0, 0.92) 100%
  );
}

.card-content {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 28px;
}

.card-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 400;
  margin-bottom: 0;
  transition: margin-bottom 0.3s ease;
}

.solution-card:hover .card-title {
  margin-bottom: 8px;
}

.card-description {
  color: rgba(255, 255, 255, 0.86);
  font-size: 13px;
  line-height: 1.55;
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height 0.35s ease, opacity 0.3s ease;
}

.solution-card:hover .card-description {
  max-height: 130px;
  opacity: 1;
}

.progress-track {
  position: relative;
  width: min(100%, 380px);
  height: 3px;
  margin: 32px auto 0;
  background-color: #e2e8f0;
  border-radius: 9999px;
  overflow: hidden;
}

.progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: calc(100% / 3);
  background-color: var(--color-red-600);
  border-radius: 9999px;
  transition: transform 0.08s linear;
}

@media (min-width: 768px) {
  .solutions-header {
    flex-direction: row;
    align-items: flex-start;
  }

  .solution-card {
    flex: 0 0 clamp(380px, 40vw, 520px);
  }
}

@media (min-width: 1024px) {
  .solutions-scroller {
    padding-left: max(48px, calc((100vw - var(--container-max)) / 2 + 48px));
    padding-right: 48px;
  }

  .solutions-track {
    gap: 30px;
  }

  .solution-card {
    flex: 0 0 clamp(440px, 38vw, 560px);
  }
}
</style>
