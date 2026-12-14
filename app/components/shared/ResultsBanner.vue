<script setup lang="ts">
const bannerStats = [
  { value: '2,000+', label: 'Craft' },
  { value: '150+', label: 'Years of combined field leadership' },
  { value: '24/7', label: 'Operations when the schedule calls for it' },
  { value: '1M+', label: 'Hours worked safely' },
]
</script>

<template>
  <section class="results-banner-section" aria-label="Reliable Services. Exceptional Results.">
    <div class="container">
      <div class="results-banner-card">
        <img src="/common/results-banner-bg.avif" alt="" aria-hidden="true" class="banner-bg-img" loading="lazy" decoding="async">
        <div class="banner-overlay" aria-hidden="true" />

        <h2 class="banner-title" data-aos="fade-up" data-aos-duration="800">
          RELIABLE SERVICES.<br>
          EXCEPTIONAL<br>
          <em>RESULTS.</em>
        </h2>

        <img src="/common/results-sparkle.svg" alt="" aria-hidden="true" class="banner-sparkle" width="48" height="52">
      </div>

      <div class="banner-stats-strip" data-aos="fade-up" data-aos-duration="700">
        <div v-for="stat in bannerStats" :key="stat.label" class="banner-stat-item">
          <span class="banner-stat-value">{{ stat.value }}</span>
          <span class="banner-stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.results-banner-section {
  background-color: var(--color-navy-950);
  padding-top: 64px;
  padding-bottom: 84px;
}

.results-banner-card {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 290px;
  padding: 56px 28px;
  border-radius: 35px;
  background-color: var(--color-navy-900);
  text-align: center;
}

.banner-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
}

.banner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(17, 50, 81, 0.82), rgba(17, 50, 81, 0.82));
}

.banner-title {
  position: relative;
  z-index: 1;
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 4.4vw, 3.6rem);
  font-weight: 400;
  line-height: 1.08;
  text-transform: uppercase;
}

.banner-title em {
  font-style: italic;
}

.banner-sparkle {
  position: absolute;
  right: 28px;
  bottom: 24px;
  z-index: 1;
  width: 44px;
  height: auto;
  object-fit: contain;
  pointer-events: none;
}

.banner-stats-strip {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 20px;
  padding: 24px 20px;
  border-radius: 20px;
  background-color: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.banner-stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 4px;
}

.banner-stat-value {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 2.8vw, 2.25rem);
  font-weight: 400;
  line-height: 1.1;
}

.banner-stat-label {
  color: rgba(255, 255, 255, 0.78);
  font-size: 12px;
  line-height: 1.4;
}

@media (min-width: 768px) {
  .banner-stats-strip {
    grid-template-columns: repeat(4, 1fr);
    padding: 28px 32px;
  }

  .results-banner-card {
    min-height: 340px;
    padding: 72px 48px;
  }
}

@media (min-width: 1600px) {
  .results-banner-section {
    padding-top: 80px;
    padding-bottom: 100px;
  }

  .results-banner-card {
    min-height: 410px;
    padding: 88px 64px;
    border-radius: 40px;
  }

  .banner-title {
    font-size: 68px;
  }

  .banner-sparkle {
    right: 36px;
    bottom: 30px;
    width: 54px;
  }
}

@media (min-width: 2200px) {
  .results-banner-section {
    padding-top: 96px;
    padding-bottom: 120px;
  }

  .results-banner-card {
    min-height: 500px;
    padding: 108px 80px;
    border-radius: 48px;
  }

  .banner-title {
    font-size: 84px;
  }

  .banner-sparkle {
    right: 48px;
    bottom: 40px;
    width: 66px;
  }
}

@media(max-width:575px) {
  .banner-title {
    font-size: 50px;
    line-height: 1.2;
  }

  .banner-title br {
    display: block;
  }

  .results-banner-card {
    height: 450px;
  }

  .results-banner-section {
    padding-bottom: 50px;
  }
}

@media(max-width:375px) {
  .banner-title {
    font-size: 40px;
  }
}
</style>
