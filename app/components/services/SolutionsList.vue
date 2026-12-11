<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'

interface ServiceDiscipline {
  id: string
  number: string
  title: string
  summary: string
  secondaryText?: string
  bullets?: string[]
  image?: string
  alt?: string
  isFaded?: boolean
}

const disciplines: ServiceDiscipline[] = [
  {
    id: 'construction',
    number: '01',
    title: 'Construction',
    summary:
      "As a full-service industrial construction company with a handpicked top-tier workforce, we're built from the ground up to exceed your expectations in civil and mechanical construction.",
    bullets: [
      'Full EPC Services',
      'ASME & NBIC Code Stamps',
      'Constructability Assessments',
      'Heat Exchanger Services',
      'Project Management Services',
      'Pipe, Vessel & Structural Steel Fabrication',
      'Costing Reporting, Trending, & Forecasting',
      'Millwrights & Machinists',
      'Painting & Polycoatings',
      'Scaffolding & Insulation Crafts',
      'Fire Proofing Services',
      'Technical Bolting',
      'Civil Crafts & Surveying Services',
      'Specialty Welding Services',
      'Civil Crafts & Surveying Services',
      'Heavy Lifting & Rigging',
    ],
    image: '/common/construction-plant-towers.avif',
    alt: 'Industrial construction plant towers and pipe racks',
  },
  {
    id: 'maintenance',
    number: '02',
    title: 'Maintenance',
    summary:
      'Our proven expertise in full lifecycle asset maintenance and management services will ensure dependable run-time, decreased costs, and increased overall profitability for your assets.',
    image: '/service_page/maintenance-rooftop-ductwork.avif',
    alt: 'Industrial rooftop mechanical ductwork and maintenance equipment',
  },
  {
    id: 'decommissioning',
    number: '03',
    title: 'Decommissioning',
    summary:
      "Our highly skilled professionals quickly and safely handle your toughest industrial demolition, whether you're relocating a plant or replacing aged assets, we'll see you through this process start to finish.",
    image: '/common/decommissioning-complex.avif',
    alt: 'Industrial facility complex during decommissioning scope',
  },
  {
    id: 'electric-power',
    number: '04',
    title: 'Electric Power',
    summary: 'Building the electric infrastructure that powers modern life',
    secondaryText:
      'SOLC has the expertise and capabilities to design and implement end-to-end solutions for the electric power sector.',
    image: '/common/industrial-piping-hero.webp',
    alt: 'Industrial power and process piping infrastructure',
  },
  {
    id: 'underground-utility',
    number: '05',
    title: 'Underground Utility',
    summary:
      'Full-scope trenching, directional boring, duct banks, and subsurface piping installed safely beneath active industrial sites and congested corridors.',
    image: '/common/safety-piping-manifold.avif',
    alt: 'Industrial underground utility and process piping manifold',
  },
  {
    id: 'renewables',
    number: '06',
    title: 'Renewables',
    summary:
      'Self-performed structural, mechanical, and balance-of-plant construction for utility-scale solar, CSP restoration, turbine systems, and bridge power.',
    image: '/common/project-tennessee-plant.webp',
    alt: 'Industrial power and renewable energy generation structures',
  },
  {
    id: 'broadband',
    number: '07',
    title: 'Broadband',
    summary:
      'High-capacity fiber backbone construction, conduit placement, and data-campus connectivity engineered for hyperscale and regional network schedules.',
    image: '/common/project-nevada-plant.webp',
    alt: 'Industrial data campus and fiber infrastructure corridor at dusk',
  },
  {
    id: 'specialty',
    number: '08',
    title: 'Specialty',
    summary:
      'Rapid-response specialty fabrication, exotic alloy welding, and precision field execution for high-consequence scopes that demand code compliance.',
    image: '/common/excellence-safety-engineers.webp',
    alt: 'SOLC specialty craft engineers inspecting plant equipment',
  },
  {
    id: 'utility-performance-solutions',
    number: '09',
    title: 'Utility Performance Solutions',
    summary:
      'System upgrades, reliability engineering, and field optimization designed to cut downtime, lower operating losses, and extend critical asset life.',
    image: '/common/results-banner-bg.avif',
    alt: 'High-efficiency industrial facility operations and utility systems',
  },
  {
    id: 'engineering',
    number: '10',
    title: 'Engineering',
    summary:
      'Constructability-first civil, structural, and mechanical engineering integrated directly with our self-perform craft teams from design through handoff.',
    image: '/service_page/services-hero-bg.avif',
    alt: 'Engineered steel structures and piping systems in the field',
  },
  {
    id: 'concrete-solutions',
    number: '11',
    title: 'Concrete Solutions',
    summary:
      'Heavy industrial civil construction from deep mat foundations and equipment pads to structural slabs built on compressed project schedules.',
    image: '/common/project-texas-plant.webp',
    alt: 'Large-scale industrial site foundations and civil concrete works',
  },
]

