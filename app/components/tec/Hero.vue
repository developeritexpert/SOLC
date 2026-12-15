<template>
  <section class="tec-hero" aria-labelledby="tec-hero-heading">
    <div class="hero-bg" aria-hidden="true">
      <img
        srcset="/TEC/TEC2_mobile.webp 768w, /TEC/TEC2_desktop.webp 1600w"
        sizes="100vw"
        src="/TEC/TEC2_desktop.webp"
        alt="Crescent Dunes central receiver tower and heliostat field at the Tonopah Energy Center, Nevada"
        class="hero-bg-img"
        width="1600"
        height="900"
        fetchpriority="high"
        decoding="sync"
      >
      <div class="hero-bg-overlay" />
    </div>

    <div class="container hero-container">
      <div class="hero-copy">
        <div class="hero-badge">
          <span>TONOPAH ENERGY CENTER</span>
          <span class="badge-dot" aria-hidden="true">•</span>
          <span>NEVADA</span>
        </div>

        <h1 id="tec-hero-heading" class="hero-title">
          Powering the<br>
          Future Through<br>
          Innovation
        </h1>
      </div>

      <p class="hero-statement">
        Sons of Liberty Energy, a wholly owned subsidiary of Sons of Liberty Construction,
        acquired a $1B, 110 MW utility-scale power plant — transforming Tonopah
        Energy Center (Crescent Dunes) into a powerhouse of American concentrated
        solar thermal generation!
      </p>
    </div>
  </section>
</template>

<style scoped>
.tec-hero {
  position: relative;
  overflow: hidden;
  background-color: var(--color-navy-950);
  padding-top: 136px;
  padding-bottom: 56px;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-color: var(--color-navy-950);
  overflow: hidden;
}

.hero-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  display: block;
}

.hero-bg-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg,
      rgba(7, 29, 47, 0.34) 0%,
      rgba(7, 29, 47, 0.42) 48%,
      rgba(7, 29, 47, 0.88) 82%,
      #071d2f 100%);
}

.hero-container {
  position: relative;
  z-index: 1;
}

.hero-copy {
  max-width: 680px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  margin-bottom: 20px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: transparent;
  color: rgba(255, 255, 255, 0.92);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.055em;
  white-space: nowrap;
}

.badge-dot {
  opacity: 0.85;
}

.hero-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 10.5vw, 4.1rem);
  font-weight: 400;
  line-height: 1.06;
  margin-bottom: 0;
}

.hero-statement {
  max-width: 680px;
  margin: 56px auto 0;
  text-align: center;
  color: rgba(255, 255, 255, 0.92);
  font-size: clamp(1rem, 1.75vw, 1.25rem);
  font-weight: 400;
  line-height: 1.55;
}

@media (min-width: 768px) {
  .hero-badge {
    gap: 8px;
    padding: 6px 14px;
    margin-bottom: 24px;
    font-size: 10px;
    letter-spacing: 0.07em;
  }

  .hero-title {
    font-size: clamp(2.85rem, 5vw, 4.1rem);
    line-height: 1.08;
  }
}

@media (min-width: 1024px) {
  .tec-hero {
    padding-top: 196px;
    padding-bottom: 84px;
  }

  .hero-statement {
    margin-top: 112px;
  }
}

@media (min-width: 1600px) {
  .tec-hero {
    padding-top: 226px;
    padding-bottom: 100px;
  }

  .hero-copy {
    max-width: 860px;
  }

  .hero-badge {
    padding: 8px 18px;
    font-size: 14px;
    margin-bottom: 28px;
  }

  .hero-title {
    font-size: 82px;
  }

  .hero-statement {
    max-width: 926px;
    margin-top: 132px;
    font-size: 32px;
  }
}

@media (min-width: 2200px) {
  .tec-hero {
    padding-top: 268px;
    padding-bottom: 120px;
  }

  .hero-copy {
    max-width: 1040px;
  }

  .hero-badge {
    padding: 10px 22px;
    font-size: 14px;
    margin-bottom: 34px;
  }

  .hero-title {
    font-size: 94px;
  }

  .hero-statement {
    max-width: 1020px;
    margin-top: 156px;
    font-size: 29px;
  }
}

@media(max-width:575px) {
  .tec-hero {
    padding-top: 120px;
    padding-bottom: 48px;
  }

  .hero-title {
    font-size: 44px;
  }

  .hero-statement {
    font-size: 16.5px;
    margin-top: 40px;
  }
}
</style>
