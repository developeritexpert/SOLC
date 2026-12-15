<script setup lang="ts">
const contractModels = [
  {
    number: '01',
    title: 'Prime Contract',
    copy: 'Ground-up industrial builds under one contract. We self-perform the critical path and manage every other trade.',
  },
  {
    number: '02',
    title: 'Trade Package',
    copy: 'The steel, piping, civil or electrical package under your GC or owner team. SOLC crews and supervises it, with electrical delivered through licensed partners.',
  },
  {
    number: '03',
    title: 'Surge & T&M',
    copy: 'Crews mobilized fast for outages, turnarounds and schedule recovery, billed time and material.',
  },
]
</script>

<template>
  <section class="accountability-banner-section" aria-labelledby="services-accountability-heading">
    <div class="container">
      <div class="banner-card">
        <div class="banner-top-meta">
          <span>HOW WE CONTRACT</span>
          <span>SONS OF LIBERTY CONSTRUCTION</span>
        </div>

        <div class="banner-grid" data-aos="fade-up" data-aos-duration="800">
          <div class="banner-left">
            <h2 id="services-accountability-heading" class="banner-heading">
              Three Ways To Put<br>
              Us To Work
            </h2>

            <a href="tel:+19019791563" class="banner-pill-btn">
              Phone: +1 901-979-1563
            </a>
          </div>

          <div class="banner-right">
            <div class="contract-cards-grid">
              <article v-for="card in contractModels" :key="card.number" class="contract-card">
                <span class="contract-num">{{ card.number }}</span>
                <h3 class="commitment-heading">{{ card.title }}</h3>
                <p class="commitment-copy">{{ card.copy }}</p>
              </article>
            </div>

            <p class="contract-types-note">
              Contract types: lump sum, GMP, cost-plus, design-build, CM at risk and T&amp;M.
            </p>
          </div>
        </div>

        <div class="banner-bottom-rule" aria-hidden="true" />
        <span class="banner-watermark" aria-hidden="true" data-aos="fade-right" data-aos-duration="800">OPERATING SINCE
          2024</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.accountability-banner-section {
  background-color: var(--color-white);
  padding-block: 16px 64px;
}

.banner-card {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  background-color: #113251;
  padding: 28px 28px 68px;
}

.banner-top-meta {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.78);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.banner-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  padding-block: 36px;
}

.banner-heading {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(1.55rem, 2.6vw, 2.05rem);
  font-weight: 400;
  line-height: 1.15;
  margin-bottom: 22px;
}

.banner-pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  flex-shrink: 0;
  padding: 10px 20px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.06);
  color: var(--color-white);
  font-size: 12px;
  font-weight: 500;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.banner-pill-btn:hover {
  background-color: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.5);
}

.banner-right {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.contract-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

.contract-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  padding: 18px 18px 20px;
}

.contract-num {
  display: block;
  color: #ef4444;
  font-family: var(--font-display);
  font-size: 13px;
  letter-spacing: 0.06em;
  margin-bottom: 6px;
}

.contract-types-note {
  color: rgba(255, 255, 255, 0.85);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}

.commitment-heading {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 400;
  margin-bottom: 8px;
}

.commitment-copy {
  max-width: 480px;
  color: rgba(255, 255, 255, 0.78);
  font-size: 13px;
  line-height: 1.6;
}

.banner-bottom-rule {
  position: relative;
  z-index: 1;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.14);
}

.banner-watermark {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 10px;
  text-align: center;
  font-size: clamp(1.1rem, 5.4vw, 5.2rem);
  font-weight: 800;
  letter-spacing: 0.02em;
  line-height: 0.9;
  color: rgba(255, 255, 255, 0.045);
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
}

@media (min-width: 768px) {
  .banner-card {
    padding: 32px 40px 80px;
  }

  .banner-grid {
    gap: 28px;
    padding-block: 36px;
  }

  .banner-left {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding-bottom: 24px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  }

  .banner-heading {
    margin-bottom: 0;
  }

  .contract-cards-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (min-width: 1200px) {
  .banner-card {
    padding: 36px 48px 84px;
  }

  .banner-grid {
    grid-template-columns: 285px minmax(0, 1fr);
    gap: 0;
    align-items: center;
    padding-block: 44px;
  }

  .banner-left {
    display: block;
    padding-bottom: 0;
    padding-right: 36px;
    border-bottom: 0;
    border-right: 1px solid rgba(255, 255, 255, 0.14);
  }

  .banner-heading {
    margin-bottom: 22px;
  }

  .banner-right {
    padding-left: 36px;
  }
}

@media (min-width: 1600px) {
  .accountability-banner-section {
    padding-block: 24px 80px;
  }

  .container {
    max-width: 1520px;
    padding-inline: 64px;
  }

  .banner-card {
    border-radius: 26px;
    padding: 40px 64px 126px;
  }

  .banner-top-meta {
    padding-bottom: 22px;
    font-size: 20px;
  }

  .banner-grid {
    grid-template-columns: 340px minmax(0, 1fr);
    padding-block: 56px;
  }

  .banner-left {
    padding-right: 48px;
  }

  .banner-heading {
    font-size: 40px;
    margin-bottom: 28px;
  }

  .banner-pill-btn {
    padding: 13px 26px;
    font-size: 16px;
  }

  .banner-right {
    gap: 28px;
    padding-left: 48px;
  }

  .commitment-heading {
    font-size: 22px;
    margin-bottom: 10px;
  }

  .commitment-copy {
    max-width: 640px;
    font-size: 14.5px;
  }

  .banner-watermark {
    bottom: -18px;
    font-size: 6.5rem;
  }
}

@media (min-width: 2200px) {
  .accountability-banner-section {
    padding-block: 32px 96px;
  }

  .container {
    max-width: 1840px;
    padding-inline: 80px;
  }

  .banner-card {
    border-radius: 32px;
    padding: 52px 84px 118px;
  }

  .banner-top-meta {
    padding-bottom: 26px;
    font-size: 14px;
  }

  .banner-grid {
    grid-template-columns: 420px minmax(0, 1fr);
    padding-block: 72px;
  }

  .banner-left {
    padding-right: 64px;
  }

  .banner-heading {
    font-size: 54px;
    margin-bottom: 36px;
  }

  .banner-pill-btn {
    padding: 16px 34px;
    font-size: 17.5px;
  }

  .banner-right {
    gap: 36px;
    padding-left: 64px;
  }

  .commitment-heading {
    font-size: 26px;
    margin-bottom: 12px;
  }

  .commitment-copy {
    max-width: 820px;
    font-size: 18.5px;
    line-height: 1.65;
  }

  .banner-watermark {
    bottom: -22px;
    font-size: 8.2rem;
  }
}

@media(max-width:991px) {
  .banner-watermark {
    bottom: 14px;
  }

  .accountability-banner-section {
    padding-bottom: 0;
  }
}

@media(max-width:575px) {
  .banner-top-meta {
    font-size: 12px;
  }

  .banner-heading {
    font-size: 35px;
    line-height: 1.2;
  }

  .commitment-heading {
    font-size: 24px;
  }

  .commitment-copy {
    font-size: 16px;
  }
}


@media(max-width:375px) {
  .banner-heading {
    font-size: 27px;
  }

  .banner-top-meta {
    font-size: 8px;
  }

  .commitment-heading {
    font-size: 20px;
    line-height: 1.1;
  }
}
</style>
