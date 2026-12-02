<script setup lang="ts">
interface ServiceDiscipline {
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
    image: '/common/Rectangle%2030-002.jpg',
    alt: 'Industrial construction plant towers and pipe racks',
  },
  {
    number: '02',
    title: 'Maintenance',
    summary:
      'Our proven expertise in full lifecycle asset maintenance and management services will ensure dependable run-time, decreased costs, and increased overall profitability for your assets.',
    image: '/service_page/Rectangle%2057-003.jpg',
    alt: 'Industrial rooftop mechanical ductwork and maintenance equipment',
  },
  {
    number: '03',
    title: 'Decommissioning',
    summary:
      "Our highly skilled professionals quickly and safely handle your toughest industrial demolition, whether you're relocating a plant or replacing aged assets, we'll see you through this process start to finish.",
    image: '/common/Rectangle%2032-004.png',
    alt: 'Industrial facility complex during decommissioning scope',
  },
  {
    number: '04',
    title: 'Electric Power',
    summary: 'Building the electric infrastructure that powers modern life',
    secondaryText:
      'SOLC has the expertise and capabilities to design and implement end-to-end solutions for the electric power sector.',
    image: '/common/Rectangle%2033-001.png',
    alt: 'Industrial power and process piping infrastructure',
    isFaded: true,
  },
]

const openIndex = ref(0)

function toggleItem(index: number) {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <section class="solutions-list-section" aria-labelledby="services-solutions-heading">
    <span class="watermark-text" aria-hidden="true">LIBERTY</span>

    <div class="container solutions-inner">
      <h2 id="services-solutions-heading" class="section-heading">
        Solutions We Provide
      </h2>

      <div class="disciplines-list">
        <article
          v-for="(item, index) in disciplines"
          :key="item.number"
          class="discipline-row"
          :class="{
            'is-open': openIndex === index,
            'is-faded': item.isFaded && openIndex !== index,
          }"
        >
          <button
            type="button"
            class="discipline-trigger"
            :aria-expanded="openIndex === index"
            @click="toggleItem(index)"
          >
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
                <img
                  src="/service_page/Vector.svg"
                  alt=""
                  aria-hidden="true"
                  class="check-icon"
                  width="12"
                  height="10"
                >
                <span>{{ bullet }}</span>
              </li>
            </ul>

            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.alt || item.title"
              class="discipline-img"
            >
          </div>

          <div
            v-if="item.isFaded && openIndex !== index"
            class="row-fade-overlay"
            aria-hidden="true"
          />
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
  max-width: 920px;
}

.section-heading {
  text-align: center;
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.4vw, 2.75rem);
  font-weight: 400;
  margin-bottom: 44px;
}

.disciplines-list {
  display: flex;
  flex-direction: column;
}

.discipline-row {
  position: relative;
  border-top: 1px solid #eef2f6;
  padding-block: 30px;
}

.discipline-row.is-faded {
  padding-bottom: 48px;
}

.discipline-trigger {
  width: 100%;
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 16px;
  align-items: start;
  text-align: left;
  border: 0;
  background: transparent;
  padding: 0;
}

.discipline-num {
  color: #f1f5f9;
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 4.2vw, 3.35rem);
  font-weight: 400;
  line-height: 0.95;
  transition: color 0.2s ease;
}

.discipline-row.is-open .discipline-num,
.discipline-trigger:hover .discipline-num {
  color: var(--color-navy-900);
}

.discipline-header-copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.discipline-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 400;
}

.discipline-summary {
  color: #334155;
  font-size: 12.5px;
  line-height: 1.6;
  max-width: 540px;
}

.discipline-secondary {
  margin-top: 10px;
  color: #94a3b8;
  font-size: 12px;
  line-height: 1.55;
  max-width: 540px;
}

.discipline-body {
  margin-top: 22px;
  padding-left: 0;
}

.bullets-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 9px 28px;
  margin-bottom: 28px;
}

.bullet-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #64748b;
  font-size: 11.5px;
}

.check-icon {
  flex-shrink: 0;
  width: 11px;
  height: 10px;
  object-fit: contain;
}

.discipline-img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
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
  margin-top: -12px;
}

.view-all-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 28px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12px;
  font-weight: 600;
  transition: background-color 0.2s ease;
}

.view-all-cta:hover {
  background-color: var(--color-red-700);
}

@media (min-width: 640px) {
  .bullets-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 768px) {
  .discipline-trigger {
    grid-template-columns: 240px 1fr;
  }

  .discipline-body {
    padding-left: 256px;
  }
}
</style>
