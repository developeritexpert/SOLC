<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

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
    description:
      'Pad structures, column repairs, clean tubing, 24/7 field support',
  },
  {
    number: '03',
    title: 'Power and renewables',
    description: 'CSP restoration, turbine work, PV, bridge power',
  },
  {
    number: '04',
    title: 'Advanced Manufacturing',
    description:
      'Industrial fabrication, equipment installation, facility upgrades and precision field support.',
  },
]

const activeIndex = ref(0)
const slidesToShow = ref(3)
const cardsGrid = ref<HTMLElement | null>(null)

const isDragging = ref(false)
const dragOffset = ref(0)

let startX = 0
let currentX = 0
let startIndex = 0
let hasMoved = false
let activePointerId: number | null = null

const maxIndex = computed(() =>
  Math.max(0, items.length - slidesToShow.value),
)

const progressPercent = computed(
  () => ((activeIndex.value + 1) / (maxIndex.value + 1)) * 100,
)

const trackStyle = computed(() => ({
  width: `${(items.length / slidesToShow.value) * 100}%`,
  transform: `translate3d(calc(-${(activeIndex.value / items.length) * 100}% + ${dragOffset.value}px), 0, 0)`,
  transition: isDragging.value
    ? 'none'
    : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
}))

function updateSlidesToShow() {
  const width = window.innerWidth

  if (width < 768) {
    slidesToShow.value = 1
  } else if (width < 1024) {
    slidesToShow.value = 2
  } else {
    slidesToShow.value = 3
  }

  activeIndex.value = Math.min(activeIndex.value, maxIndex.value)
  dragOffset.value = 0
}

function onPointerDown(event: PointerEvent) {
  if (event.pointerType === 'mouse' && event.button !== 0) return
  if (activePointerId !== null) return

  activePointerId = event.pointerId

  startX = event.clientX
  currentX = event.clientX
  startIndex = activeIndex.value
  hasMoved = false

  isDragging.value = true

  cardsGrid.value?.setPointerCapture(event.pointerId)
}

function onPointerMove(event: PointerEvent) {
  if (!isDragging.value || event.pointerId !== activePointerId) return

  currentX = event.clientX

  const difference = currentX - startX

  if (Math.abs(difference) > 5) {
    hasMoved = true
  }

  if (!hasMoved) return

  let offset = difference

  if (
    (startIndex === 0 && difference > 0) ||
    (startIndex === maxIndex.value && difference < 0)
  ) {
    offset *= 0.25
  }

  dragOffset.value = offset
}

function onPointerUp(event: PointerEvent) {
  if (!isDragging.value || event.pointerId !== activePointerId) return

  const difference = currentX - startX

  const threshold = Math.max(
    45,
    (cardsGrid.value?.clientWidth ?? 300) * 0.12,
  )

  if (hasMoved) {
    if (difference < -threshold) {
      activeIndex.value = Math.min(startIndex + 1, maxIndex.value)
    } else if (difference > threshold) {
      activeIndex.value = Math.max(startIndex - 1, 0)
    }
  }

  isDragging.value = false
  dragOffset.value = 0
  activePointerId = null
  hasMoved = false
}

function onPointerCancel(event: PointerEvent) {
  if (event.pointerId !== activePointerId) return

  isDragging.value = false
  dragOffset.value = 0
  activePointerId = null
  hasMoved = false
}

onMounted(() => {
  updateSlidesToShow()

  window.addEventListener('resize', updateSlidesToShow, {
    passive: true,
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateSlidesToShow)
})
</script>

<template>
  <section class="reind-cards-section" aria-labelledby="about-reind-heading">
    <span class="watermark-text" aria-hidden="true">LIBERTY</span>

    <div class="container reind-inner" data-aos="fade-up" data-aos-duration="800">

      <p class="eyebrow">WHERE WE BUILD</p>

      <h2 id="about-reind-heading" class="section-heading">
        The Re-Industrialization Cycle,<br>
        From The Ground Up.
      </h2>

      <p class="section-subtitle">
        Hyperscale compute, launch pads and power plants are being built on
        schedules the industry has never seen. That is the work we are built for.
      </p>

      <!-- Draggable Slider -->
      <div class="slider-wrapper">

        <div ref="cardsGrid" class="cards-grid" :class="{ 'is-dragging': isDragging }" @pointerdown="onPointerDown"
          @pointermove="onPointerMove" @pointerup="onPointerUp" @pointercancel="onPointerCancel"
          @lostpointercapture="onPointerCancel">
          <div class="cards-track" :style="trackStyle">

            <div v-for="item in items" :key="item.number" class="reind-slide"
              :style="{ flex: `0 0 ${100 / items.length}%` }">
              <article class="reind-card">

                <div class="arti-top">
                  <span class="card-num">{{ item.number }}</span>

                  <img src="/common/poly-cap.png" alt="Poly Cap" class="arti-img" draggable="false" />
                </div>

                <h3 class="card-title">
                  {{ item.title }}
                </h3>

                <p class="card-description">
                  {{ item.description }}
                </p>

              </article>
            </div>

          </div>
        </div>

        <!-- Progress Indicator -->
        <div class="progress-track" aria-hidden="true">
          <span class="progress-fill" :style="{ width: `${progressPercent}%` }" />
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.arti-top {
  position: relative;
}

.arti-img {
  position: absolute;
  top: -12px;
  left: -6px;
  -webkit-user-drag: none;
}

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
}

