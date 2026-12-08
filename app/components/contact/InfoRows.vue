<template>
  <section class="info-rows-section" aria-label="Contact information">
    <span class="watermark-text" aria-hidden="true">SONS</span>

    <div class="container info-rows-inner" data-aos="fade-up" data-aos-duration="800">
      <div class="info-row">
        <span class="info-label">Address</span>
        <div class="info-value">
          1337 W 43rd St., Unit #1182<br>
          Houston, TX 77018
        </div>
      </div>

      <div class="info-row">
        <span class="info-label">Phone</span>
        <a href="tel:+19019791563" class="info-value info-link">
          +1 901-979-1563
        </a>
      </div>

      <div class="info-row">
        <span class="info-label">Email</span>
        <a href="mailto:info@solc.co" class="info-value info-link">
          info@solc.co
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.info-rows-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-block: 56px 40px;
}

.watermark-text {
  position: absolute;
  top: -12px;
  left: -12px;
  font-family: var(--font-display);
  font-size: clamp(5rem, 11vw, 9.5rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  line-height: 0.9;
  color: var(--color-watermark);
  pointer-events: none;
  user-select: none;
}

.info-rows-inner {
  position: relative;
  z-index: 1;
  max-width: 960px;
}

.info-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  padding-block: 28px;
  border-bottom: 1px solid #eef2f6;
}

.info-label {
  color: var(--color-navy-900);
  font-size: 13px;
  font-weight: 700;
}

.info-value {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 2.5vw, 1.95rem);
  font-weight: 400;
  line-height: 1.22;
}

.info-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (min-width: 768px) {
  .info-row {
    grid-template-columns: 260px 1fr;
    align-items: start;
    gap: 32px;
  }
}

@media (min-width: 1600px) {
  .watermark-text {
    font-size: 11.5rem;
  }

  .info-rows-inner {
    max-width: 1280px;
  }

  .info-row {
    grid-template-columns: 340px 1fr;
    gap: 44px;
    padding-block: 36px;
  }

  .info-label {
    font-size: 25px;
  }

  .info-value {
    font-size: 56px;
    line-height: 1.2;
  }
}

@media (min-width: 2200px) {
  .watermark-text {
    font-size: 14rem;
  }

  .info-rows-inner {
    max-width: 1600px;
  }

  .info-row {
    grid-template-columns: 420px 1fr;
    gap: 56px;
    padding-block: 44px;
  }

  .info-label {
    font-size: 19.5px;
  }

  .info-value {
    font-size: 48px;
  }
}

@media(max-width:575px) {
  .info-value {
    font-size: 26px;
  }

  .info-label {
    font-size: 17px;
  }

  .info-rows-section {
    padding-block: 20px;
  }
}
</style>
