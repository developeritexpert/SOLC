<script setup lang="ts">
const steps = [
  {
    number: '01',
    title: 'Concentrate',
    description:
      'Thousands of computer-guided mirrors (heliostats) track the sun and focus sunlight onto a central tower.',
  },
  {
    number: '02',
    title: 'Heat',
    description:
      'Concentrated solar energy heats molten salt flowing through the receiver to over 1,000°F.',
  },
  {
    number: '03',
    title: 'Store',
    description:
      'The superheated molten salt is stored in insulated tanks, retaining thermal energy for hours.',
  },
  {
    number: '04',
    title: 'Generate',
    description:
      'Stored heat produces steam to drive a turbine and generate reliable, dispatchable electricity.',
  },
]
</script>

<template>
  <section class="tech-section" aria-labelledby="tec-tech-heading">
    <div class="container">
      <header class="tech-header" data-aos="fade-up" data-aos-duration="800">
        <p class="eyebrow">THE TECHNOLOGY</p>
        <h2 id="tec-tech-heading" class="tech-title">
          Turning Sunlight Into Stored<br>
          Energy
        </h2>
        <p class="tech-subtitle">
          TEC's concentrating solar power system captures desert sunlight, converts it
          into thermal energy, and stores that energy to power turbines on demand.
        </p>
      </header>

      <div class="tech-grid">
        <article v-for="step in steps" :key="step.number" class="tech-card">
          <div class="arti-top">
            <span class="arti-triangle" aria-hidden="true" />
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
.arti-top {
  position: relative;
}

.arti-triangle {
  position: absolute;
  top: -12px;
  left: -8px;
  width: 62px;
  height: 53px;
  z-index: 0;
  pointer-events: none;
  background-color: rgba(255, 0, 0, 0.14);
  clip-path: polygon(0 0, 100% 34%, 14% 100%);
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease;
}

.tech-section {
  padding-block: 72px;
  background: linear-gradient(180deg, #fff6f6 0%, #f8fafc 100%);
}

.tech-header {
  max-width: 600px;
  margin: 0 auto 40px;
  text-align: center;
}

.eyebrow {
  color: var(--color-red-600);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.tech-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.8vw, 3rem);
  font-weight: 400;
  line-height: 1.1;
  margin-bottom: 14px;
}

.tech-subtitle {
  color: var(--color-text-muted);
  font-size: 13.5px;
  line-height: 1.6;
}

.tech-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.tech-card {
  background-color: var(--color-white);
  border: 1px solid rgba(17, 50, 81, 0.14);
  border-radius: 14px;
  padding: 26px 24px;
  box-shadow: 0 8px 24px rgba(7, 29, 47, 0.06);
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease;
  will-change: transform;
}

.tech-card:hover {
  transform: translateY(-6px);
  border-color: rgba(255, 0, 0, 0.38);
  box-shadow: 0 14px 32px rgba(17, 50, 81, 0.08);
}

.tech-card:hover .arti-triangle {
  background-color: rgba(255, 0, 0, 0.28);
  transform: scale(1.1) rotate(-6deg);
}

.step-number {
  position: relative;
  z-index: 1;
  display: block;
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 40px;
  line-height: 1;
  margin-bottom: 16px;
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}

.tech-card:hover .step-number {
  transform: translateX(4px);
}

.step-title {
  color: #000;
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 400;
  margin-bottom: 10px;
}

.step-description {
  color: #767676;
  font-size: 16px;
  line-height: 1.6;
}

@media (min-width: 640px) {
  .tech-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
  }
}

@media (min-width: 1024px) {
  .tech-section {
    padding-block: 88px;
  }

  .tech-header {
    margin-bottom: 48px;
  }

  .tech-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }
}

@media (min-width: 1600px) {
  .tech-section {
    padding-block: 108px;
  }

  .tech-header {
    max-width: 980px;
    margin-bottom: 58px;
  }

  .eyebrow {
    font-size: 28px;
  }

  .tech-title {
    font-size: 80px;
  }

  .tech-subtitle {
    font-size: 24px;
  }

  .tech-grid {
    gap: 24px;
  }

  .tech-card {
    border-radius: 16px;
    padding: 32px 28px;
  }

  .step-number {
    font-size: 52px;
    margin-bottom: 20px;
  }

  .step-title {
    font-size: 25px;
  }

  .step-description {
    font-size: 20px;
  }
}

@media (min-width: 2200px) {
  .tech-section {
    padding-block: 132px;
  }

  .tech-header {
    max-width: 1080px;
    margin-bottom: 70px;
  }

  .eyebrow {
    font-size: 15px;
  }

  .tech-title {
    font-size: 68px;
  }

  .tech-subtitle {
    font-size: 19px;
  }

  .tech-card {
    border-radius: 18px;
    padding: 38px 34px;
  }

  .step-number {
    font-size: 29px;
  }

  .step-title {
    font-size: 25px;
  }

  .step-description {
    font-size: 18px;
  }
}

@media(max-width:575px) {
  .tech-title {
    font-size: 48px;
  }
}

@media(max-width:375px) {
  .tech-title {
    font-size: 38px;
  }

  .tech-subtitle {
    font-size: 15px;
  }

  .eyebrow {
    font-size: 18px;
  }
}
</style>
