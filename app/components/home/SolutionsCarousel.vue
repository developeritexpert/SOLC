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
      'A full-service industrial contractor with a handpicked, top-tier workforce. We self-perform civil, structural steel, mechanical and electrical scopes, from foundations and steel erection to process piping, cable pulls and terminations. The bar is to beat the spec, not just meet it.',
    image: '/common/construction-plant-towers.avif',
    alt: 'Industrial construction facility and process towers',
  },
  {
    id: 'maintenance',
    title: 'Maintenance',
    description:
      'Our proven expertise in full lifecycle asset maintenance and management services will ensure dependable run-time, decreased costs, and increased overall profitability for your assets.',
    image: '/home_page/maintenance-technician.avif',
    alt: 'Craft technician performing industrial equipment maintenance',
  },
  {
    id: 'decommissioning',
    title: 'Decommissioning',
    description:
      "Our highly skilled professionals quickly and safely handle your toughest industrial demolition, whether you're relocating a plant or replacing aged assets, we'll see you through this process start to finish.",
    image: '/common/decommissioning-complex.avif',
    alt: 'Large-scale industrial chemical complex aerial view',
  },
]

const scrollerRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)

const scrollProgress = ref(0)
const canScroll = ref(true)
const isDragging = ref(false)
const activeCardId = ref<string | null>(null)

const slideCount = computed(() => Math.max(1, solutions.length))
const baseFill = computed(() => (canScroll.value ? 1 / slideCount.value : 1))
const fillProgress = computed(() =>
  Math.min(1, Math.max(0, baseFill.value + (1 - baseFill.value) * scrollProgress.value)),
)

let isPointerDown = false
let pointerId = -1
let dragStartX = 0
let dragStartY = 0
let dragStartScrollLeft = 0
let hasDragged = false
let suppressNextClick = false
let resizeObserver: ResizeObserver | null = null

function updateProgressBarFromScroller() {
  const el = scrollerRef.value
  if (!el) return

  const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
  canScroll.value = maxScroll > 1

  if (!canScroll.value) {
    if (el.scrollLeft !== 0) {
      el.scrollLeft = 0
    }
    scrollProgress.value = 0
    return
  }

  const clampedScrollLeft = Math.min(maxScroll, Math.max(0, el.scrollLeft))
  if (Math.abs(clampedScrollLeft - el.scrollLeft) > 0.5) {
    el.scrollLeft = clampedScrollLeft
  }

  scrollProgress.value = Math.min(1, Math.max(0, clampedScrollLeft / maxScroll))
}

function onPointerDown(event: PointerEvent) {
  const el = scrollerRef.value

  if (!el || event.button !== 0 || !canScroll.value) return

  isPointerDown = true
  hasDragged = false
  pointerId = event.pointerId

  dragStartX = event.clientX
  dragStartY = event.clientY
  dragStartScrollLeft = el.scrollLeft
}

function onPointerMove(event: PointerEvent) {
  const el = scrollerRef.value

  if (!isPointerDown || !el) return

  const deltaX = event.clientX - dragStartX
  const deltaY = event.clientY - dragStartY

  if (!hasDragged) {
    if (Math.abs(deltaX) <= 6 || Math.abs(deltaY) > Math.abs(deltaX)) {
      return
    }

    hasDragged = true
    isDragging.value = true

    if (!el.hasPointerCapture(pointerId)) {
      el.setPointerCapture(pointerId)
    }
  }

  const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
  el.scrollLeft = Math.min(maxScroll, Math.max(0, dragStartScrollLeft - deltaX))
  updateProgressBarFromScroller()
}

function onPointerUp(event: PointerEvent) {
  const el = scrollerRef.value

  if (!isPointerDown) return

  isPointerDown = false

  if (hasDragged) {
    suppressNextClick = true

    window.setTimeout(() => {
      suppressNextClick = false
    }, 50)
  }

  isDragging.value = false

  if (el?.hasPointerCapture(event.pointerId)) {
    el.releasePointerCapture(event.pointerId)
  }
}

