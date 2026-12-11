<script setup lang="ts">
interface ProjectSlide {
  id: string
  title: string
  meta: string[]
  image: string
  alt: string
}

const slides: ProjectSlide[] = [
  {
    id: 'nevada-night',
    title: 'Nevada',
    meta: ['#74110', 'Structural steel, process piping, turnaround', '24/7'],
    image: '/common/project-nevada-plant.webp',
    alt: 'Illuminated industrial processing plant at dusk',
  },
  {
    id: 'tennessee',
    title: 'Tennessee',
    meta: ['#83362', 'BC-18 steel, CMC-B piping, HC heavy', 'unlimited'],
    image: '/common/project-tennessee-plant.webp',
    alt: 'Industrial facility towers and structural steel in Tennessee',
  },
  {
    id: 'west-facility',
    title: 'Texas',
    meta: ['#91204', 'Turnkey civil, fabrication & plant expansion', 'on schedule'],
    image: '/common/project-texas-plant.webp',
    alt: 'Aerial view of industrial plant site and pipe racks',
  },
]

const slotOffsets = [-2, -1, 0, 1, 2] as const

const activeIndex = ref(1)

function getSlideAtOffset(offset: number) {
  const len = slides.length
  return slides[((activeIndex.value + offset) % len + len) % len]!
}

const visibleSlots = computed(() =>
  slotOffsets.map((offset) => ({
    offset,
    slide: getSlideAtOffset(offset),
  })),
)

const activeSlide = computed(() => getSlideAtOffset(0))

const stageRef = ref<HTMLElement | null>(null)
const centerCardRef = ref<HTMLElement | null>(null)

const dragOffset = ref(0)
const isDragging = ref(false)
const isAnimating = ref(false)
const stepPx = ref(420)
const magnetX = ref(0)
const magnetY = ref(0)

let isPointerDown = false
let activePointerId = -1
let dragStartX = 0
let dragStartY = 0
let hasDragged = false
let suppressClick = false
let settleTimer: number | undefined

const dragProgress = computed(() => {
  const step = Math.max(1, stepPx.value)
  return Math.max(-1.1, Math.min(1.1, dragOffset.value / step))
})

const trackStyle = computed(() => ({
  transform: `translate3d(${dragOffset.value}px, 0, 0)`,
  transition: isAnimating.value
    ? 'transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)'
    : 'none',
}))

const dragBadgeStyle = computed(() => {
  const shiftX = magnetX.value + dragOffset.value * 0.1
  const shiftY = magnetY.value
  const scale = isDragging.value ? 0.9 : 1
  return {
    transform: `translate(calc(-50% + ${shiftX.toFixed(1)}px), calc(-50% + ${shiftY.toFixed(1)}px)) scale(${scale})`,
  }
})

function measureStep() {
  const w = window.innerWidth
  const gap = w >= 2200 ? 16 : w >= 1600 ? 12 : w >= 768 ? 8 : -4
  if (centerCardRef.value) {
    stepPx.value = centerCardRef.value.offsetWidth + gap
    return
  }
  stepPx.value = w >= 768 ? 720 : Math.round(w * 0.66)
}

