<script setup lang="ts">
const steps = [
  {
    number: '01',
    title: 'Understand & Plan',
    description:
      'We work closely with you to understand project requirements, assess challenges, and develop a clear execution plan.',
  },
  {
    number: '02',
    title: 'Execute with Excellence',
    description:
      'Our experienced team delivers construction, maintenance, and industrial services with a focus on quality, efficiency, and safety.',
  },
  {
    number: '03',
    title: 'Deliver & Support',
    description:
      'We ensure every project meets expectations, delivering dependable results and building long-term partnerships.',
  },
]
</script>

<template>
  <section class="how-section" aria-labelledby="how-we-work-heading">
    <span class="watermark-text" aria-hidden="true">LIBERTY</span>

    <div class="container how-inner">
      <div class="how-top" data-aos="fade-up" data-aos-duration="800">
        <h2 id="how-we-work-heading" class="how-title">How We Work</h2>
        <p class="how-subtitle">
          A straightforward approach built on expertise, safety, and getting the job done right.
        </p>
      </div>


      <div class="steps-grid" data-aos="fade-up" data-aos-duration="800">
        <article v-for="step in steps" :key="step.number" class="step-card">
          <span class="step-top-bar" aria-hidden="true" />
          <div class="step-num-wrap">
            <span class="step-corner-accent" aria-hidden="true" />
            <span class="step-number">{{ step.number }}</span>
          </div>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-description">{{ step.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how-section {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(0, 52, 89, 0.04) 0%, rgba(255, 255, 255, 0.04) 100%);
  padding-block: 72px 112px;
}

.watermark-text {
  position: absolute;
  top: 10px;
  right: -24px;
  font-family: var(--font-display);
  font-size: clamp(5rem, 11vw, 9.5rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  line-height: 0.9;
  color: var(--color-watermark);
  pointer-events: none;
  user-select: none;
}

.how-inner {
  position: relative;
  z-index: 1;
}

.how-title {
  text-align: center;
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.4vw, 2.75rem);
  font-weight: 400;
  margin-bottom: 10px;
}

.how-subtitle {
  text-align: center;
  color: #000;
  font-size: 20px;
  letter-spacing: -0.02em;
  margin-bottom: 48px;
}

.steps-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

.step-card {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background-color: var(--color-white);
  border: 1px solid rgba(17, 50, 81, 0.08);
  border-radius: 16px;
  padding: 36px 32px 38px;
  box-shadow: 0 4px 20px rgba(17, 50, 81, 0.03);
  transition:
    box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.35s ease,
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.step-card:hover {
  border-color: rgba(17, 50, 81, 0.04);
  box-shadow: 24px 28px 72px rgba(17, 50, 81, 0.14);
  transform: translateY(-4px);
}

.step-top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background-color: var(--color-red-600);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.step-card:hover .step-top-bar {
  transform: scaleX(1);
}

.step-num-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  margin-bottom: 22px;
}

.step-corner-accent {
  position: absolute;
  top: -6px;
  left: -8px;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: radial-gradient(circle at center, rgba(255, 0, 0, 0.09) 0%, rgba(255, 0, 0, 0) 72%);
  transition: transform 0.35s ease, opacity 0.35s ease;
  pointer-events: none;
}

.step-card:hover .step-corner-accent {
  transform: scale(1.18);
}

.step-number {
  position: relative;
  z-index: 1;
  display: block;
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 42px;
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 1;
}

.step-title {
  color: #000;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 400;
  letter-spacing: 0.01em;
  margin-bottom: 12px;
}

.step-description {
  color: #767676;
  font-size: 17px;
  line-height: 1.65;
  letter-spacing: -0.015em;
}

@media (min-width: 768px) {
  .steps-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1600px) {
  .how-section {
    padding-block: 96px 108px;
  }

  .watermark-text {
    font-size: 11.5rem;
  }

  .how-title {
    font-size: 56px;
    margin-bottom: 14px;
  }

  .how-subtitle {
    font-size: 17px;
    margin-bottom: 60px;
  }

  .steps-grid {
    gap: 32px;
  }

  .step-card {
    padding: 44px 40px 46px;
    border-radius: 20px;
  }

  .step-number {
    font-size: 52px;
  }

  .step-title {
    font-size: 25px;
    margin-bottom: 14px;
  }

  .step-description {
    font-size: 18px;
  }
}

@media (min-width: 2200px) {
  .how-section {
    padding-block: 116px 128px;
  }

  .watermark-text {
    font-size: 14rem;
  }

  .how-title {
    font-size: 70px;
    margin-bottom: 18px;
  }

  .how-subtitle {
    font-size: 20.5px;
    margin-bottom: 72px;
  }

  .steps-grid {
    gap: 40px;
  }

  .step-card {
    padding: 54px 48px 56px;
    border-radius: 24px;
  }

  .step-num-wrap {
    margin-bottom: 28px;
  }

  .step-number {
    font-size: 64px;
  }

  .step-title {
    font-size: 31px;
    margin-bottom: 18px;
  }

  .step-description {
    font-size: 20px;
  }
}

@media(max-width:1199px) {
  .step-title {
    font-size: 20px;
  }

  .step-description {
    font-size: 15px;
  }
}

@media(max-width:991px) {
  .how-subtitle {
    font-size: 16px;
  }

  .step-card {
    padding: 20px;
  }
}

@media(max-width:767px) {
  .how-subtitle {
    font-size: 14px;
  }
}

@media(max-width:575px) {

  .how-title {
    font-size: 50px;
  }

  .how-section {
    padding-top: 50px;
  }

  .how-subtitle {
    font-size: 18px;
  }

  .step-title {
    font-size: 22px;
  }
}

@media(max-width:375px) {
  .how-title {
    font-size: 30px;
  }

  .how-subtitle {
    font-size: 16px;
  }
}
</style>
