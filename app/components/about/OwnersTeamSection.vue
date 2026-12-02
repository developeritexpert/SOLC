<script setup lang="ts">
const teamMembers = [
  {
    name: 'Ross Rhett',
    image: '/aboutus_page/Rectangle%2056-010.png',
    alt: 'Ross Rhett portrait',
  },
  {
    name: 'Rowe Rhett',
    image: '/common/Rectangle%2056-015.png',
    alt: 'Rowe Rhett portrait',
  },
  {
    name: 'Richard Rhett',
    image: '/aboutus_page/Rectangle%2059-012.png',
    alt: 'Richard Rhett portrait',
  },
]
</script>

<template>
  <section class="owners-team-section" aria-labelledby="about-owners-heading">
    <img
      src="/common/Frame%202.png"
      alt=""
      aria-hidden="true"
      class="owners-watermark"
    >

    <div class="container owners-inner">
      <div class="owners-header-grid">
        <h2 id="about-owners-heading" class="owners-title">
          Owners Run Your<br>
          Work.
        </h2>

        <div class="owners-intro">
          <p class="owners-paragraph">
            We push our people to the edge of their performance and pay them with
            ownership. Superintendents, general foremen and managers who earn
            equity answer faster, push harder and protect your schedule like their
            own investment, because it is.
          </p>

          <p class="owners-paragraph">
            Behind them is a bench that has run refinery turnarounds for BP and
            Shell, launched Ford's Blue Oval campus with 350 people on site, and
            kept Nissan and GM lines running. 150+ years of combined field
            leadership in power, data, refining, steel and aerospace.
          </p>

          <NuxtLink to="/contact-us" class="owners-cta">
            Build with us
          </NuxtLink>
        </div>
      </div>

      <div class="team-grid">
        <article
          v-for="member in teamMembers"
          :key="member.name"
          class="team-card"
        >
          <img :src="member.image" :alt="member.alt" class="team-img">
          <div class="team-overlay" aria-hidden="true" />
          <p class="team-name">{{ member.name }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.owners-team-section {
  position: relative;
  overflow: hidden;
  background-color: #113251;
  padding-block: 80px 88px;
}

.owners-watermark {
  position: absolute;
  top: 0;
  left: 0;
  width: min(52vw, 560px);
  height: auto;
  opacity: 1;
  pointer-events: none;
  user-select: none;
}

.owners-inner {
  position: relative;
  z-index: 1;
}

.owners-header-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  margin-bottom: 52px;
}

.owners-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 4.2vw, 3.25rem);
  font-weight: 400;
  line-height: 1.08;
}

.owners-paragraph {
  max-width: 520px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 13px;
  line-height: 1.65;
  margin-bottom: 16px;
}

.owners-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 6px;
  padding: 12px 26px;
  border-radius: 5px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12px;
  font-weight: 600;
  transition: background-color 0.2s ease;
}

.owners-cta:hover {
  background-color: var(--color-red-700);
}

.team-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.team-card {
  position: relative;
  overflow: hidden;
  border-radius: 14px;
  aspect-ratio: 4 / 4.4;
  background-color: #0b2138;
}

.team-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

.team-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(6, 20, 40, 0) 58%,
    rgba(6, 20, 40, 0.82) 100%
  );
}

.team-name {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 18px;
  z-index: 1;
  text-align: center;
  color: var(--color-white);
  font-size: 14px;
  font-weight: 600;
}

@media (min-width: 768px) {
  .owners-header-grid {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 48px;
    align-items: start;
  }

  .team-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
  }
}
</style>