.eyebrow {
  text-align: center;
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 26px;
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
  color: #767676;
  font-size: 18px;
  line-height: 1.6;
}

/* Slider */

.slider-wrapper {
  width: 100%;
  position: relative;
}

.cards-grid {
  width: 100%;
  overflow: hidden;
  padding: 10px 0 20px;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
}

.cards-grid.is-dragging {
  cursor: grabbing;
}

.cards-track {
  display: flex;
  align-items: stretch;
  will-change: transform;
}

.reind-slide {
  min-width: 0;
  padding-inline: 10px;
  box-sizing: border-box;
  display: flex;
}

.reind-card {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  background-color: var(--color-white);
  border: 1px solid #eef2f6;
  border-radius: 14px;
  padding: 28px 24px;
  box-shadow: 0 12px 36px rgba(8, 27, 51, 0.05);
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    transform 0.3s ease;
}

.reind-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 18px 44px rgba(8, 27, 51, 0.085);
}

.cards-grid.is-dragging .reind-card {
  pointer-events: none;
  transition: none;
}

/* Card content */

.card-num {
  display: block;
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 400;
  line-height: 1;
  margin-bottom: 14px;
}

.card-title {
  color: #000;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 400;
  margin-bottom: 8px;
}

.card-description {
  color: #767676;
  font-size: 16px;
  line-height: 1.55;
}

/* Progress */

.progress-track {
  position: relative;
  width: min(100%, 340px);
  height: 4px;
  margin: 28px auto 0;
  background-color: #e2e8f0;
  border-radius: 9999px;
  overflow: hidden;
}

.progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  background-color: var(--color-navy-900);
  border-radius: 9999px;
  transition: width 0.45s ease;
}

/* Tablet */

@media (max-width: 1023px) {
  .progress-track {
    width: min(100%, 260px);
  }
}

/* Mobile */

@media (max-width: 767px) {
  .reind-slide {
    padding-inline: 8px;
  }

  .cards-grid {
    padding-block: 8px 16px;
  }

  .reind-card {
    padding: 28px 24px;
  }

  .progress-track {
    width: min(100%, 180px);
  }
}

/* Large desktop */

@media (min-width: 768px) {
  .reind-cards-section {
    padding-block: 36px 88px;
  }
}

@media (min-width: 1600px) {
  .reind-cards-section {
    padding-block: 48px 108px;
  }

  .watermark-text {
    font-size: 11.5rem;
  }

  .eyebrow {
    font-size: 26px;
    margin-bottom: 14px;
  }

  .section-heading {
    font-size: 70px;
    margin-bottom: 16px;
  }

  .section-subtitle {
    max-width: 900px;
    font-size: 24px;
    margin-bottom: 52px;
  }

  .reind-slide {
    padding-inline: 14px;
  }

  .reind-card {
    padding: 36px 32px;
    border-radius: 18px;
  }

  .card-num {
    font-size: 48px;
    margin-bottom: 18px;
  }

  .card-title {
    font-size: 25px;
    margin-bottom: 10px;
  }

  .card-description {
    font-size: 20px;
  }

  .progress-track {
    width: 420px;
    margin-top: 36px;
  }
}

/* Extra large desktop */

@media (min-width: 2200px) {
  .reind-cards-section {
    padding-block: 64px 128px;
  }

  .watermark-text {
    font-size: 14rem;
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

  .reind-slide {
    padding-inline: 18px;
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

@media(max-width:991px) {
  .eyebrow {
    font-size: 18px;
  }
}

@media(max-width:575px) {
  .section-subtitle {
    font-size: 15px;
  }

  .card-title[data-v-105f739d] {
    font-size: 18px;
  }

  .card-description {
    font-size: 15px;
  }
}
</style>
