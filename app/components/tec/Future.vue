<template>
  <section class="future-section" aria-labelledby="tec-future-heading">
    <img
      src="/common/owners-swirl-watermark.webp"
      alt=""
      aria-hidden="true"
      class="future-watermark"
      loading="lazy"
      decoding="async"
    >
    <img src="/common/curved-vector.webp" alt="" aria-hidden="true" class="curved-vector" loading="lazy" decoding="async">
    <div class="container future-inner">
      <div class="future-grid">
        <div class="future-media" data-aos="fade-up" data-aos-duration="800">
          <img src="/TEC/tec-aerial-array.webp"
            alt="Aerial view of Tonopah Energy Center concentric heliostat mirror array" class="future-img"
            width="1100" height="1122" loading="lazy" decoding="async">
        </div>

        <div class="future-copy" data-aos="fade-up" data-aos-duration="800">
          <h2 id="tec-future-heading" class="future-title">
            Building a<br>
            Stronger Future
          </h2>

          <span class="accent-bar" aria-hidden="true" />

          <p class="future-paragraph">
            Tonopah Energy Center demonstrates SOLC's broader capabilities across
            construction, heavy maintenance, and energy operations. By combining field
            expertise with disciplined execution, SOLC continues to deliver dependable
            infrastructure built for the future.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.future-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-top: 24px;
  padding-bottom: 84px;
}

.curved-vector {
  position: absolute;
  right: -20px;
  height: 500px;
  top: 0;
}

.future-watermark {
  position: absolute;
  right: -120px;
  bottom: -80px;
  width: 520px;
  height: auto;
  opacity: 0.4;
  pointer-events: none;
  user-select: none;
}

.future-inner {
  position: relative;
  z-index: 1;
}

.future-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
  align-items: center;
}

.future-media {
  overflow: hidden;
  border-radius: 18px;
}

.future-img {
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  display: block;
}

.future-copy {
  max-width: 460px;
  margin-inline: auto;
  text-align: center;
}

.future-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3.15rem);
  font-weight: 400;
  line-height: 1.08;
  margin-bottom: 20px;
}

.accent-bar {
  display: block;
  width: 32px;
  height: 2px;
  background-color: var(--color-red-600);
  margin: 0 auto 20px;
}

.future-paragraph {
  color: #767676;
  font-size: 16px;
  line-height: 1.7;
}

@media (min-width: 1024px) {
  .future-section {
    padding-top: 32px;
    padding-bottom: 108px;
  }

  .future-grid {
    grid-template-columns: 1fr 1fr;
    gap: 64px;
  }

  .future-copy {
    margin-inline: 0;
    text-align: left;
  }

  .accent-bar {
    margin-inline: 0;
  }
}

@media (min-width: 1600px) {
  .future-section {
    padding-top: 40px;
    padding-bottom: 132px;
  }

  .future-grid {
    gap: 80px;
  }

  .future-copy {
    max-width: 560px;
  }

  .future-title {
    font-size: 75px;
  }

  .future-paragraph {
    font-size: 24px;
  }
}

@media (min-width: 2200px) {
  .future-section {
    padding-top: 52px;
    padding-bottom: 156px;
  }

  .future-grid {
    gap: 96px;
  }

  .future-copy {
    max-width: 680px;
  }

  .future-title {
    font-size: 70px;
  }

  .future-paragraph {
    font-size: 19.5px;
  }
}

@media(max-width:575px) {
  .future-title {
    font-size: 44px;
    line-height: 1.2;
  }

  .future-paragraph {
    font-size: 18px;
  }

  .curved-vector {
    right: -20px;
    height: 450px;
    top: unset;
    bottom: 0;
  }
}

@media(max-width:375px) {
  .future-title {
    font-size: 37px;
  }

  .future-paragraph {
    font-size: 16px;
  }
}
</style>
