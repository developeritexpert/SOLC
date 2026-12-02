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
      <header class="tech-header">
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
        <article
          v-for="step in steps"
          :key="step.number"
          class="tech-card"
        >
          <span class="step-number">{{ step.number }}</span>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-description">{{ step.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tech-section {
  background-color: #f7f8fa;
  padding-block: 72px;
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
  border: 1px solid var(--color-border-light);
  border-radius: 14px;
  padding: 26px 24px;
}

.step-number {
  display: block;
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 1;
  margin-bottom: 16px;
}

.step-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 400;
  margin-bottom: 10px;
}

.step-description {
  color: var(--color-text-muted);
  font-size: 13px;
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
    max-width: 740px;
    margin-bottom: 58px;
  }

  .eyebrow {
    font-size: 13px;
  }

  .tech-title {
    font-size: 56px;
  }

  .tech-subtitle {
    font-size: 16px;
  }

  .tech-grid {
    gap: 24px;
  }

  .tech-card {
    border-radius: 16px;
    padding: 32px 28px;
  }

  .step-number {
    font-size: 24px;
    margin-bottom: 20px;
  }

  .step-title {
    font-size: 21px;
  }

  .step-description {
    font-size: 15px;
  }
}

@media (min-width: 2200px) {
  .tech-section {
    padding-block: 132px;
  }

  .tech-header {
    max-width: 900px;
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
</style>
