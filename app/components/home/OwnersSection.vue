<template>
  <section id="owners" class="owners-section overflow-hidden" aria-labelledby="owners-heading">
    <!-- Decorative curved swirl graphic -->
    <img src="/common/owners-swirl-watermark.webp" alt="" aria-hidden="true" class="owners-watermark">

    <div class="container owners-inner">
      <!-- Top Row: Heading left, Circular SOLC Badge right -->
      <div class="owners-header-row" data-aos="fade-up" data-aos-duration="800">
        <h2 id="owners-heading" class="owners-title">
          Owners Run Your<br>
          Work.
        </h2>

        <div class="owners-badge" aria-hidden="true">
          <img src="/home_page/owners-badge-ring.avif" alt="" class="owners-badge-bg">
          <img src="/common/solc-logo.png" alt="Sons of Liberty Construction emblem" class="owners-emblem">
        </div>
      </div>

      <!-- Bottom Row: Copy + CTA left, Portrait right -->
      <div class="owners-grid" data-aos="fade-up" data-aos-duration="800">
        <div class="owners-copy">
          <div class="owners-divider" aria-hidden="true" />

          <p class="owners-paragraph">
            Sons of Liberty takes pride in our employees owning stock in our
            companies, giving them the same incentives for success as the
            founders. Decisions get made faster, problems get solved on site,
            and your schedule gets protected like an investment, because it is
            one.
          </p>

          <p class="owners-paragraph">
            Our leadership has run refinery turnarounds for major oil producers,
            launched a new EV and battery manufacturing campus with 500+ craft on
            site, and kept automotive assembly lines running for leading
            manufacturers. That adds up to 150+ years of combined field
            leadership across power, data centers, refining, steel and
            aerospace.
          </p>

          <NuxtLink to="/contact-us" class="owners-cta">
            Build with us
          </NuxtLink>
        </div>

        <div class="owners-media">
          <img src="/home_page/reindustrialization-plant.avif" alt="Industrial process plant and structural steel facility" class="owners-portrait" loading="lazy" decoding="async">
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.owners-section {
  position: relative;
  overflow: hidden;
  background-color: #113251;
  padding-top: 64px;
  padding-bottom: 16px;
}

.owners-section::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 110px;
  background-color: var(--color-white);
  z-index: 0;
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

.owners-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
}

.owners-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 4.2vw, 3.25rem);
  font-weight: 400;
  line-height: 1.08;
}

.owners-badge {
  position: relative;
  display: none;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 96px;
  height: 96px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.owners-badge-bg {
  position: absolute;
  inset: 8px;
  width: calc(100% - 16px);
  height: calc(100% - 16px);
  border-radius: 9999px;
  object-fit: cover;
}

.owners-emblem {
  position: relative;
  z-index: 1;
  width: 64px;
  height: auto;
  object-fit: contain;
}

.owners-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  align-items: end;
}

.owners-copy {
  padding-bottom: 0;
}

.owners-divider {
  width: 48px;
  height: 2px;
  background-color: rgba(255, 255, 255);
  margin-top: 28px;
  margin-bottom: 28px;
}

.owners-paragraph {
  max-width: 460px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 13.5px;
  line-height: 1.65;
  margin-bottom: 20px;
}

.owners-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  margin-top: 10px;
  padding: 13px 28px;
  border-radius: 5px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12.5px;
  font-weight: 600;
  transition: color 0.3s ease;
}

.owners-cta::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: var(--color-red-700);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}

.owners-cta:hover::before {
  transform: scaleX(1);
}

.owners-media {
  display: flex;
  justify-content: center;
}

.owners-portrait {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3.4;
  object-fit: cover;
  object-position: center top;
  border-radius: 14px;
}

@media (min-width: 1024px) {
  .owners-section {
    padding-top: 84px;
    padding-bottom: 0;
  }

  .owners-section::after {
    display: none;
  }

  .owners-header-row {
    margin-bottom: 12px;
  }

  .owners-badge {
    display: inline-flex;
    width: 112px;
    height: 112px;
    margin-right: 48px;
  }

  .owners-emblem {
    width: 74px;
  }

  .owners-grid {
    grid-template-columns: 1.1fr 0.9fr;
    gap: 48px;
  }

  .owners-copy {
    padding-bottom: 84px;
  }

  .owners-media {
    justify-content: flex-end;
  }

  .owners-portrait {
    width: min(100%, 420px);
    aspect-ratio: 4 / 4.65;
    border-radius: 14px 14px 0 0;
  }
}

@media (min-width: 1600px) {
  .owners-section {
    padding-top: 104px;
  }

  .owners-watermark {
    width: 680px;
  }

  .owners-title {
    font-size: 80px;
  }

  .owners-badge {
    width: 136px;
    height: 136px;
    margin-right: 56px;
  }

  .owners-emblem {
    width: 90px;
  }

  .owners-copy {
    padding-bottom: 104px;
  }

  .owners-paragraph {
    max-width: 560px;
    font-size: 20px;
    margin-bottom: 24px;
  }

  .owners-cta {
    padding: 16px 36px;
    font-size: 15px;
  }

  .owners-portrait {
    width: min(100%, 510px);
  }
}

@media (min-width: 2200px) {
  .owners-section {
    padding-top: 128px;
  }

  .owners-watermark {
    width: 820px;
  }

  .owners-title {
    font-size: 80px;
  }

  .owners-badge {
    width: 164px;
    height: 164px;
    margin-right: 72px;
  }

  .owners-emblem {
    width: 108px;
  }

  .owners-copy {
    padding-bottom: 128px;
  }

  .owners-divider {
    width: 64px;
    margin-block: 36px;
  }

  .owners-paragraph {
    max-width: 680px;
    font-size: 20px;
    margin-bottom: 28px;
  }

  .owners-cta {
    padding: 20px 44px;
    border-radius: 8px;
    font-size: 18px;
  }

  .owners-portrait {
    width: min(100%, 620px);
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;
  }
}

@media(max-width:1024px) {
  .owners-paragraph {
    max-width: 100%;
  }
}

@media(max-width:575px) {
  .owners-title {
    font-size: 50px;
  }

  .owners-paragraph {
    font-size: 17px;
  }

  .owners-section {
    padding-bottom: 0;
  }

  .owners-section::after {
    display: none;
  }
}

@media(max-width:375px) {
  .owners-title {
    font-size: 30px;
  }

  .owners-paragraph {
    font-size: 15px;
  }
}
</style>
