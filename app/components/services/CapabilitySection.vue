<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

interface CapabilityItem {
  number: string
  titleLines: [string, string]
  summary: string
  points: string[]
}

const capabilities: CapabilityItem[] = [
  {
    number: '01',
    titleLines: ['Mechanical And', 'Process Piping'],
    summary:
      'Industrial mechanical scope from shop spool to final alignment. We install and maintain the code piping, rotating equipment, exchangers and tie-ins a facility lives on, backed by five certified shops that fabricate ahead of the field.',
    points: [
      'Code piping per ASME B31.1 and B31.3: carbon, stainless, Cu-Ni, HDPE butt fusion',
      'Hot taps, tie-ins, flushing ports, expansion tanks, misc. taps on live data halls',
      'Equipment setting through acceptance: millwright alignment, grout, anchor, tie-in',
      'Rotating equipment and turbine work: install, laser alignment, repair',
      'Heat exchanger retube, repair and hydro on your outage clock',
      'Controlled bolted-joint integrity: technical bolting and torquing with traceability',
      'Clean stainless tubing and UHP process tubing for fabs and launch',
    ],
  },
  {
    number: '02',
    titleLines: ['Structural Steel', '& PEMB Erection'],
    summary:
      'Ground-up structural steel packages, heavy pipe racks, and pre-engineered metal buildings self-performed by our ironworkers, riggers, and shop fabricators under one schedule.',
    points: [
      'Heavy structural steel, pipe racks, mezzanines, and industrial platforms',
      'Pre-engineered metal buildings (PEMB) for power, data, and manufacturing sites',
      'In-house steel and miscellaneous metals fabrication across five certified shops',
      'Engineered heavy lifting, multi-crane rigging, and precision placement',
      'AWS D1.1 structural welding, bolting inspection, and dimensional QA/QC',
      'Anchor bolt layout verification, baseplate grouting, and structural tie-ins',
    ],
  },
  {
    number: '03',
    titleLines: ['Civil, Fabrication', '& Turnarounds'],
    summary:
      'Schedule-critical foundations, off-site shop fabrication, 24/7 outage execution, and brownfield decommissioning delivered without third-party hand-off delays.',
    points: [
      'Deep compressor mats, turbine pedestals, pump pads, and containment civil',
      'Spool and skid modularization ahead of field mobilization to compress timelines',
      '600+ craft and owner-supervision teams on call 24/7 for surge and outage windows',
      'Live-plant tie-ins, debottlenecking, and facility utility expansions',
      'Permitted industrial decommissioning, demolition, and asset relocation',
      'Single-contract delivery from design-build through commissioning support',
    ],
  },
]

const trackRef = ref<HTMLElement | null>(null)
const stickyRef = ref<HTMLElement | null>(null)
const sliderRef = ref<HTMLElement | null>(null)

const scrollProgress = ref(0)

const total = capabilities.length

const segmentProgress = computed(
  () => scrollProgress.value * (total - 1),
)

const activeSlide = computed(() =>
  Math.min(total - 1, Math.round(segmentProgress.value)),
)

function isMobile() {
  return window.matchMedia('(max-width: 575px)').matches
}

function getCardStyle(index: number) {
  const seg = segmentProgress.value

  const enter =
    index === 0
      ? 1
      : Math.min(1, Math.max(0, seg - (index - 1)))

  const exit =
    index === total - 1
      ? 0
      : Math.min(1, Math.max(0, seg - index))

  const translateYPercent = (1 - enter) * 104
  const scale = 0.86 + 0.14 * enter - 0.14 * exit
  const opacity = 0.45 + 0.55 * enter - 0.55 * exit

  return {
    transform: `translate3d(0, ${translateYPercent}%, 0) scale(${scale.toFixed(4)})`,
    opacity: opacity.toFixed(4),
    zIndex: index + 1,
    pointerEvents: (enter > 0.5 && exit < 0.5 ? 'auto' : 'none') as
      | 'auto'
      | 'none',
  }
}

