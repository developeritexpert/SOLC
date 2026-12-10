<script setup lang="ts">
const foxNewsUrl =
  'https://www.foxnews.com/politics/american-brothers-buy-bankrupt-1b-obama-era-solar-plant-7m-bet-big-turning-around'
</script>

<template>
  <section class="press-section" aria-labelledby="tec-press-heading">
    <div class="container">
      <div class="press-card" data-aos="fade-up" data-aos-duration="800">
        <div class="press-copy">
          <div class="press-badges">
            <span class="press-eyebrow">AS FEATURED ON FOX NEWS</span>
            <span class="press-stat-pill">$1B PLANT · 110 MW</span>
          </div>

          <h2 id="tec-press-heading" class="press-title">
            American Brothers Buy Bankrupt $1B Solar Plant &amp; Bet Big on Turning It Around!
          </h2>

          <p class="press-description">
            Read and watch the Fox News feature covering how SOLC acquired the 110 MW
            Tonopah Energy Center (Crescent Dunes) out of bankruptcy to restore reliable,
            American-operated baseload solar thermal power.
          </p>

          <a
            :href="foxNewsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="press-cta"
          >
            <span>Watch &amp; Read on Fox News</span>
            <img src="/common/send-arrow.svg" alt="" aria-hidden="true" class="press-cta-arrow" width="14" height="13">
          </a>
        </div>

        <a
          :href="foxNewsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="press-media"
          aria-label="Watch and read the Fox News feature on Tonopah Energy Center"
        >
          <img
            src="/TEC/tec-operations-field.avif"
            alt="Tonopah Energy Center 110 MW solar thermal plant featured on Fox News"
            class="press-img"
            loading="lazy"
          >
          <div class="press-media-overlay" aria-hidden="true" />
          <span class="press-play-badge" aria-hidden="true">
            <span class="press-play-triangle" />
          </span>
          <span class="press-source-tag">FOX NEWS FEATURE</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.press-section {
  background-color: var(--color-white);
  padding-bottom: 84px;
}

.press-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  align-items: center;
  border-radius: 20px;
  background: linear-gradient(135deg, #071d2f 0%, #0d2b45 100%);
  padding: 28px 24px;
  color: var(--color-white);
  box-shadow: 0 20px 50px rgba(7, 29, 47, 0.14);
}

.press-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.press-eyebrow {
  color: var(--color-red-600);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.press-stat-pill {
  padding: 4px 10px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  color: rgba(255, 255, 255, 0.92);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
}

.press-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 2.8vw, 2.25rem);
  font-weight: 400;
  line-height: 1.16;
  margin-bottom: 14px;
}

.press-description {
  color: rgba(255, 255, 255, 0.78);
  font-size: 15px;
  line-height: 1.65;
  margin-bottom: 24px;
}

.press-cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 22px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 14px;
  font-weight: 600;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.press-cta:hover {
  background-color: var(--color-red-700);
  transform: translateY(-1px);
}

.press-cta-arrow {
  width: 13px;
  height: 12px;
  object-fit: contain;
}

.press-media {
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: 14px;
  aspect-ratio: 16 / 10;
}

.press-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.press-media:hover .press-img {
  transform: scale(1.04);
}

.press-media-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(7, 29, 47, 0.15) 0%, rgba(7, 29, 47, 0.65) 100%);
}

.press-play-badge {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  border-radius: 9999px;
  background-color: var(--color-red-600);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.press-media:hover .press-play-badge {
  transform: translate(-50%, -50%) scale(1.07);
  background-color: var(--color-red-700);
}

.press-play-triangle {
  width: 0;
  height: 0;
  margin-left: 4px;
  border-top: 9px solid transparent;
  border-bottom: 9px solid transparent;
  border-left: 16px solid var(--color-white);
}

.press-source-tag {
  position: absolute;
  left: 16px;
  bottom: 14px;
  color: rgba(255, 255, 255, 0.92);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

@media (min-width: 1024px) {
  .press-section {
    padding-bottom: 108px;
  }

  .press-card {
    grid-template-columns: 1.15fr 0.85fr;
    gap: 48px;
    padding: 44px 48px;
  }
}

@media (min-width: 1600px) {
  .press-section {
    padding-bottom: 132px;
  }

  .press-card {
    padding: 52px 56px;
    gap: 64px;
  }
}
</style>
