<template>
  <section class="partner-banner-section" aria-label="Our partnership commitment">
    <div class="container">
      <div class="partner-card">
        <img
          src="/aboutus_page/partner-banner-offshore.avif"
          alt="Illuminated industrial offshore facility at dusk"
          class="partner-bg-img"
        >
        <div class="partner-overlay" aria-hidden="true" />

        <p class="partner-statement">
          We partner with clients to deliver reliable industrial services,
          exceptional workmanship, and safe, efficient solutions built to last.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.partner-banner-section {
  background-color: var(--color-white);
  padding-block: 16px 64px;
}

.partner-card {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  min-height: 300px;
  padding: 44px 32px;
  border-radius: 20px;
  background-color: #081e3a;
}

.partner-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.partner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(6, 20, 40, 0.85) 0%,
    rgba(6, 20, 40, 0.45) 55%,
    rgba(6, 20, 40, 0.25) 100%
  );
}

.partner-statement {
  position: relative;
  z-index: 1;
  max-width: 440px;
  color: var(--color-white);
  font-size: clamp(1.15rem, 2.1vw, 1.5rem);
  font-weight: 500;
  line-height: 1.48;
}

@media (min-width: 768px) {
  .partner-card {
    min-height: 360px;
    padding: 56px 56px;
  }
}

@media (min-width: 1600px) {
  .partner-banner-section {
    padding-block: 24px 80px;
  }

  .partner-card {
    min-height: 440px;
    padding: 72px;
    border-radius: 26px;
  }

  .partner-statement {
    max-width: 560px;
    font-size: 29px;
  }
}

@media (min-width: 2200px) {
  .partner-banner-section {
    padding-block: 32px 96px;
  }

  .partner-card {
    min-height: 540px;
    padding: 92px;
    border-radius: 32px;
  }

  .partner-statement {
    max-width: 680px;
    font-size: 36px;
  }
}
</style>
