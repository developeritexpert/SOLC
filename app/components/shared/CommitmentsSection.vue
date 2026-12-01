<template>
  <section class="commitments-section" aria-label="Our Commitments">
    <span class="watermark-text" aria-hidden="true">SONS</span>

    <div class="container commitments-grid">
      <!-- Left Column: Safety Copy on top + Vertical Piping Image below -->
      <div class="commitment-col">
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

        <img
          src="/common/Rectangle%2047-007.png"
          alt="Stainless steel industrial piping manifold"
          class="commitment-img"
        >
      </div>

      <!-- Right Column: Workers Image on top + Excellence Copy below -->
      <div class="commitment-col commitment-col-right">
        <img
          src="/common/Rectangle%2048-009.png"
          alt="SOLC safety engineers reviewing facility equipment"
          class="commitment-img"
        >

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
  background: linear-gradient(180deg, rgba(255, 0, 0, 0.02) 0%, rgba(255, 255, 255, 0.02) 100%);
  padding-block: 88px 40px;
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
  color: #475569;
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
  .commitments-grid {
    grid-template-columns: 1fr 1fr;
    gap: 56px;
    align-items: start;
  }
}
</style>