const openIndex = ref(-1)
const centeredIndex = ref(-1)
const rowRefs = ref<(HTMLElement | null)[]>([])
const intersectingIndices = new Set<number>()
let centerObserver: IntersectionObserver | null = null

function setRowRef(el: Element | ComponentPublicInstance | null, index: number) {
  rowRefs.value[index] = el instanceof HTMLElement ? el : null
}

const route = useRoute()

onMounted(() => {
  centerObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const idx = rowRefs.value.indexOf(entry.target as HTMLElement)
        if (idx === -1) continue
        if (entry.isIntersecting) {
          intersectingIndices.add(idx)
        } else {
          intersectingIndices.delete(idx)
        }
      }

      if (intersectingIndices.size === 0) {
        centeredIndex.value = -1
        return
      }

      const viewportCenter = window.innerHeight / 2
      let bestIndex = -1
      let bestDist = Infinity
      for (const idx of intersectingIndices) {
        const el = rowRefs.value[idx]
        if (!el) continue
        const rect = el.getBoundingClientRect()
        const dist = Math.abs(rect.top + rect.height / 2 - viewportCenter)
        if (dist < bestDist) {
          bestDist = dist
          bestIndex = idx
        }
      }
      centeredIndex.value = bestIndex
    },
    {
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    },
  )

  for (const el of rowRefs.value) {
    if (el) centerObserver.observe(el)
  }

  if (route.hash) {
    window.setTimeout(() => scrollToDisciplineByHash(route.hash), 120)
  }
})

watch(
  () => route.hash,
  (newHash) => {
    if (newHash) {
      scrollToDisciplineByHash(newHash)
    }
  },
)

onBeforeUnmount(() => {
  centerObserver?.disconnect()
  centerObserver = null
  intersectingIndices.clear()
})

async function scrollToRow(index: number) {
  await nextTick()
  const rowEl = rowRefs.value[index]
  if (!rowEl) return

  const rect = rowEl.getBoundingClientRect()
  const vh = window.innerHeight
  const topPad = 88
  const targetY = Math.max(
    0,
    rect.height <= vh - topPad * 2
      ? window.scrollY + rect.top - (vh - rect.height) / 2
      : window.scrollY + rect.top - topPad,
  )

  const lenis = (window as Window & { __lenis?: { scrollTo: (y: number) => void } }).__lenis
  if (lenis) {
    lenis.scrollTo(targetY)
  } else {
    window.scrollTo({
      top: targetY,
      behavior: 'smooth',
    })
  }
}