function onCardClick(id: string) {
  if (suppressNextClick) return

  activeCardId.value = activeCardId.value === id ? null : id
}

onMounted(async () => {
  await nextTick()
  updateProgressBarFromScroller()

  if (typeof ResizeObserver !== 'undefined' && scrollerRef.value) {
    resizeObserver = new ResizeObserver(() => {
      updateProgressBarFromScroller()
    })
    resizeObserver.observe(scrollerRef.value)
    if (trackRef.value) {
      resizeObserver.observe(trackRef.value)
    }
  }

  window.addEventListener('resize', updateProgressBarFromScroller, {
    passive: true,
  })
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
  window.removeEventListener('resize', updateProgressBarFromScroller)
})
</script>

<template>
  <section id="solutions" class="solutions-section" aria-labelledby="solutions-heading">
    <div class="container" data-aos="fade-up" data-aos-duration="800">
      <div class="solutions-header">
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

    <div class="btm-slider" data-aos="fade-up" data-aos-duration="800">
      <div ref="scrollerRef" class="solutions-scroller" :class="{ 'is-dragging': isDragging, 'is-static': !canScroll }"
        role="region" aria-label="Solutions carousel" tabindex="0" @scroll.passive="updateProgressBarFromScroller"
        @pointerdown="onPointerDown" @pointermove="onPointerMove" @pointerup="onPointerUp" @pointercancel="onPointerUp">
        <div ref="trackRef" class="solutions-track">
          <article v-for="item in solutions" :key="item.id" class="solution-card"
            :class="{ 'is-active': activeCardId === item.id }" @click="onCardClick(item.id)">
            <img :src="item.image" :alt="item.alt" draggable="false" class="card-img">

            <div class="card-overlay" aria-hidden="true" />

            <div class="card-content">
              <h3 class="card-title">{{ item.title }}</h3>

              <p class="card-description">
                {{ item.description }}
              </p>
            </div>
          </article>
        </div>
      </div>

      <div class="container">
        <div class="progress-track" aria-hidden="true">
          <span class="progress-fill" :class="{ 'is-dragging': isDragging }"
            :style="{ transform: `scaleX(${fillProgress})` }" />
        </div>
      </div>
    </div>

  </section>
</template>

<style scoped>
.solutions-section {
  background-color: var(--color-white);
  padding-block: 56px 76px;
  overflow: hidden;
  position: relative;
}

.solutions-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.12) 50%,
      rgba(0, 0, 0, 0) 100%);
}

.solutions-header {
  display: flex;
  flex-direction: column;
  gap: 20px;
  justify-content: space-between;
  margin-bottom: 40px;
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
  color: #767676;
  font-size: 13px;
  line-height: 1.65;
}

/* Horizontal scroller */
.solutions-scroller {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding-inline: 0;
  cursor: grab;
  user-select: none;
  scrollbar-width: none;
  -ms-overflow-style: none;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-x pan-y;
  outline: none;
}

.solutions-scroller.is-static {
  cursor: default;
}

.solutions-scroller:focus {
  outline: none;
}

.solutions-scroller::-webkit-scrollbar {
  display: none;
}

.solutions-scroller.is-dragging {
  cursor: grabbing;
}

.solutions-track {
  display: inline-flex;
  vertical-align: top;
  gap: 24px;
  padding-left: 24px;
  padding-right: 24px;
}

.solution-card {
  position: relative;
  flex: 0 0 auto;
  width: min(82vw, 490px);
  min-width: 0;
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

.solution-card:hover .card-img,
.solution-card.is-active .card-img {
  transform: scale(1.04);
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg,
      rgba(0, 0, 0, 0) 35%,
      rgba(0, 0, 0, 0.85) 100%);
  transition: background 0.3s ease;
}

