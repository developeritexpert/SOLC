<template>
  <section class="accountability-section" aria-labelledby="accountability-intro-heading">
    <span class="watermark-text" aria-hidden="true">SONS</span>

    <div class="container accountability-inner">
      <p id="accountability-intro-heading" class="eyebrow">
        One Contract. One Accountability Chain.
      </p>

      <p class="statement">
        Most industrial schedules die in the hand-offs: the steel sub waiting on
        the civil sub, the pipe crew waiting on both, three companies pointing at
        each other. We took the hand-offs out. SOLC crews pour the foundations,
        erect the steel, run the pipe and fabricate the spools, and the same
        people who signed the contract supervise the trades we buy.
      </p>

      <NuxtLink to="/about" class="cta-btn">
        Meet the owners who run your work
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.accountability-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-block: 88px 72px;
}

.watermark-text {
  position: absolute;
  top: -18px;
  left: -12px;
  font-family: var(--font-display);
  font-size: clamp(5rem, 11vw, 9.5rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  line-height: 0.9;
  color: var(--color-watermark);
  pointer-events: none;
  user-select: none;
}

.accountability-inner {
  position: relative;
  z-index: 1;
  max-width: 820px;
  text-align: center;
}

.eyebrow {
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 400;
  margin-bottom: 18px;
}

.statement {
  color: var(--color-text-dark);
  font-size: clamp(1.15rem, 2.15vw, 1.5rem);
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.02em;
  margin-bottom: 32px;
}

.cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 28px;
  border-radius: 5px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: -0.02em;
  transition: background-color 0.2s ease;
}

.cta-btn:hover {
  background-color: var(--color-red-700);
}

@media (min-width: 1600px) {
  .accountability-section {
    padding-block: 108px 88px;
  }

  .watermark-text {
    font-size: 11.5rem;
  }

  .accountability-inner {
    max-width: 1040px;
  }

  .eyebrow {
    font-size: 20px;
    margin-bottom: 22px;
  }

  .statement {
    font-size: 29px;
    margin-bottom: 40px;
  }

  .cta-btn {
    padding: 16px 36px;
    font-size: 15px;
  }
}

@media (min-width: 2200px) {
  .accountability-section {
    padding-block: 132px 108px;
  }

  .watermark-text {
    font-size: 14rem;
  }

  .accountability-inner {
    max-width: 1280px;
  }

  .eyebrow {
    font-size: 24px;
    margin-bottom: 26px;
  }

  .statement {
    font-size: 36px;
    line-height: 1.46;
    margin-bottom: 48px;
  }

  .cta-btn {
    padding: 20px 44px;
    border-radius: 8px;
    font-size: 18px;
  }
}
</style>
