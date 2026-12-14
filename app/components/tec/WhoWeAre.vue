<template>
  <section class="who-section" aria-labelledby="tec-who-heading">
    <span class="watermark-top" aria-hidden="true">SONS</span>
    <span class="watermark-bottom" aria-hidden="true">LIBERTY</span>

    <div class="container who-inner">
      <div class="who-header" data-aos="fade-up" data-aos-duration="800">
        <div class="who-heading-wrap">
          <p class="eyebrow">WHO WE ARE</p>
          <h2 id="tec-who-heading" class="who-title">
            Advancing Energy<br>
            Beyond Traditional<br>
            Construction
          </h2>
        </div>

        <div class="seal-wrap">
          <img
            src="/TEC/tec-solc-seal.avif"
            alt="Sons of Liberty Construction Seal"
            class="seal-img"
            width="108"
            height="108"
            loading="lazy"
            decoding="async"
          >
        </div>
      </div>

      <div class="who-grid" data-aos="fade-up" data-aos-duration="800">
        <div class="who-copy">
          <span class="accent-bar" aria-hidden="true" />

          <p class="who-paragraph">
            SOLC proudly acquired this $1 billion, 110 MW utility-scale solar power plant
            in Tonopah, Nevada — stepping in to revitalize the Crescent Dunes Solar Energy
            Project in the heartland of the Mojave Desert! Sons of Liberty Energy acquired
            Crescent Dunes through its project company, Tonopah Energy Center LLC. Sons of
            Liberty Energy is wholly owned by Sons of Liberty Construction.
          </p>

          <p class="who-paragraph">
            Built at an original $1B scale with 110 MW of net power capacity, the facility
            generates clean power for 75,000 homes using concentrating solar power
            (CSP) technology and molten salt thermal storage — delivering reliable electricity
            even after the sun sets.
          </p>

          <p class="who-paragraph">
            This expansion strengthens our commitment to innovative energy solutions, disciplined
            operations, and infrastructure built to withstand the test of time.
          </p>
        </div>

        <div class="who-media">
          <img src="/TEC/tec-pond-tower.avif"
            alt="Tonopah Energy Center central solar receiver tower and evaporation pond" class="who-img"
            loading="lazy">
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.who-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-block: 44px 72px;
}

.watermark-top,
.watermark-bottom {
  position: absolute;
  font-family: var(--font-display);
  font-size: clamp(4.5rem, 11vw, 9.5rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  line-height: 0.9;
  color: transparent;
  background: linear-gradient(var(--color-watermark), var(--color-watermark));
  -webkit-background-clip: text;
  background-clip: text;
  pointer-events: none;
  user-select: none;
}

.watermark-top {
  top: -10px;
  right: -12px;
}

.watermark-bottom {
  bottom: -14px;
  left: -12px;
}

.who-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  text-align: center;
}

.who-header {
  order: 1;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 24px;
  margin-bottom: 20px;
}

.eyebrow {
  color: var(--color-red-600);
  font-size: 25px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.who-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.2vw, 3.3rem);
  font-weight: 400;
  line-height: 1.08;
}

.seal-wrap {
  flex-shrink: 0;
  display: none;
}

.seal-img {
  width: 96px;
  height: 96px;
  object-fit: contain;
}

.who-grid {
  display: contents;
}

.who-copy {
  order: 2;
}

.accent-bar {
  display: block;
  width: 32px;
  height: 2px;
  background-color: var(--color-red-600);
  margin: 0 auto 20px;
}

.who-paragraph {
  color: var(--color-text-muted);
  font-size: 16px;
  line-height: 1.68;
}

.who-paragraph+.who-paragraph {
  margin-top: 16px;
}

.who-media {
  order: -1;
  overflow: hidden;
  border-radius: 18px;
  margin-bottom: 32px;
}

.who-img {
  width: 100%;
  aspect-ratio: 4 / 4.8;
  object-fit: cover;
  object-position: 28% center;
  display: block;
}

@media (min-width: 768px) {
  .seal-wrap {
    display: block;
    padding-top: 18px;
  }
}

@media (min-width: 1024px) {
  .who-section {
    padding-block: 96px;
  }

  .who-inner {
    display: block;
    text-align: left;
  }

  .who-header {
    order: 0;
    justify-content: space-between;
    margin-bottom: 48px;
  }

  .seal-img {
    width: 108px;
    height: 108px;
  }

  .who-grid {
    display: grid;
    grid-template-columns: 0.95fr 1.05fr;
    gap: 56px;
    align-items: center;
  }

  .who-copy,
  .who-media {
    order: 0;
  }

  .who-media {
    margin-bottom: 0;
  }

  .who-img {
    aspect-ratio: 4 / 3;
    object-position: center;
  }

  .accent-bar {
    margin-inline: 0;
  }
}

@media (min-width: 1600px) {
  .who-section {
    padding-block: 118px;
  }

  .eyebrow {
    font-size: 28px;
    margin-bottom: 16px;
  }

  .who-title {
    font-size: 80px;
    line-height: 1.2;
  }

  .seal-img {
    width: 128px;
    height: 128px;
  }

  .who-grid {
    gap: 72px;
  }

  .who-paragraph {
    font-size: 23px;
  }
}

@media (min-width: 2200px) {
  .who-section {
    padding-block: 142px;
  }

  .eyebrow {
    font-size: 20px;
  }

  .who-title {
    font-size: 76px;
  }

  .seal-img {
    width: 156px;
    height: 156px;
  }

  .who-paragraph {
    font-size: 19.5px;
  }
}

@media(max-width:575px) {
  .who-title {
    font-size: 44px;
    line-height: 1.2;
  }

  .who-paragraph {
    font-size: 18px;
  }
}

@media(max-width:375px) {
  .who-title {
    font-size: 35px;
    line-height: 1.2;
  }

  .who-paragraph {
    font-size: 15px;
  }

  .eyebrow {
    font-size: 18px;
  }

  .who-section {
    padding-block: 50px;
  }
}
</style>
