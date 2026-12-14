<template>
  <section class="owners-team-section" aria-labelledby="about-owners-heading">
    <div class="owners-navy-backdrop" aria-hidden="true">
      <img src="/common/owners-swirl-watermark.png" alt="" class="owners-watermark">
    </div>

    <div class="container owners-inner">
      <div class="owners-header-grid" data-aos="fade-up" data-aos-duration="800">
        <h2 id="about-owners-heading" class="owners-title">
          Owners Run Your<br>
          Work.
        </h2>

        <div class="owners-intro">
          <p class="owners-paragraph">
            We push our people to the edge of their performance and pay them with
            ownership. Superintendents, general foremen and managers who earn
            equity answer faster, push harder and protect your schedule like their
            own investment, because it is.
          </p>

          <p class="owners-paragraph">
            Behind them is a bench that has run refinery turnarounds for BP and
            Shell, launched Ford's Blue Oval campus with 350 people on site, and
            kept Nissan and GM lines running. 150+ years of combined field
            leadership in power, data, refining, steel and aerospace.
          </p>

          <NuxtLink to="/contact-us" class="owners-cta">
            Build with us
          </NuxtLink>
        </div>
      </div>

      <div class="owners-feature-media">
        <img src="/aboutus_page/owners-field-leadership.webp" alt="SOLC crew and pipe fabrication at industrial facility"
          class="owners-feature-img" loading="lazy" decoding="async">
      </div>
    </div>
  </section>
</template>

<style scoped>
.owners-team-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-top: 56px;
  padding-bottom: 24px;
}

.owners-navy-backdrop {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 120px;
  background-color: #113251;
  overflow: hidden;
  pointer-events: none;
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

.owners-header-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  margin-bottom: 36px;
}

.owners-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 4.2vw, 3.25rem);
  font-weight: 400;
  line-height: 1.08;
}

.owners-paragraph {
  max-width: 520px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 13px;
  line-height: 1.65;
  margin-bottom: 16px;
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

.owners-feature-media {
  max-width: 820px;
  margin-inline: auto;
}

.owners-feature-img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: center 22%;
  border-radius: 18px;
  box-shadow: 0 8px 60px rgba(7, 29, 47, 0.14);
}

.owners-intro {
  padding-top: 0;
  margin-left: 0;
}

@media (min-width: 768px) {
  .owners-team-section {
    padding-top: 64px;
    padding-bottom: 32px;
  }

  .owners-navy-backdrop {
    bottom: 150px;
  }

  .owners-header-grid {
    grid-template-columns: 1fr 1.25fr;
    gap: 28px;
    align-items: start;
  }

  .owners-intro {
    padding-top: 52px;
  }
}

@media (min-width: 1600px) {
  .owners-team-section {
    padding-top: 80px;
    padding-bottom: 40px;
  }

  .owners-navy-backdrop {
    bottom: 185px;
  }

  .owners-watermark {
    width: 680px;
  }

  .owners-header-grid {
    gap: 40px;
    margin-bottom: 44px;
  }

  .owners-intro {
    padding-top: 72px;
  }

  .owners-title {
    font-size: 80px;
  }

  .owners-paragraph {
    max-width: 1200px;
    font-size: 20px;
    margin-bottom: 20px;
  }

  .owners-cta {
    padding: 15px 32px;
    font-size: 14.5px;
  }

  .owners-feature-media {
    max-width: 1200px;
  }

  .owners-feature-img {
    border-radius: 22px;
  }
}

@media (min-width: 2200px) {
  .owners-team-section {
    padding-top: 96px;
    padding-bottom: 48px;
  }

  .owners-navy-backdrop {
    bottom: 230px;
  }

  .owners-watermark {
    width: 820px;
  }

  .owners-header-grid {
    gap: 80px;
    margin-bottom: 56px;
  }

  .owners-title {
    font-size: 80px;
  }

  .owners-paragraph {
    max-width: 780px;
    font-size: 19.5px;
    margin-bottom: 24px;
  }

  .owners-cta {
    padding: 18px 40px;
    border-radius: 8px;
    font-size: 17.5px;
  }

  .owners-feature-media {
    max-width: 1280px;
  }

  .owners-feature-img {
    border-radius: 26px;
  }
}


@media(max-width:991px) {
  .owners-intro {
    padding-top: 0;
    margin-left: 0;
  }


}
</style>
