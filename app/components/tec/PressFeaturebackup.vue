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
    <div class="press-navy-backdrop" aria-hidden="true">
      <img src="/common/owners-swirl-watermark.webp" alt="" class="press-watermark">
    </div>

    <div class="container press-inner">
      <div class="press-header-grid" data-aos="fade-up" data-aos-duration="550">
        <h2 id="tec-press-heading" class="press-title">
          American Brothers<br>
          Buy Bankrupt $1B<br>
          Solar Plant.
        </h2>

        <div class="press-intro">
          <p class="press-paragraph">
            SOLC acquired Nevada's 110 MW Crescent Dunes solar thermal facility out of
            bankruptcy — betting big on turning a $1B power plant around with
            American industrial craftsmanship and owner-led execution.
          </p>

          <p class="press-paragraph">
            Featured on Fox News, Tonopah Energy Center (TEC) is restoring dependable,
            24/7 molten-salt baseload power for nearly 100,000 homes.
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
      </div>

      <a
        :href="foxNewsVideoUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="press-feature-media"
        aria-label="Watch the Fox News video on Tonopah Energy Center"
      >
        <img
          src="/TEC/news.webp"
          alt="Fox News digital video feature on SOLC's Tonopah Energy Center"
          class="press-feature-img"
          loading="lazy"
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
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-top: 72px;
  padding-bottom: 48px;
}

.press-navy-backdrop {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 240px;
  background-color: #113251;
  overflow: hidden;
  pointer-events: none;
}

.press-watermark {
  position: absolute;
  top: 0;
  left: 0;
  width: min(52vw, 560px);
  height: auto;
  opacity: 1;
  pointer-events: none;
  user-select: none;
}

.press-inner {
  position: relative;
  z-index: 1;
}

.press-header-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  margin-bottom: 44px;
}

.press-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 4.2vw, 3.25rem);
  font-weight: 400;
  line-height: 1.08;
}

.press-intro {
  padding-top: 0;
  margin-left: 0;
}

.press-paragraph {
  max-width: 520px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 13.5px;
  line-height: 1.65;
  margin-bottom: 16px;
}

.press-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  gap: 10px;
  margin-top: 10px;
  padding: 13px 28px;
  border-radius: 5px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12.5px;
  font-weight: 600;
  transition: color 0.3s ease;
}

.press-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: var(--color-red-700);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}

.press-cta:hover::before {
  transform: scaleX(1);
}

.press-cta-arrow {
  width: 11px;
  height: 10px;
  object-fit: contain;
}

.press-feature-media {
  position: relative;
  display: block;
  overflow: hidden;
  max-width: 860px;
  margin-inline: auto;
  border-radius: 18px;
  aspect-ratio: 16 / 9;
  box-shadow: 0 18px 60px rgba(7, 29, 47, 0.18);
}

.press-feature-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.press-feature-media:hover .press-feature-img {
  transform: scale(1.04);
}

.press-media-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(17, 50, 81, 0.32) 0%,
    rgba(17, 50, 81, 0.1) 50%,
    rgba(7, 29, 47, 0.35) 100%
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

.press-feature-media:hover .press-play-wrap {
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

.press-feature-media:hover .press-play-triangle {
  border-left-color: var(--color-red-700);
}

.press-media-caption {
  position: absolute;
  top: 14px;
  left: 16px;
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
  gap: 10px;
  max-width: 860px;
  margin: 20px auto 0;
}

.press-stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--color-navy-950) 0%, var(--color-navy-900) 100%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-top: 2px solid var(--color-red-600);
  box-shadow: 0 10px 24px rgba(7, 29, 47, 0.14);
}

.press-stat-value {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 400;
  line-height: 1.1;
}

.press-stat-label {
  color: rgba(255, 255, 255, 0.68);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

@media (min-width: 768px) {
  .press-section {
    padding-top: 84px;
    padding-bottom: 56px;
  }

  .press-navy-backdrop {
    bottom: 270px;
  }

  .press-header-grid {
    grid-template-columns: 1.2fr 1.1fr;
    gap: 48px;
    align-items: start;
    margin-bottom: 52px;
  }
}

@media (min-width: 1024px) {
  .press-intro {
    padding-top: 96px;
    margin-left: -60px;
  }

  .press-stats {
    grid-template-columns: repeat(4, 1fr);
    gap: 0;
    margin-top: 24px;
    border-radius: 16px;
    background: linear-gradient(135deg, var(--color-navy-950) 0%, var(--color-navy-900) 100%);
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 16px 36px rgba(7, 29, 47, 0.16);
    overflow: hidden;
  }

  .press-stat-item {
    padding: 22px 28px;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    border: 0;
    border-right: 1px solid rgba(255, 255, 255, 0.14);
  }

  .press-stat-item:last-child {
    border-right: 0;
  }

  .press-stat-value {
    font-size: 24px;
  }
}

@media (min-width: 1600px) {
  .press-section {
    padding-top: 104px;
    padding-bottom: 64px;
  }

  .press-navy-backdrop {
    bottom: 320px;
  }

  .press-watermark {
    width: 680px;
  }

  .press-header-grid {
    gap: 64px;
    margin-bottom: 64px;
  }

  .press-title {
    font-size: 64px;
  }

  .press-paragraph {
    max-width: 640px;
    font-size: 16px;
    margin-bottom: 20px;
  }

  .press-cta {
    padding: 15px 32px;
    font-size: 14.5px;
  }

  .press-feature-media,
  .press-stats {
    max-width: 1100px;
  }

  .press-feature-media {
    border-radius: 22px;
  }

  .press-stat-value {
    font-size: 28px;
  }
}
</style>
