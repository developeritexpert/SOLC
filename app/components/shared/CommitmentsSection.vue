<template>
  <section class="commitments-section overflow-hidden" aria-label="Our Commitments">
    <span class="watermark-text" aria-hidden="true">SONS</span>

    <div class="container commitments-grid">
      <!-- Left Column: Safety Copy on top + Vertical Piping Image below -->
      <div class="commitment-col" data-aos="fade-right" data-aos-duration="800">
        <div class="commitment-copy">
          <h2 class="commitment-title">
            Our Commitment To<br>
            Safety
          </h2>
          <p class="commitment-text">
            Our depth of habitual safety is a core value, not a box to be
            checked. Keeping personnel safe extends further than a zero incident
            report, we strive to enhance the overall safety of every facility we
            work in.
          </p>
        </div>
        <img src="/common/safety-piping-manifold.avif" alt="Stainless steel industrial piping manifold"
          class="commitment-img">
      </div>

      <!-- Right Column: Workers Image on top + Excellence Copy below -->
      <div class="commitment-col commitment-col-right" data-aos="fade-left" data-aos-duration="800">
        <img src="/common/solc-safety-team.webp" alt="SOLC safety personnel in high-visibility safety vests reviewing plans in fabrication shop"
          class="commitment-img" loading="lazy" decoding="async">

        <div class="commitment-copy commitment-copy-bottom">
          <h2 class="commitment-title">
            Our Commitment To<br>
            Excellence
          </h2>
          <p class="commitment-text">
            We provide a world class experience for our customers through decades
            of technical experience, radical ownership, extra-mile customer
            support, and fast responding adaptability to your needs.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.commitments-section {
  position: relative;
  overflow: hidden;
  /* background: linear-gradient(180deg, rgba(255, 0, 0, 0.02) 0%, rgba(255, 255, 255, 0.02) 100%); */
  padding-block: 48px 32px;
  background: linear-gradient(180deg, rgba(255, 0, 0, 0.02) 0%, rgba(255, 255, 255, 0.02) 100%);

  padding-bottom: 100px;
}

.watermark-text {
  position: absolute;
  bottom: -10px;
  left: -12px;
  font-family: var(--font-display);
  font-size: clamp(5rem, 11vw, 9.5rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  line-height: 0.85;
  color: var(--color-watermark);
  pointer-events: none;
  user-select: none;
}

.commitments-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
}

.commitment-col {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.commitment-copy {
  max-width: 440px;
}

.commitment-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 2.3vw, 1.8rem);
  font-weight: 400;
  line-height: 1.2;
  margin-bottom: 12px;
}

.commitment-text {
  color: #767676;
  font-size: 13px;
  line-height: 1.65;
}

.commitment-img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 4.6;
  object-fit: cover;
  border-radius: 14px;
}

@media (min-width: 768px) {
  .commitments-section {
    padding-block: 88px 40px;
  }

  .commitments-grid {
    grid-template-columns: 1fr 1fr;
    gap: 56px;
    align-items: start;
  }
}

@media (min-width: 1600px) {
  .commitments-section {
    padding-block: 108px 56px;
  }

  .watermark-text {
    font-size: 11.5rem;
  }

  .commitments-grid {
    gap: 72px;
  }

  .commitment-col {
    gap: 36px;
  }

  .commitment-copy {
    max-width: 560px;
  }

  .commitment-title {
    font-size: 36px;
    margin-bottom: 16px;
  }

  .commitment-text {
    font-size: 16px;
  }

  .commitment-img {
    border-radius: 18px;
  }
}

@media (min-width: 2200px) {
  .commitments-section {
    padding-block: 132px 72px;
  }

  .watermark-text {
    font-size: 14rem;
  }

  .commitments-grid {
    gap: 92px;
  }

  .commitment-col {
    gap: 44px;
  }

  .commitment-copy {
    max-width: 700px;
  }

  .commitment-title {
    font-size: 46px;
    margin-bottom: 20px;
  }

  .commitment-text {
    font-size: 19.5px;
    line-height: 1.68;
  }

  .commitment-img {
    border-radius: 22px;
  }
}

@media(max-width:767px) {
  .commitments-section {
    padding-bottom: 0;
  }
}

@media(max-width:575px) {
  .commitment-title {
    font-size: 40px;
  }

  .commitment-text {
    font-size: 17px;
  }
}

@media(max-width:375px) {
  .commitment-title {
    font-size: 30px;
  }

  .commitment-text {
    font-size: 15px;
  }
}
</style>