function getBarFillTransform(barIndex: number) {
  if (barIndex === 0) return 'scaleX(1)'

  const seg = segmentProgress.value
  const fill = Math.min(1, Math.max(0, seg - (barIndex - 1)))

  return `scaleX(${fill.toFixed(4)})`
}

let cachedSpan = 1
let cachedStickyTopPx = 40

function getStickyTopPx(stickyEl: HTMLElement) {
  const top = Number.parseFloat(getComputedStyle(stickyEl).top)
  return Number.isFinite(top) ? top : 40
}

function measureTrack() {
  if (!trackRef.value || !stickyRef.value) return
  cachedSpan = Math.max(1, trackRef.value.offsetHeight - stickyRef.value.offsetHeight)
  cachedStickyTopPx = getStickyTopPx(stickyRef.value)
}

function updateScroll() {
  // Mobile: use horizontal slider position instead of page scroll.
  if (isMobile()) {
    if (!sliderRef.value) return

    const slider = sliderRef.value
    const maxScroll = slider.scrollWidth - slider.clientWidth

    scrollProgress.value =
      maxScroll > 0 ? slider.scrollLeft / maxScroll : 0

    return
  }

  if (!trackRef.value || !stickyRef.value) {
    scrollProgress.value = 0
    return
  }

  const trackRect = trackRef.value.getBoundingClientRect()
  const raw = (cachedStickyTopPx - trackRect.top) / cachedSpan

  scrollProgress.value = Math.min(1, Math.max(0, raw))
}

function scrollToStep(index: number) {
  // Mobile: navigate horizontally to the selected card.
  if (isMobile()) {
    if (!sliderRef.value) return

    const slider = sliderRef.value

    slider.scrollTo({
      left: index * slider.clientWidth,
      behavior: 'smooth',
    })

    return
  }

  // Desktop/tablet: retain the original vertical scroll behavior.
  if (!trackRef.value || !stickyRef.value) return

  const trackTop =
    window.scrollY + trackRef.value.getBoundingClientRect().top

  const span = Math.max(
    1,
    trackRef.value.offsetHeight - stickyRef.value.offsetHeight,
  )

  const stickyTopPx = getStickyTopPx(stickyRef.value)
  const targetRatio = total > 1 ? index / (total - 1) : 0

  const targetY = trackTop - stickyTopPx + targetRatio * span

  window.scrollTo({
    top: Math.max(0, targetY),
    behavior: 'smooth',
  })
}

// Mobile: Previous / Next navigation.
function moveSlide(direction: 'prev' | 'next') {
  const nextIndex = Math.max(
    0,
    Math.min(
      total - 1,
      activeSlide.value + (direction === 'next' ? 1 : -1),
    ),
  )

  scrollToStep(nextIndex)
}

let rafId = 0

function onScrollOrResize() {
  if (rafId) return

  rafId = window.requestAnimationFrame(() => {
    rafId = 0
    updateScroll()
  })
}

function onSliderScroll() {
  if (!isMobile() || rafId) return

  rafId = window.requestAnimationFrame(() => {
    rafId = 0
    updateScroll()
  })
}

let resizeRafId = 0

function onResize() {
  if (resizeRafId) return
  resizeRafId = window.requestAnimationFrame(() => {
    resizeRafId = 0
    measureTrack()
    updateScroll()
  })
}

onMounted(() => {
  measureTrack()
  updateScroll()

  window.addEventListener('scroll', onScrollOrResize, {
    passive: true,
  })

  window.addEventListener('resize', onResize, {
    passive: true,
  })
})

