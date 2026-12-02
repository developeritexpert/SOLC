<template>
  <section class="accountability-banner-section" aria-labelledby="services-accountability-heading">
    <div class="container">
      <div class="banner-card">
        <div class="banner-top-meta">
          <span>WHY US?</span>
          <span>SONS OF LIBERTY CONSTRUCTION</span>
        </div>

        <div class="banner-grid">
          <div class="banner-left">
            <h2 id="services-accountability-heading" class="banner-heading">
              One Contract. One<br>
              Accountability<br>
              Chain.
            </h2>

            <a href="tel:+19019791563" class="banner-pill-btn">
              Phone: +1 901-979-1563
            </a>
          </div>

          <div class="banner-right">
            <div class="commitment-block">
              <h3 class="commitment-heading">Our Commitment To Safety</h3>
              <p class="commitment-copy">
                Our depth of habitual safety is a core value, not a box to be
                checked. Keeping personnel safe extends further than a zero
                incident report, we strive to enhance the overall safety of every
                facility we work in.
              </p>
            </div>

            <div class="commitment-block">
              <h3 class="commitment-heading">Our Commitment To Excellence</h3>
              <p class="commitment-copy">
                We provide a world class experience for our customers through
                decades of technical experience, radical ownership, extra-mile
                customer support, and fast responding adaptability to your needs.
              </p>
            </div>
          </div>
        </div>

        <div class="banner-bottom-rule" aria-hidden="true" />
        <span class="banner-watermark" aria-hidden="true">OPERATING SINCE 2000</span>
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
  padding: 10px 20px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.06);
  color: var(--color-white);
  font-size: 11.5px;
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
  gap: 28px;
}

.commitment-heading {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 400;
  margin-bottom: 8px;
}

.commitment-copy {
  max-width: 480px;
  color: rgba(255, 255, 255, 0.78);
  font-size: 12px;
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
  left: -10px;
  right: -10px;
  bottom: -14px;
  font-size: clamp(2.4rem, 7vw, 5.2rem);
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
    padding: 32px 48px 80px;
  }

  .banner-grid {
    grid-template-columns: 0.85fr 1.15fr;
    gap: 0;
    padding-block: 44px;
  }

  .banner-left {
    padding-right: 40px;
    border-right: 1px solid rgba(255, 255, 255, 0.14);
  }

  .banner-right {
    padding-left: 48px;
  }
}
</style>