function scrollToDisciplineByHash(hash: string) {
  const slug = hash.replace(/^#/, '')
  const index = disciplines.findIndex((item) => item.id === slug)
  if (index === -1) return

  openIndex.value = index
  scrollToRow(index)
}

async function toggleItem(index: number) {
  const nextIndex = openIndex.value === index ? -1 : index
  openIndex.value = nextIndex
  if (nextIndex === -1) return

  await scrollToRow(nextIndex)
}
</script>

<template>
  <section class="solutions-list-section" aria-labelledby="services-solutions-heading">
    <span class="watermark-text" aria-hidden="true">LIBERTY</span>

    <div class="container solutions-inner">
      <h2 id="services-solutions-heading" class="section-heading">
        Solutions We Provide
      </h2>

      <div class="disciplines-list" data-aos="fade-up" data-aos-duration="800">
        <article v-for="(item, index) in disciplines" :id="item.id" :key="item.number"
          :ref="(el) => setRowRef(el, index)" class="discipline-row" :class="{
            'is-open': openIndex === index,
            'is-centered': centeredIndex === index,
            'is-faded': item.isFaded && openIndex !== index,
          }">
          <button type="button" class="discipline-trigger" :aria-expanded="openIndex === index"
            @click="toggleItem(index)">
            <span class="discipline-num">{{ item.number }}</span>
            <span class="discipline-header-copy">
              <span class="discipline-title">{{ item.title }}</span>
              <span class="discipline-summary">{{ item.summary }}</span>
              <span v-if="item.secondaryText" class="discipline-secondary">
                {{ item.secondaryText }}
              </span>
            </span>
          </button>

          <div v-if="openIndex === index" class="discipline-body">
            <ul v-if="item.bullets?.length" class="bullets-grid">
              <li v-for="(bullet, bIndex) in item.bullets" :key="`${item.number}-${bIndex}`" class="bullet-item">
                <img src="/common/checkmark.svg" alt="" aria-hidden="true" class="check-icon" width="12" height="10">
                <span>{{ bullet }}</span>
              </li>
            </ul>

            <img v-if="item.image" :src="item.image" :alt="item.alt || item.title" class="discipline-img">
          </div>

          <div v-if="item.isFaded && openIndex !== index" class="row-fade-overlay" aria-hidden="true" />
        </article>
      </div>

      <div class="list-footer">
        <NuxtLink to="/contact-us" class="view-all-cta">
          Let's Discuss Your Project
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.solutions-list-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-block: 48px 56px;
}

.watermark-text {
  position: absolute;
  top: 260px;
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

.solutions-inner {
  position: relative;
  z-index: 1;
}

.section-heading {
  text-align: center;
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 4vw, 3.25rem);
  font-weight: 400;
  margin-bottom: 52px;
}

.disciplines-list {
  display: flex;
  flex-direction: column;
}

.discipline-row {
  position: relative;
  border-top: 1px solid #eef2f6;
  padding-block: 36px;
}

.discipline-row:last-child {
  border-bottom: 1px solid #eef2f6;
}

.discipline-row.is-faded {
  padding-bottom: 48px;
}

.discipline-trigger {
  width: 100%;
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 20px;
  align-items: start;
  text-align: left;
  border: 0;
  background: transparent;
  padding: 0;
}

.discipline-num {
  color: #e2e8f0;
  font-family: var(--font-display);
  font-size: clamp(2.75rem, 5vw, 4rem);
  font-weight: 400;
  line-height: 0.95;
  transition: color 0.2s ease;
}

.discipline-trigger:hover .discipline-num {
  color: #64748b;
}

.discipline-row.is-open .discipline-num,
.discipline-row.is-centered .discipline-num {
  color: var(--color-navy-900);
}

.discipline-header-copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.discipline-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 2vw, 1.65rem);
  font-weight: 400;
}

.discipline-summary {
  color: #000;
  font-size: 14.5px;
  line-height: 1.65;
  max-width: 720px;
}

.discipline-secondary {
  margin-top: 8px;
  color: #64748b;
  font-size: 13.5px;
  line-height: 1.6;
  max-width: 720px;
}

.discipline-body {
  margin-top: 26px;
  padding-left: 0;
}

.bullets-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px 36px;
  margin-bottom: 32px;
}

.bullet-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #475569;
  font-size: 13px;
}

.check-icon {
  flex-shrink: 0;
  width: 12px;
  height: 11px;
  object-fit: contain;
}