onBeforeUnmount(() => {
  if (rafId) window.cancelAnimationFrame(rafId)
  if (resizeRafId) window.cancelAnimationFrame(resizeRafId)
  window.removeEventListener('scroll', onScrollOrResize)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <section class="capability-section" aria-labelledby="capability-heading">
    <span class="watermark-text" aria-hidden="true">SONS</span>

    <div class="container capability-inner">
      <div ref="trackRef" class="capability-scroll-track">
        <div ref="stickyRef" class="capability-sticky">

          <div class="capability-wrapper">

            <!-- Left Photo Card -->
            <div class="capability-media-card">
              <img src="/common/construction-plant-towers.avif" alt="Industrial process towers and piping"
                class="capability-bg-img">

              <div class="capability-media-overlay" aria-hidden="true" />

              <h2 id="capability-heading" class="capability-media-title">
                Our<br>
                Capability
              </h2>

              <div class="media-progress" role="group" aria-label="Capability progress">
                <button v-for="(item, index) in capabilities" :key="item.number" type="button" class="media-bar"
                  :aria-label="`Jump to ${item.number} ${item.titleLines.join(' ')}`" @click="scrollToStep(index)">
                  <span class="media-bar-fill" :style="{ transform: getBarFillTransform(index) }" />
                </button>
              </div>
            </div>

            <!-- Right Cards / Mobile Slider -->
            <div ref="sliderRef" class="capability-stack" @scroll.passive="onSliderScroll">
              <article v-for="(item, index) in capabilities" :key="item.number" class="capability-detail-card"
                :style="getCardStyle(index)">
                <div class="detail-header">
                  <span class="detail-num">
                    {{ item.number }}
                  </span>

                  <h3 class="detail-title">
                    {{ item.titleLines[0] }}<br>
                    {{ item.titleLines[1] }}
                  </h3>
                </div>

                <p class="detail-summary">
                  {{ item.summary }}
                </p>

                <ul class="detail-list">
                  <li v-for="point in item.points" :key="point" class="detail-item">
                    <img src="/common/checkmark.svg" alt="" aria-hidden="true" class="check-icon" width="14"
                      height="12">

                    <span>{{ point }}</span>
                  </li>
                </ul>
              </article>
            </div>

          </div>

          <!-- Mobile Navigation: Outside capability-wrapper -->
          <div class="mobile-slide-controls">
            <button type="button" class="slide-arrow" :disabled="activeSlide === 0" aria-label="Previous capability"
              @click="moveSlide('prev')">
              <span aria-hidden="true">&larr;</span>
            </button>

            <button type="button" class="slide-arrow" :disabled="activeSlide === total - 1" aria-label="Next capability"
              @click="moveSlide('next')">
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.capability-section {
  position: relative;
  overflow-x: clip;
  background-color: var(--color-white);
  padding-block: 32px 64px;
}

.watermark-text {
  position: absolute;
  top: 10px;
  left: -12px;
  font-family: var(--font-display);
  font-size: clamp(5rem, 11vw, 9.5rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  line-height: 0.9;
  color: var(--color-watermark);
  pointer-events: none;
  user-select: none;
}

.capability-inner {
  position: relative;
  z-index: 1;
}

.capability-scroll-track {
  --cap-media-h: 360px;
  --cap-stack-h: 500px;
  --cap-scroll-span: 760px;
  min-height: calc(var(--cap-media-h) + 18px + var(--cap-stack-h) + var(--cap-scroll-span));
}

.capability-sticky {
  position: sticky;
  top: min(76px,
      calc(100vh - var(--cap-media-h) - 18px - var(--cap-stack-h) - 16px));
}

.capability-wrapper {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
  max-width: 960px;
  margin-inline: auto;
}

.capability-media-card {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 16px;
  height: var(--cap-media-h);
  min-height: var(--cap-media-h);
  padding: 36px 32px 24px;
  background-color: #0e386d;
}

.capability-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.capability-media-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg,
      rgba(13, 56, 110, 0.88) 0%,
      rgba(13, 56, 110, 0.35) 60%,
      rgba(6, 20, 40, 0.65) 100%);
}

.capability-media-title {
  position: relative;
  z-index: 1;
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(1.85rem, 3vw, 2.4rem);
  font-weight: 400;
  line-height: 1.08;
}

.media-progress {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}

.media-bar {
  position: relative;
  width: 36px;
  height: 2px;
  padding: 0;
  border: 0;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.32);
  overflow: hidden;
  cursor: pointer;
}

.media-bar-fill {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: 9999px;
  background-color: var(--color-white);
  transform-origin: left center;
  will-change: transform;
}

.capability-stack {
  position: relative;
  height: var(--cap-stack-h);
  overflow: hidden;
  border-radius: 16px;
}

