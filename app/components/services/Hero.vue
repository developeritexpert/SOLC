<template>
  <section class="services-hero" aria-labelledby="services-hero-heading">
    <div class="hero-bg" aria-hidden="true">
      <img
        src="/service_page/services-hero-bg.webp"
        alt=""
        class="hero-bg-img"
      >
      <div class="hero-overlay" />
    </div>

    <div class="container hero-container">
      <div class="hero-copy">
        <span class="hero-eyebrow">OUR SERVICES</span>
        <h1 id="services-hero-heading" class="hero-title">
          Take The Whole Project,<br>
          Or The Scope That Is<br>
          Killing Your Schedule.
        </h1>
      </div>

      <p class="hero-subcopy">
        We hold the prime on ground-up industrial builds and work as a subcontractor
        on steel and piping packages just as readily. Lump sum, GMP, cost-plus,
        design-build, CM at risk, or T&amp;M for outage and surge work.
      </p>
    </div>

    <div class="hero-bottom-bar">
      <div class="container">
        <p class="hero-footnote">
          Mechanical and piping - Steel and PEMB - Civil and concrete - Fabrication -
          General contracting - Maintenance, surge and decommissioning
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-hero {
  position: relative;
  overflow: hidden;
  background-color: var(--color-navy-950);
  padding-top: 164px;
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
  object-position: center 35%;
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
  padding-bottom: 52px;
}

.hero-copy {
  max-width: 720px;
  margin-bottom: 72px;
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
  max-width: 690px;
  margin-inline: auto;
  text-align: center;
  color: rgba(255, 255, 255, 0.9);
  font-size: clamp(0.95rem, 1.55vw, 1.15rem);
  line-height: 1.6;
}

.hero-bottom-bar {
  position: relative;
  z-index: 1;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background-color: rgba(4, 15, 31, 0.8);
  padding-block: 16px;
}

.hero-footnote {
  text-align: center;
  color: rgba(255, 255, 255, 0.72);
  font-size: 11.5px;
}

@media (min-width: 1024px) {
  .services-hero {
    padding-top: 184px;
  }

  .hero-copy {
    margin-bottom: 92px;
  }
}

@media (min-width: 1600px) {
  .services-hero {
    padding-top: 210px;
  }

  .container {
    max-width: 1520px;
    padding-inline: 64px;
  }

  .hero-container {
    padding-bottom: 68px;
  }

  .hero-copy {
    max-width: 920px;
    margin-bottom: 108px;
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
    max-width: 860px;
    font-size: 21px;
  }

  .hero-bottom-bar {
    padding-block: 20px;
  }

  .hero-footnote {
    font-size: 14px;
  }
}

@media (min-width: 2200px) {
  .services-hero {
    padding-top: 250px;
  }

  .container {
    max-width: 1840px;
    padding-inline: 80px;
  }

  .hero-container {
    padding-bottom: 84px;
  }

  .hero-copy {
    max-width: 1120px;
    margin-bottom: 128px;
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
    max-width: 1040px;
    font-size: 25px;
    line-height: 1.58;
  }

  .hero-bottom-bar {
    padding-block: 24px;
  }

  .hero-footnote {
    font-size: 16.5px;
  }
}
</style>
