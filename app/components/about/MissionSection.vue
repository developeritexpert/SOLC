<template>
  <section class="mission-section" aria-labelledby="about-mission-heading">
    <span class="watermark-text" aria-hidden="true">SONS</span>

    <div class="container mission-inner">
      <p id="about-mission-heading" class="eyebrow">OUR MISSION</p>

      <p class="statement">
        SOLC is more than a service provider, we're your trusted partner that
        is committed to delivering excellence in every aspect of construction. We
        are dedicated to fully understanding your needs and exceeding expectations.
      </p>
    </div>
  </section>
</template>

<style scoped>
.mission-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-block: 84px 64px;
}

.watermark-text {
  position: absolute;
  top: -14px;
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

.mission-inner {
  position: relative;
  z-index: 1;
  max-width: 780px;
  text-align: center;
}

.eyebrow {
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.statement {
  color: #162032;
  font-size: clamp(1.2rem, 2.2vw, 1.55rem);
  font-weight: 400;
  line-height: 1.52;
}

@media (min-width: 1600px) {
  .mission-section {
    padding-block: 104px 80px;
  }

  .watermark-text {
    font-size: 11.5rem;
  }

  .mission-inner {
    max-width: 1020px;
  }

  .eyebrow {
    font-size: 16px;
    margin-bottom: 20px;
  }

  .statement {
    font-size: 30px;
  }
}

@media (min-width: 2200px) {
  .mission-section {
    padding-block: 128px 96px;
  }

  .watermark-text {
    font-size: 14rem;
  }

  .mission-inner {
    max-width: 1260px;
  }

  .eyebrow {
    font-size: 19px;
    margin-bottom: 24px;
  }

  .statement {
    font-size: 37px;
  }
}

@media(max-width:575px) {
  .statement {
    font-size: 24px;
  }
}
</style>