.capability-detail-card {
  position: absolute;
  inset: 0;
  height: 100%;
  background-color: #f7f8fa;
  border-radius: 16px;
  padding: 24px 20px;
  border: 1px solid #eef2f6;
  box-shadow: 0 -10px 28px rgba(7, 29, 47, 0.05);
  overflow-y: auto;
  transform: translate3d(0, 104%, 0) scale(0.86);
  opacity: 0.45;
  transform-origin: center center;
  will-change: transform, opacity;
}

.capability-detail-card:first-child {
  transform: translate3d(0, 0, 0) scale(1);
  opacity: 1;
  z-index: 1;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 18px;
}

.detail-num {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 46px;
  font-weight: 400;
  line-height: 0.95;
}

.detail-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 400;
  line-height: 1.18;
}

.detail-summary {
  color: #000;
  font-size: 12.5px;
  line-height: 1.58;
  margin-bottom: 20px;
}

.detail-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #64748b;
  font-size: 11.5px;
  line-height: 1.5;
}

.check-icon {
  flex-shrink: 0;
  width: 12px;
  height: 10px;
  margin-top: 3px;
  object-fit: contain;
}

/* Navigation hidden outside mobile */
.mobile-slide-controls {
  display: none;
}

/* TABLET + DESKTOP: ORIGINAL SCROLL ANIMATION */
@media (min-width: 768px) {
  .capability-scroll-track {
    --cap-card-h: 530px;
    --cap-scroll-span: 840px;
    min-height: calc(var(--cap-card-h) + var(--cap-scroll-span));
  }

  .capability-sticky {
    position: sticky;
    top: max(24px, calc((100vh - var(--cap-card-h)) / 2));
  }

  .capability-wrapper {
    grid-template-columns: 0.95fr 1.05fr;
    align-items: stretch;
    gap: 18px;
  }

  .capability-media-card {
    height: var(--cap-card-h);
    min-height: var(--cap-card-h);
    padding: 36px 32px 24px;
  }

  .capability-stack {
    position: relative;
    height: var(--cap-card-h);
    overflow: hidden;
    border-radius: 16px;
  }

  .capability-detail-card {
    position: absolute;
    inset: 0;
    height: 100%;
    padding: 32px;
    overflow: hidden;
    transform: translate3d(0, 104%, 0) scale(0.86);
    opacity: 0.45;
    transform-origin: center center;
    will-change: transform, opacity;
  }

  .capability-detail-card:first-child {
    transform: translate3d(0, 0, 0) scale(1);
    opacity: 1;
    z-index: 1;
  }
}

@media (min-width: 1024px) {
  .capability-scroll-track {
    --cap-card-h: 515px;
    --cap-scroll-span: 860px;
  }
}

@media (min-width: 1600px) {
  .capability-section {
    padding-block: 56px 96px;
  }

  .container {
    max-width: 1520px;
    padding-inline: 64px;
  }

  .capability-scroll-track {
    --cap-card-h: 740px;
    --cap-scroll-span: 980px;
  }

  .capability-wrapper {
    max-width: 1320px;
    gap: 26px;
  }

  .capability-media-card {
    padding: 48px 44px 32px;
    border-radius: 22px;
  }

  .capability-media-title {
    font-size: 48px;
  }

  .media-bar {
    width: 48px;
    height: 3px;
  }

  .capability-stack {
    border-radius: 22px;
  }

  .capability-detail-card {
    padding: 44px;
    border-radius: 22px;
  }

  .detail-header {
    gap: 24px;
    margin-bottom: 24px;
  }

  .detail-num {
    font-size: 100px;
  }

  .detail-title {
    font-size: 44px;
  }

  .detail-summary {
    font-size: 21px;
    margin-bottom: 26px;
  }

  .detail-list {
    gap: 13px;
  }

  .detail-item {
    font-size: 18px;
    gap: 12px;
  }

  .check-icon {
    width: 15px;
    height: 13px;
    margin-top: 4px;
  }
}

