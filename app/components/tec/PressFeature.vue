<script setup lang="ts">
const foxNewsArticleUrl =
  'https://www.foxnews.com/politics/american-brothers-buy-bankrupt-1b-obama-era-solar-plant-7m-bet-big-turning-around'
const foxNewsVideoUrl = 'https://www.foxnews.com/video/6409204050112'

const stats = [
  { label: 'Site Footprint', value: '1,670 Acres' },
  { label: 'Nameplate Capacity', value: '110 MW' },
  { label: 'Thermal Storage', value: '1,100 MWh' },
  { label: 'Location', value: 'Tonopah, NV' },
]
</script>

<template>
  <section class="press-section" aria-labelledby="tec-press-heading">
    <div class="container">
      <header class="press-section-header" data-aos="fade-up" data-aos-duration="550">
        <p class="section-eyebrow">
          <span class="eyebrow-dot" aria-hidden="true" />
          <span>IN THE NEWS</span>
        </p>
        <h2 id="tec-press-heading" class="section-title">
          The $1B, 110 MW Turnaround!
        </h2>
        <p class="section-subtitle">
          Inside SOLC's acquisition of Nevada's Crescent Dunes solar power plant.
        </p>
      </header>
    </div>

    <div class="container press-container">
      <div class="press-card" data-aos="fade-up" data-aos-duration="550">
        <div class="press-card-bg" aria-hidden="true">
          <img
            src="/common/bg-news1.webp"
            alt=""
            class="press-card-bg-img"
            width="918"
            height="516"
            decoding="async"
          >
          <div class="press-card-scrim" />
        </div>

        <div class="press-grid">
          <div class="press-copy">
            <h3 class="press-title">
              American Brothers Buy Bankrupt $1B Solar Plant &amp; Bet Big on Turning It Around!
            </h3>

            <span class="accent-bar" aria-hidden="true" />

            <p class="press-description">
              Watch and read the full Fox News story on SOLC acquiring the 110 MW
              Tonopah Energy Center out of bankruptcy and putting American industrial
              craftsmanship behind 24/7 molten-salt solar power.
            </p>

            <a
              :href="foxNewsArticleUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="press-cta"
            >
              <span>Watch &amp; Read on Fox News</span>
              <img
                src="/common/send-arrow.svg"
                alt=""
                aria-hidden="true"
                class="press-cta-arrow"
                width="12"
                height="11"
              >
            </a>
          </div>

          <a
            :href="foxNewsVideoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="press-media"
            aria-label="Watch the Fox News video on Tonopah Energy Center"
          >
            <img
              src="/TEC/news.webp"
              alt="Fox News digital video feature on SOLC's Tonopah Energy Center"
              class="press-img"
              width="720"
              height="405"
              decoding="async"
            >
            <div class="press-media-overlay" aria-hidden="true" />
            <span class="press-play-wrap" aria-hidden="true">
              <span class="press-play-triangle" />
            </span>
            <span class="press-media-caption">
              <span class="press-news-dot" aria-hidden="true" />
              <span>FOX NEWS FEATURE &middot; TONOPAH, NV</span>
            </span>
          </a>
        </div>
      </div>

      <div class="press-stats" data-aos="fade-up" data-aos-duration="550">
        <div v-for="stat in stats" :key="stat.label" class="press-stat-item">
          <span class="press-stat-value">{{ stat.value }}</span>
          <span class="press-stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.press-section {
  background-color: #f8fafc;
  border-top: 1px solid #eef2f6;
  border-bottom: 1px solid #eef2f6;
  padding-block: 64px 76px;
}

.press-container {
  width: 100%;
  max-width: 1640px;
  padding-inline: 16px;
}

.press-section-header {
  max-width: 820px;
  margin: 0 0 44px;
  text-align: left;
}

.section-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 2.4vw, 2rem);
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1.1;
  margin-bottom: 14px;
}

.eyebrow-dot {
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  background-color: var(--color-red-600);
  box-shadow: 0 0 0 5px rgba(255, 0, 0, 0.16);
}

.section-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(2.35rem, 4.8vw, 3.85rem);
  font-weight: 400;
  line-height: 1.05;
  margin-bottom: 14px;
}

.section-subtitle {
  color: var(--color-text-muted);
  font-size: 14.5px;
  line-height: 1.6;
}

.press-card {
  position: relative;
  overflow: hidden;
  border-radius: 22px;
  background-color: var(--color-navy-950);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 28px 68px rgba(7, 29, 47, 0.24);
  color: var(--color-white);
}

.press-card-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.press-card-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  opacity: 0.72;
}

.press-card-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    100deg,
    rgba(7, 29, 47, 0.9) 0%,
    rgba(7, 29, 47, 0.72) 52%,
    rgba(7, 29, 47, 0.45) 100%
  );
}

.press-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  align-items: center;
  padding: 28px 22px 30px;
}

.press-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(1.85rem, 3.2vw, 2.9rem);
  font-weight: 400;
  line-height: 1.12;
  margin-bottom: 20px;
}

.accent-bar {
  display: block;
  width: 40px;
  height: 2.5px;
  background-color: var(--color-red-600);
  margin-bottom: 20px;
}

