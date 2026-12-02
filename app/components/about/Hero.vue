<template>
  <section class="about-hero" aria-labelledby="about-hero-heading">
    <div class="hero-bg" aria-hidden="true">
      <img
        src="/aboutus_page/about-hero-bg.png"
        alt=""
        class="hero-bg-img"
      >
      <div class="hero-overlay" />
    </div>

    <div class="container hero-container">
      <div class="hero-copy">
        <span class="hero-eyebrow">ABOUT US</span>
        <h1 id="about-hero-heading" class="hero-title">
          Built on<br>
          Experience. Driven<br>
          by Reliability.
        </h1>
      </div>

      <p class="hero-subcopy">
        SOLC is a top-tier team that provides turn-key construction, maintenance,
        and decommissioning services for industrial sectors.
      </p>
    </div>
  </section>
</template>

<style scoped>
.about-hero {
  position: relative;
  overflow: hidden;
  background-color: var(--color-navy-950);
  padding-top: 164px;
  padding-bottom: 56px;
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
  object-position: center 28%;
  display: block;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(0deg, rgba(17, 50, 81, 0.15), rgba(17, 50, 81, 0.15)),
    linear-gradient(
      180deg,
      rgba(7, 29, 47, 0) 34.51%,
      #071d2f 70.45%,
      #071d2f 100%
    );
}

.hero-container {
  position: relative;
  z-index: 1;
}

.hero-copy {
  max-width: 680px;
  margin-bottom: 76px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  padding: 6px 16px;
  margin-bottom: 18px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(8px);
  color: rgba(255, 255, 255, 0.9);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.15rem, 4.5vw, 3.5rem);
  font-weight: 400;
  line-height: 1.09;
}

.hero-subcopy {
  max-width: 660px;
  margin-inline: auto;
  text-align: center;
  color: rgba(255, 255, 255, 0.92);
  font-size: clamp(0.95rem, 1.55vw, 1.15rem);
  line-height: 1.58;
}

@media (min-width: 1024px) {
  .about-hero {
    padding-top: 184px;
    padding-bottom: 64px;
  }

  .hero-copy {
    margin-bottom: 104px;
  }
}

@media (min-width: 1600px) {
  .about-hero {
    padding-top: 210px;
    padding-bottom: 80px;
  }

  .hero-copy {
    max-width: 860px;
    margin-bottom: 120px;
  }

  .hero-eyebrow {
    padding: 8px 20px;
    font-size: 12px;
    margin-bottom: 22px;
  }

  .hero-title {
    font-size: 68px;
  }

  .hero-subcopy {
    max-width: 820px;
    font-size: 21px;
  }
}

@media (min-width: 2200px) {
  .about-hero {
    padding-top: 250px;
    padding-bottom: 96px;
  }

  .hero-copy {
    max-width: 1040px;
    margin-bottom: 144px;
  }

  .hero-eyebrow {
    padding: 10px 24px;
    font-size: 14px;
    margin-bottom: 26px;
  }

  .hero-title {
    font-size: 84px;
  }

  .hero-subcopy {
    max-width: 980px;
    font-size: 25px;
  }
}
</style>