.solution-card:hover .card-overlay,
.solution-card.is-active .card-overlay {
  background: linear-gradient(180deg,
      rgba(0, 0, 0, 0.12) 15%,
      rgba(0, 0, 0, 0.92) 100%);
}

.card-content {
  position: relative;
  z-index: 1;
  width: 100%;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 28px;
}

.card-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 400;
  margin-bottom: 0;
  transition: margin-bottom 0.3s ease;
}

.card-description {
  color: rgba(255, 255, 255, 0.86);
  font-size: 16px;
  line-height: 1.55;
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height 0.35s ease, opacity 0.3s ease;
}

.solution-card.is-active .card-title {
  margin-bottom: 8px;
}

.solution-card.is-active .card-description {
  max-height: 160px;
  opacity: 1;
}

@media (hover: hover) {
  .solution-card:hover .card-title {
    margin-bottom: 8px;
  }

  .solution-card:hover .card-description {
    max-height: 160px;
    opacity: 1;
  }
}

/* Progress indicator */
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
  inset: 0;
  width: 100%;
  background-color: #ff0000;
  border-radius: 9999px;
  transform-origin: left center;
  will-change: transform;
  transition: transform 0.14s ease-out;
}

.progress-fill.is-dragging {
  transition: none;
}

@media (min-width: 768px) {
  .solutions-header {
    flex-direction: row;
    align-items: flex-start;
  }

  .solution-card {
    width: clamp(380px, 40vw, 520px);
  }
}

@media (min-width: 1024px) {
  .solutions-track {
    gap: 30px;
    padding-left: max(48px, calc((100vw - var(--container-max)) / 2 + 48px));
    padding-right: 48px;
  }

  .solution-card {
    width: clamp(440px, 38vw, 560px);
  }
}

@media (min-width: 1600px) {
  .solutions-section {
    padding-block: 96px 108px;
  }

  .solutions-header {
    margin-bottom: 52px;
  }

  .solutions-title {
    font-size: 56px;
  }

  .solutions-intro {
    max-width: 560px;
    font-size: 20px;
  }

  .solutions-track {
    gap: 36px;
    padding-left: max(64px, calc((100vw - var(--container-max)) / 2 + 64px));
    padding-right: 64px;
  }

  .solution-card {
    width: 640px;
    border-radius: 24px;
  }

  .card-content {
    padding: 36px;
  }

  .card-title {
    font-size: 28px;
  }

  .card-description {
    font-size: 15.5px;
  }

  .progress-track {
    width: 460px;
    margin-top: 40px;
  }
}

@media (min-width: 2200px) {
  .solutions-section {
    padding-block: 116px 128px;
  }

  .solutions-header {
    margin-bottom: 64px;
  }

  .solutions-title {
    font-size: 70px;
  }

  .solutions-intro {
    max-width: 680px;
    font-size: 19.5px;
  }

  .solutions-track {
    gap: 44px;
    padding-left: max(80px, calc((100vw - var(--container-max)) / 2 + 80px));
    padding-right: 80px;
  }

  .solution-card {
    width: 780px;
    border-radius: 28px;
  }

  .card-content {
    padding: 44px;
  }

  .card-title {
    font-size: 34px;
  }

  .card-description {
    font-size: 18.5px;
  }

  .solution-card:hover .card-description,
  .solution-card.is-active .card-description {
    max-height: 200px;
  }

  .progress-track {
    width: 560px;
    height: 4px;
    margin-top: 48px;
  }
}

@media(max-width:991px) {
  .solutions-section {
    padding-top: 50px;
  }
}

@media(max-width:575px) {
  .solutions-title {
    font-size: 50px;
  }

  .solutions-intro {
    font-size: 17px;
  }

  .card-title {
    font-size: 22px;
  }

  .card-description {
    font-size: 14px;
  }
}

@media(max-width:375px) {
  .solutions-title {
    font-size: 36px;
  }

  .solutions-intro {
    font-size: 15px;
  }
}
</style>
