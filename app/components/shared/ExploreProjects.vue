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
    image: '/common/project-nevada-plant.png',
    alt: 'Illuminated industrial processing plant at dusk',
  },
  {
    id: 'tennessee',
    title: 'Tennessee',
    meta: ['#83362', 'BC-18 steel, CMC-B piping, HC heavy', 'unlimited'],
    image: '/common/project-tennessee-plant.png',
    alt: 'Industrial facility towers and structural steel in Tennessee',
  },
  {
    id: 'west-facility',
    title: 'Texas',
    meta: ['#91204', 'Turnkey civil, fabrication & plant expansion', 'on schedule'],
    image: '/common/project-texas-plant.png',
    alt: 'Aerial view of industrial plant site and pipe racks',
  },
]

const activeIndex = ref(1)

const prevIndex = computed(() => (activeIndex.value - 1 + slides.length) % slides.length)
const nextIndex = computed(() => (activeIndex.value + 1) % slides.length)

const activeSlide = computed(() => slides[activeIndex.value]!)
const prevSlide = computed(() => slides[prevIndex.value]!)
const nextSlide = computed(() => slides[nextIndex.value]!)

const dragStartX = ref<number | null>(null)

function goPrev() {
  activeIndex.value = prevIndex.value
}

function goNext() {
  activeIndex.value = nextIndex.value
}

function onPointerDown(event: PointerEvent) {
  dragStartX.value = event.clientX
}

function onPointerUp(event: PointerEvent) {
  if (dragStartX.value === null) return
  const delta = event.clientX - dragStartX.value
  dragStartX.value = null
  if (Math.abs(delta) < 30) return
  if (delta > 0) {
    goPrev()
  }
  else {
    goNext()
  }
}
</script>

<template>
  <section class="explore-projects" aria-labelledby="explore-projects-heading">
    <div class="container">
      <h2 id="explore-projects-heading" class="section-heading">
        Explore SOLC Projects
      </h2>
    </div>

    <div
      class="carousel-stage"
      @pointerdown="onPointerDown"
      @pointerup="onPointerUp"
    >
      <!-- Left Peek Slide -->
      <button
        type="button"
        class="slide-card slide-side"
        :aria-label="`View ${prevSlide.title} project`"
        @click="goPrev"
      >
        <img :src="prevSlide.image" :alt="prevSlide.alt" class="slide-img">
      </button>

      <!-- Center Active Slide -->
      <div class="slide-center-wrap">
        <div class="slide-card slide-center">
          <img :src="activeSlide.image" :alt="activeSlide.alt" class="slide-img">
          <button
            type="button"
            class="drag-badge"
            aria-label="Next project slide"
            @click="goNext"
          >
            Drag
          </button>
        </div>

        <div class="slide-caption">
          <h3 class="slide-title">{{ activeSlide.title }}</h3>
          <p class="slide-meta">
            <template v-for="(item, idx) in activeSlide.meta" :key="item">
              <span v-if="idx > 0" class="meta-dot" aria-hidden="true">•</span>
              <span>{{ item }}</span>
            </template>
          </p>
        </div>
      </div>

      <!-- Right Peek Slide -->
      <button
        type="button"
        class="slide-card slide-side"
        :aria-label="`View ${nextSlide.title} project`"
        @click="goNext"
      >
        <img :src="nextSlide.image" :alt="nextSlide.alt" class="slide-img">
      </button>
    </div>
  </section>
</template>

<style scoped>
.explore-projects {
  background-color: var(--color-white);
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
  align-items: flex-start;
  justify-content: center;
  gap: 28px;
  user-select: none;
  touch-action: pan-y;
}

.slide-card {
  position: relative;
  border: 0;
  padding: 0;
  overflow: hidden;
  border-radius: 16px;
  background-color: var(--color-navy-900);
}

.slide-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.slide-side {
  display: none;
  flex: 0 0 28%;
  height: 280px;
  margin-top: 32px;
  opacity: 0.92;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.slide-side:hover {
  opacity: 1;
  transform: scale(1.015);
}

.slide-center-wrap {
  width: min(100% - 32px, 740px);
  flex-shrink: 0;
}

.slide-center {
  width: 100%;
  aspect-ratio: 16 / 10;
  box-shadow: 0 20px 50px rgba(8, 27, 51, 0.14);
}

.drag-badge {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 68px;
  height: 68px;
  border: 0;
  border-radius: 9999px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 25px rgba(238, 29, 35, 0.38);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.drag-badge:hover {
  background-color: var(--color-red-700);
  transform: translate(-50%, -50%) scale(1.06);
}

.slide-caption {
  margin-top: 20px;
  text-align: center;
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
  .slide-side {
    display: block;
  }

  .slide-center-wrap {
    width: min(56vw, 720px);
  }
}

@media (min-width: 1280px) {
  .slide-side {
    flex: 0 0 380px;
    height: 310px;
    margin-top: 38px;
  }

  .slide-center-wrap {
    width: 740px;
  }
}

@media (min-width: 1600px) {
  .explore-projects {
    padding-block: 100px 116px;
  }

  .section-heading {
    font-size: 56px;
    margin-bottom: 56px;
  }

  .carousel-stage {
    gap: 36px;
  }

  .slide-side {
    flex: 0 0 460px;
    height: 380px;
    margin-top: 46px;
    border-radius: 20px;
  }

  .slide-center-wrap {
    width: 920px;
  }

  .slide-center {
    border-radius: 20px;
  }

  .drag-badge {
    width: 82px;
    height: 82px;
    font-size: 14px;
  }

  .slide-title {
    font-size: 24px;
  }

  .slide-meta {
    font-size: 14.5px;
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

  .carousel-stage {
    gap: 44px;
  }

  .slide-side {
    flex: 0 0 580px;
    height: 460px;
    margin-top: 56px;
    border-radius: 24px;
  }

  .slide-center-wrap {
    width: 1140px;
  }

  .slide-center {
    border-radius: 24px;
  }

  .drag-badge {
    width: 98px;
    height: 98px;
    font-size: 17px;
  }

  .slide-caption {
    margin-top: 28px;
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
</style>