.discipline-img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 380px;
  object-fit: cover;
  border-radius: 16px;
}

.row-fade-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 75%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #ffffff 88%);
  pointer-events: none;
}

.list-footer {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  margin-top: 44px;
}

.view-all-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 15px 32px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 13px;
  font-weight: 600;

  position: relative;
  isolation: isolate;
  overflow: hidden;

  transition: color 0.3s ease;
}

.view-all-cta::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: var(--color-red-700);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}

.view-all-cta:hover::before {
  transform: scaleX(1);
}

@media (min-width: 640px) {
  .bullets-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 768px) {
  .discipline-trigger {
    grid-template-columns: 300px 1fr;
  }

  .discipline-body {
    padding-left: 320px;
  }
}

@media (min-width: 1024px) {
  .discipline-trigger {
    grid-template-columns: 360px 1fr;
  }

  .discipline-body {
    padding-left: 380px;
  }
}

@media (min-width: 1600px) {
  .solutions-list-section {
    padding-block: 64px 80px;
  }

  .container {
    max-width: 1520px;
    padding-inline: 64px;
  }

  .watermark-text {
    font-size: 11.5rem;
  }

  .section-heading {
    font-size: 82px;
    margin-bottom: 64px;
  }

  .discipline-row {
    padding-block: 44px;
  }

  .discipline-trigger {
    grid-template-columns: 440px 1fr;
  }

  .discipline-num {
    font-size: 94px;
  }

  .discipline-title {
    font-size: 45px;
  }

  .discipline-summary {
    max-width: 860px;
    font-size: 22px;
  }

  .discipline-secondary {
    max-width: 860px;
    font-size: 20px;
  }

  .discipline-body {
    margin-top: 32px;
    padding-left: 460px;
  }

  .bullet-item {
    font-size: 20px;
  }

  .check-icon {
    width: 15px;
    height: 13px;
  }

  .discipline-img {
    max-height: 460px;
    border-radius: 20px;
  }

  .view-all-cta {
    padding: 18px 40px;
    font-size: 15.5px;
  }
}

@media (min-width: 2200px) {
  .solutions-list-section {
    padding-block: 80px 96px;
  }

  .container {
    max-width: 1840px;
    padding-inline: 80px;
  }

  .watermark-text {
    font-size: 14rem;
  }

  .section-heading {
    font-size: 78px;
    margin-bottom: 76px;
  }

  .discipline-row {
    padding-block: 54px;
  }

  .discipline-trigger {
    grid-template-columns: 520px 1fr;
  }

  .discipline-num {
    font-size: 90px;
  }

  .discipline-title {
    font-size: 40px;
  }

  .discipline-summary {
    max-width: 1060px;
    font-size: 20.5px;
  }

  .discipline-secondary {
    max-width: 1060px;
    font-size: 19px;
  }

  .discipline-body {
    margin-top: 38px;
    padding-left: 540px;
  }

  .bullets-grid {
    gap: 16px 48px;
    margin-bottom: 40px;
  }

  .bullet-item {
    gap: 14px;
    font-size: 18.5px;
  }

  .check-icon {
    width: 18px;
    height: 16px;
  }

  .discipline-img {
    max-height: 540px;
    border-radius: 24px;
  }

  .view-all-cta {
    padding: 22px 48px;
    border-radius: 8px;
    font-size: 18.5px;
  }
}

@media(max-width:767px) {
  .solutions-list-section {
    padding-bottom: 0;
  }
}

@media(max-width:575px) {
  .section-heading {
    font-size: 48px;
    line-height: 1.2;
  }

  .discipline-num {
    font-size: 66px;
  }

  .discipline-title {
    font-size: 34px;
  }
}

@media(max-width:375px) {
  .discipline-trigger {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .discipline-num {
    font-size: 50px;
  }

  .discipline-title {
    font-size: 30px;
  }

  .discipline-row {
    padding-block: 26px;
  }
}
</style>
