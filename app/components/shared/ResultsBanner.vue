<template>
  <section class="results-banner-section" aria-label="Reliable Services. Exceptional Results.">
    <div class="container">
      <div class="results-banner-card">
        <img
          src="/common/Rectangle%2045-010.png"
          alt=""
          aria-hidden="true"
          class="banner-bg-img"
        >
        <div class="banner-overlay" aria-hidden="true" />

        <h2 class="banner-title">
          RELIABLE SERVICES.<br>
          EXCEPTIONAL<br>
          <em>RESULTS.</em>
        </h2>

        <img
          src="/home_page/Vector%206.svg"
          alt=""
          aria-hidden="true"
          class="banner-sparkle"
          width="48"
          height="52"
        >
      </div>
    </div>
  </section>
</template>

<style scoped>
.results-banner-section {
  background-color: var(--color-navy-950);
  padding-top: 64px;
  padding-bottom: 84px;
}

.results-banner-card {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 290px;
  padding: 56px 28px;
  border-radius: 35px;
  background-color: var(--color-navy-900);
  text-align: center;
}

.banner-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
}

.banner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(17, 50, 81, 0.82), rgba(17, 50, 81, 0.82));
}

.banner-title {
  position: relative;
  z-index: 1;
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 4.4vw, 3.6rem);
  font-weight: 400;
  line-height: 1.08;
  text-transform: uppercase;
}

.banner-title em {
  font-style: italic;
}

.banner-sparkle {
  position: absolute;
  right: 28px;
  bottom: 24px;
  z-index: 1;
  width: 44px;
  height: auto;
  object-fit: contain;
  pointer-events: none;
}

@media (min-width: 768px) {
  .results-banner-card {
    min-height: 340px;
    padding: 72px 48px;
  }
}
</style>