.press-description {
  color: rgba(255, 255, 255, 0.86);
  font-size: clamp(16px, 1.35vw, 19px);
  line-height: 1.65;
  max-width: 640px;
  margin-bottom: 30px;
}

.press-cta {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 17px 30px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  box-shadow: 0 10px 26px rgba(255, 0, 0, 0.28);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.press-cta:hover {
  background-color: var(--color-red-700);
  transform: translateY(-2px);
}

.press-cta-arrow {
  width: 12px;
  height: 11px;
  object-fit: contain;
  transition: transform 0.2s ease;
}

.press-cta:hover .press-cta-arrow {
  transform: translate(2px, -2px);
}

.press-media {
  position: relative;
  display: block;
  width: 100%;
  overflow: hidden;
  border-radius: 16px;
  aspect-ratio: 16 / 9;
  max-height: 560px;
  background-color: var(--color-navy-900);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.42);
}

.press-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.press-media:hover .press-img {
  transform: scale(1.04);
}

.press-media-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(17, 50, 81, 0.36) 0%,
    rgba(17, 50, 81, 0.14) 50%,
    rgba(7, 29, 47, 0.38) 100%
  );
}

.press-play-wrap {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.press-media:hover .press-play-wrap {
  transform: translate(-50%, -50%) scale(1.12);
}

.press-play-triangle {
  width: 0;
  height: 0;
  margin-left: 4px;
  border-top: 16px solid transparent;
  border-bottom: 16px solid transparent;
  border-left: 28px solid var(--color-red-600);
  filter: drop-shadow(0 6px 16px rgba(0, 0, 0, 0.48));
  transition: border-left-color 0.2s ease;
}

.press-media:hover .press-play-triangle {
  border-left-color: var(--color-red-700);
}

.press-media-caption {
  position: absolute;
  top: 12px;
  left: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 9px;
  border-radius: 5px;
  background-color: rgba(7, 29, 47, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.06em;
}

.press-news-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background-color: var(--color-red-600);
  flex-shrink: 0;
  animation: press-dot-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes press-dot-pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.45;
    transform: scale(0.88);
  }
}

.press-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-top: 20px;
  border-radius: 18px;
  background: transparent;
  overflow: visible;
}

.press-stat-item {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 5px;
  padding: 22px 20px;
  border-radius: 14px;
  border-bottom: 1px solid #e2e8f0;
  transition: transform 0.25s ease;
}

.press-stat-item > * {
  position: relative;
  z-index: 1;
}

.press-stat-item::before {
  content: '';
  position: relative;
  z-index: 1;
  width: 20px;
  height: 2.5px;
  border-radius: 9999px;
  background-color: var(--color-red-600);
  margin-bottom: 4px;
  transition: width 0.25s ease;
}

.press-stat-item::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 92%;
  background: linear-gradient(
    to top,
    rgba(191, 219, 254, 0.5) 0%,
    rgba(219, 234, 254, 0.34) 45%,
    rgba(224, 242, 254, 0.14) 75%,
    rgba(255, 255, 255, 0) 100%
  );
  transform-origin: bottom center;
  transform: scaleY(0);
  opacity: 0;
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.25s ease;
  pointer-events: none;
  z-index: 0;
}

.press-stat-item:hover {
  transform: translateY(-2px);
}

.press-stat-item:hover::before {
  width: 32px;
}

.press-stat-item:hover::after {
  transform: scaleY(1);
  opacity: 1;
}

.press-stat-item:nth-child(odd) {
  border-right: 1px solid #e2e8f0;
}

.press-stat-item:nth-last-child(-n + 2) {
  border-bottom: 0;
}

.press-stat-value {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 400;
  letter-spacing: -0.015em;
  line-height: 1.1;
}

.press-stat-label {
  color: #64748b;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

@media (min-width: 1024px) {
  .press-section {
    padding-block: 80px 92px;
  }

  .press-container {
    padding-inline: 32px;
  }

  .press-section-header {
    margin-bottom: 48px;
  }

  .press-grid {
    grid-template-columns: 1fr 1.06fr;
    gap: 56px;
    padding: 44px 64px 38px;
  }

  .press-stats {
    grid-template-columns: repeat(4, 1fr);
    margin-top: 24px;
  }

  .press-stat-item {
    padding: 26px 28px;
    border-bottom: 0;
    border-right: 0;
  }

  .press-stat-item:nth-child(odd) {
    border-right: 0;
  }

  .press-stat-item:not(:last-child) {
    border-right: 1px solid;
    border-image: linear-gradient(
      to bottom,
      transparent 18%,
      #cbd5e1 50%,
      transparent 82%
    ) 1;
  }

  .press-stat-value {
    font-size: 30px;
  }
}

@media (min-width: 1600px) {
  .press-container {
    max-width: 1720px;
    padding-inline: 40px;
  }

  .press-section {
    padding-block: 96px 112px;
  }

  .press-grid {
    padding: 52px 80px 44px;
    gap: 80px;
  }

  .press-stat-item {
    padding: 30px 36px;
  }

  .press-stat-value {
    font-size: 34px;
  }
}
</style>
