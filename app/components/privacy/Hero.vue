<template>
  <section class="privacy-hero" aria-labelledby="privacy-hero-heading">
    <div class="hero-bg" aria-hidden="true">
      <img src="/privacy_page/privacy-hero-bg.avif" alt="" class="hero-bg-img" fetchpriority="high" decoding="sync">
      <div class="hero-overlay" />
    </div>

    <div class="container hero-container">
      <h1 id="privacy-hero-heading" class="hero-title">Privacy Policy</h1>
    </div>
  </section>
</template>

<style scoped>
.privacy-hero {
  position: relative;
  overflow: hidden;
  background-color: var(--color-navy-950);
  padding-top: 184px;
  padding-bottom: 92px;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-color: var(--color-navy-950);
}

.hero-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 52%;
  display: block;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(0deg, rgba(17, 50, 81, 0.15), rgba(17, 50, 81, 0.15)),
    linear-gradient(180deg,
      rgba(7, 29, 47, 0) 34.51%,
      #071d2f 75.45%,
      #071d2f 50%);
}

.hero-container {
  position: relative;
  z-index: 1;
}

.hero-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.15rem, 4.5vw, 3.35rem);
  font-weight: 400;
  line-height: 1.1;
}

@media (min-width: 1024px) {
  .privacy-hero {
    padding-top: 204px;
    padding-bottom: 104px;
  }
}

@media (min-width: 1600px) {
  .privacy-hero {
    padding-top: 230px;
    padding-bottom: 120px;
  }

  .hero-title {
    font-size: 78px;
  }
}

@media (min-width: 2200px) {
  .privacy-hero {
    padding-top: 270px;
    padding-bottom: 140px;
  }

  .hero-title {
    font-size: 82px;
  }
}

@media(max-width:575px) {
  .hero-title {
    font-size: 45px;
  }
}
</style>