@media (min-width: 2200px) {
  .capability-section {
    padding-block: 72px 116px;
  }

  .container {
    max-width: 1840px;
    padding-inline: 80px;
  }

  .watermark-text {
    top: 56px;
    font-size: 13rem;
  }

  .capability-scroll-track {
    --cap-card-h: 720px;
    --cap-scroll-span: 1120px;
  }

  .capability-wrapper {
    max-width: 1680px;
    gap: 36px;
  }

  .capability-media-card {
    padding: 60px 56px 40px;
    border-radius: 26px;
  }

  .capability-media-title {
    font-size: 62px;
  }

  .media-bar {
    width: 60px;
    height: 3.5px;
  }

  .capability-stack {
    border-radius: 26px;
  }

  .capability-detail-card {
    padding: 56px;
    border-radius: 26px;
  }

  .detail-header {
    gap: 30px;
    margin-bottom: 30px;
  }

  .detail-num {
    font-size: 76px;
  }

  .detail-title {
    font-size: 34px;
  }

  .detail-summary {
    font-size: 19px;
    line-height: 1.62;
    margin-bottom: 32px;
  }

  .detail-list {
    gap: 16px;
  }

  .detail-item {
    font-size: 17.5px;
    gap: 14px;
  }

  .check-icon {
    width: 18px;
    height: 15px;
    margin-top: 5px;
  }
}

/* MOBILE: HORIZONTAL SLIDER, NO STICKY PINNING */
@media (max-width: 575px) {
  .capability-section {
    padding-block: 32px 48px;
  }

  .capability-scroll-track {
    min-height: 0;
  }

  .capability-sticky {
    position: relative;
    top: auto;
  }

  .capability-wrapper {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .capability-media-card {
    height: 240px;
    min-height: 240px;
    padding: 28px 24px 22px;
  }

  .capability-media-title {
    font-size: 45px;
  }

  .capability-stack {
    display: flex;
    flex-direction: row;
    position: relative;
    width: 100%;
    height: auto;
    overflow-x: auto;
    overflow-y: hidden;
    border-radius: 16px;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .capability-stack::-webkit-scrollbar {
    display: none;
  }

  .capability-detail-card {
    position: relative;
    inset: auto;
    flex: 0 0 100%;
    width: 100%;
    min-width: 100%;
    height: auto;
    min-height: 500px;
    padding: 28px 24px;
    overflow-y: visible;
    overflow-x: hidden;
    scroll-snap-align: start;
    scroll-snap-stop: always;
    transform: none !important;
    opacity: 1 !important;
    z-index: auto !important;
    pointer-events: auto !important;
    will-change: auto;
  }

  .capability-detail-card:first-child {
    transform: none !important;
    opacity: 1 !important;
    z-index: auto !important;
  }

  .detail-header {
    gap: 16px;
    margin-bottom: 20px;
  }

  .detail-num {
    font-size: 48px;
  }

  .detail-title {
    font-size: 22px;
  }

  .detail-summary {
    font-size: 13px;
    line-height: 1.6;
    margin-bottom: 22px;
  }

  .detail-list {
    gap: 12px;
  }

  .detail-item {
    font-size: 12px;
    line-height: 1.55;
    gap: 10px;
  }

  .check-icon {
    width: 12px;
    height: 10px;
    margin-top: 3px;
  }

  /* Navigation outside capability-wrapper */
  .mobile-slide-controls {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 10px;
    max-width: 960px;
    margin: 16px auto 0;
  }

  .slide-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: 1px solid var(--color-navy-900);
    border-radius: 50%;
    background: var(--color-navy-900);
    color: var(--color-white);
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
    transition:
      background-color 0.25s ease,
      color 0.25s ease,
      opacity 0.25s ease;
  }

  .slide-arrow:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  .slide-arrow:not(:disabled):active {
    background: transparent;
    color: var(--color-navy-900);
  }

  .media-progress {
    gap: 8px;
  }

  .media-bar {
    width: 40px;
    height: 3px;
  }

  .slide-arrow span {
    height: auto;
    display: block;
    margin-top: -7px;
  }
}

@media (max-width: 375px) {
  .capability-media-title {
    font-size: 37px;
  }

  .capability-detail-card {
    padding: 24px 20px;
  }

  .detail-title {
    font-size: 20px;
  }
}
</style>
