<template>
  <section class="equity-section" aria-label="Leadership accountability">
    <div class="container equity-inner" data-aos="fade-up" data-aos-duration="800">
      <p class="equity-statement">
        Our best managers and sub-principals earn real equity and are paid on
        results. When you call about your schedule, the person who answers owns
        part of the outcome.
      </p>

      <NuxtLink to="/about" class="equity-cta">
        Meet the owners who run your work
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.equity-section {
  background-color: var(--color-white);
  padding-block: 76px 56px;
}

.equity-inner {
  max-width: 780px;
  text-align: center;
}

.equity-statement {
  color: #162032;
  font-size: clamp(1.25rem, 2.3vw, 1.65rem);
  font-weight: 400;
  line-height: 1.48;
  margin-bottom: 28px;
}

.equity-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 28px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 11.5px;
  font-weight: 600;
  transition: background-color 0.2s ease;
}

.equity-cta:hover {
  background-color: var(--color-red-700);
}

@media (min-width: 1600px) {
  .equity-section {
    padding-block: 96px 72px;
  }

  .equity-inner {
    max-width: 1040px;
  }

  .equity-statement {
    font-size: 32px;
    margin-bottom: 36px;
  }

  .equity-cta {
    padding: 16px 36px;
    font-size: 14.5px;
  }
}

@media (min-width: 2200px) {
  .equity-section {
    padding-block: 116px 88px;
  }

  .equity-inner {
    max-width: 1320px;
  }

  .equity-statement {
    font-size: 40px;
    line-height: 1.44;
    margin-bottom: 44px;
  }

  .equity-cta {
    padding: 20px 44px;
    font-size: 17px;
    border-radius: 8px;
  }
}
</style>