function getSlotCardStyle(slotOffset: number) {
  const eff = slotOffset + dragProgress.value
  const dist = Math.abs(eff)
  const scale = Math.max(0.8, 1 - Math.min(dist, 1.3) * 0.16)
  const translateY = Math.min(dist, 1.2) * 10
  const opacity = Math.max(0.45, 1 - Math.min(dist, 1.3) * 0.28)
  const zIndex = dist < 0.5 ? 3 : dist < 1.5 ? 2 : 1

  return {
    transform: `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
    opacity: opacity.toFixed(3),
    zIndex,
    transition: isAnimating.value
      ? 'transform 0.52s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1)'
      : 'none',
  }
}

function getSlotImageStyle(slotOffset: number) {
  const eff = slotOffset + dragProgress.value
  const shiftX = Math.max(-28, Math.min(28, -eff * 20))
  return {
    transform: `translate3d(${shiftX.toFixed(2)}px, 0, 0) scale(1.09)`,
    transition: isAnimating.value
      ? 'transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)'
      : 'none',
  }
}

function animateStep(direction: 'prev' | 'next', currentDrag = 0) {
  if (settleTimer) {
    window.clearTimeout(settleTimer)
  }

  measureStep()
  const step = stepPx.value
  isAnimating.value = false

  if (direction === 'next') {
    activeIndex.value = (activeIndex.value + 1) % slides.length
    dragOffset.value = currentDrag + step
  }
  else {
    activeIndex.value = (activeIndex.value - 1 + slides.length) % slides.length
    dragOffset.value = currentDrag - step
  }

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      isAnimating.value = true
      dragOffset.value = 0
      settleTimer = window.setTimeout(() => {
        isAnimating.value = false
      }, 530)
    })
  })
}

function springBack() {
  if (settleTimer) {
    window.clearTimeout(settleTimer)
  }
  isAnimating.value = true
  dragOffset.value = 0
  settleTimer = window.setTimeout(() => {
    isAnimating.value = false
  }, 420)
}

function handleSlotClick(offset: number) {
  if (suppressClick) return
  if (offset < 0) animateStep('prev', 0)
  else if (offset > 0) animateStep('next', 0)
}

function goNext() {
  if (suppressClick) return
  animateStep('next', 0)
}

function onPointerDown(event: PointerEvent) {
  const stage = stageRef.value
  if (!stage || (event.pointerType === 'mouse' && event.button !== 0)) return
  if (settleTimer) {
    window.clearTimeout(settleTimer)
  }
  measureStep()
  isPointerDown = true
  hasDragged = false
  isAnimating.value = false
  activePointerId = event.pointerId
  dragStartX = event.clientX
  dragStartY = event.clientY
}

function onPointerMove(event: PointerEvent) {
  const stage = stageRef.value
  if (!isPointerDown || !stage) return
  const deltaX = event.clientX - dragStartX
  const deltaY = event.clientY - dragStartY

  if (!hasDragged) {
    if (Math.abs(deltaX) <= 6 || Math.abs(deltaY) > Math.abs(deltaX)) return
    hasDragged = true
    isDragging.value = true
    magnetX.value = 0
    magnetY.value = 0
    if (!stage.hasPointerCapture(activePointerId)) {
      stage.setPointerCapture(activePointerId)
    }
  }

  const maxPull = stepPx.value * 0.9
  dragOffset.value = Math.max(-maxPull, Math.min(maxPull, deltaX))
}

function finishDrag(event?: PointerEvent) {
  const stage = stageRef.value
  if (!isPointerDown) return
  isPointerDown = false
  isDragging.value = false

  if (event && stage?.hasPointerCapture(event.pointerId)) {
    stage.releasePointerCapture(event.pointerId)
  }

  if (!hasDragged) return

  suppressClick = true
  window.setTimeout(() => {
    suppressClick = false
  }, 60)

  const threshold = window.innerWidth >= 768 ? 58 : 36
  const pulled = dragOffset.value

  if (pulled <= -threshold) {
    animateStep('next', pulled)
  }
  else if (pulled >= threshold) {
    animateStep('prev', pulled)
  }
  else {
    springBack()
  }
}

function onCenterMouseMove(event: MouseEvent) {
  if (isDragging.value || !centerCardRef.value) return
  const rect = centerCardRef.value.getBoundingClientRect()
  const dx = event.clientX - (rect.left + rect.width / 2)
  const dy = event.clientY - (rect.top + rect.height / 2)
  magnetX.value = Math.max(-28, Math.min(28, dx * 0.14))
  magnetY.value = Math.max(-22, Math.min(22, dy * 0.14))
}

function onCenterMouseLeave() {
  magnetX.value = 0
  magnetY.value = 0
}

onMounted(() => {
  measureStep()
  window.addEventListener('resize', measureStep, { passive: true })
})

onBeforeUnmount(() => {
  if (settleTimer) window.clearTimeout(settleTimer)
  window.removeEventListener('resize', measureStep)
})
</script>

<template>
  <section class="explore-projects" aria-labelledby="explore-projects-heading">
    <div class="container">

      <div class="exp-inner" data-aos="fade-up" data-aos-duration="800">
        <h2 id="explore-projects-heading" class="section-heading">
          Explore SOLC Projects
        </h2>
      </div>

    </div>

    <div class="exp-btm" data-aos="fade-up" data-aos-duration="800">
      <div ref="stageRef" class="carousel-stage" :class="{ 'is-dragging': isDragging }" @pointerdown="onPointerDown"
        @pointermove="onPointerMove" @pointerup="finishDrag" @pointercancel="finishDrag">
        <div class="carousel-track" :style="trackStyle">
          <div v-for="slot in visibleSlots" :key="`${slot.offset}-${slot.slide.id}`"
            :ref="(el) => { if (slot.offset === 0) centerCardRef = el as HTMLElement }" class="slide-card" :class="{
              'is-center': slot.offset === 0,
              'is-side': slot.offset === -1 || slot.offset === 1,
              'is-buffer': Math.abs(slot.offset) === 2,
            }" :style="getSlotCardStyle(slot.offset)" @click="handleSlotClick(slot.offset)"
            @mousemove="slot.offset === 0 ? onCenterMouseMove($event) : undefined"
            @mouseleave="slot.offset === 0 ? onCenterMouseLeave() : undefined">
            <img :src="slot.slide.image" :alt="slot.slide.alt" draggable="false" class="slide-img"
              loading="lazy" decoding="async" :style="getSlotImageStyle(slot.offset)">

            <button v-if="slot.offset === 0" type="button" class="drag-badge" :style="dragBadgeStyle"
              aria-label="Drag or click for next project slide" @click.stop="goNext">
              <span class="drag-pulse" aria-hidden="true" />
              <span class="drag-label">Drag</span>
            </button>
          </div>
        </div>
      </div>
    </div>



    <Transition name="caption-fade" mode="out-in">
      <div :key="activeSlide.id" class="slide-caption">
        <h3 class="slide-title">{{ activeSlide.title }}</h3>
        <p class="slide-meta">
          <template v-for="(item, idx) in activeSlide.meta" :key="item">
            <span v-if="idx > 0" class="meta-dot" aria-hidden="true">•</span>
            <span>{{ item }}</span>
          </template>
        </p>
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.explore-projects {
  background-color: linear-gradient(180deg, rgba(255, 0, 0, 0.02) 0%, rgba(255, 255, 255, 0.02) 100%);
  padding-block: 80px 96px;
  overflow: hidden;
}

.section-heading {
  text-align: center;
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.6vw, 2.85rem);
  font-weight: 400;
  margin-bottom: 44px;
}

.carousel-stage {
  display: flex;
  justify-content: center;
  overflow: hidden;
  width: 100%;
  padding-block: 12px 28px;
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
}

.carousel-stage.is-dragging {
  cursor: grabbing;
}

.carousel-track {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 0;
  width: max-content;
  will-change: transform;
}

.slide-card {
  position: relative;
  flex: 0 0 66vw;
  aspect-ratio: 16 / 10;
  margin-inline: -2px;
  overflow: hidden;
  border-radius: 16px;
  background-color: var(--color-navy-900);
  box-shadow: 0 0px 46px rgba(8, 27, 51, 0.15);
  transform-origin: center center;
  will-change: transform, opacity;
}

.slide-card.is-side {
  cursor: pointer;
}

.slide-card.is-buffer {
  pointer-events: none;
}

.slide-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  will-change: transform;
}

.drag-badge {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 54px;
  height: 54px;
  border: 0;
  border-radius: 9999px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 11px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: inherit;
  box-shadow: 0 10px 25px rgba(238, 29, 35, 0.38);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease, box-shadow 0.2s ease;
}

.drag-badge:hover {
  background-color: var(--color-red-700);
  box-shadow: 0 14px 34px rgba(238, 29, 35, 0.5);
}

.drag-label {
  position: relative;
  z-index: 1;
}

.drag-pulse {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  border: 1.5px solid rgba(255, 0, 0, 0.55);
  animation: drag-ring-pulse 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  pointer-events: none;
}

@keyframes drag-ring-pulse {
  0% {
    transform: scale(1);
    opacity: 0.7;
  }

  70%,
  100% {
    transform: scale(1.42);
    opacity: 0;
  }
}

.slide-caption {
  margin-top: 4px;
  text-align: center;
  padding-inline: 16px;
}

.caption-fade-enter-active,
.caption-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.caption-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.caption-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.slide-title {
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 400;
  margin-bottom: 6px;
}

.slide-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #5b6778;
  font-size: 12px;
}

.meta-dot {
  color: var(--color-red-600);
}

@media (min-width: 768px) {
  .carousel-track {
    gap: 8px;
  }

  .slide-card {
    flex: 0 0 min(54vw, 720px);
    margin-inline: 0;
  }

  .drag-badge {
    width: 68px;
    height: 68px;
    font-size: 12px;
  }
}

@media (min-width: 1600px) {
  .explore-projects {
    padding-block: 100px 116px;
  }

  .section-heading {
    font-size: 70px;
    margin-bottom: 56px;
  }

  .carousel-track {
    gap: 12px;
  }

  .slide-card {
    flex: 0 0 900px;
    border-radius: 20px;
  }

  .drag-badge {
    width: 82px;
    height: 82px;
    font-size: 14px;
  }

  .slide-title {
    font-size: 30px;
  }

  .slide-meta {
    font-size: 20px;
    gap: 10px;
  }
}

@media (min-width: 2200px) {
  .explore-projects {
    padding-block: 120px 136px;
  }

  .section-heading {
    font-size: 70px;
    margin-bottom: 68px;
  }

  .carousel-track {
    gap: 16px;
  }

  .slide-card {
    flex: 0 0 1100px;
    border-radius: 24px;
  }

  .drag-badge {
    width: 98px;
    height: 98px;
    font-size: 17px;
  }

  .slide-caption {
    margin-top: 16px;
  }

  .slide-title {
    font-size: 30px;
    margin-bottom: 10px;
  }

  .slide-meta {
    font-size: 18px;
    gap: 12px;
  }
}


@media(max-width:575px) {
  .section-heading {
    font-size: 50px;
    line-height: 1.2;
  }

  .slide-title {
    font-size: 25px;
  }

  .slide-meta {
    font-size: 15px;
  }

  .explore-projects {
    padding-bottom: 50px;
  }
}

@media(max-width:375px) {
  .section-heading {
    font-size: 30px;
  }

  .slide-meta {
    font-size: 13px;
    line-height: 1;
  }
}
</style>

