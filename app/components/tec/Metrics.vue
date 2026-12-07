<script setup lang="ts">
const metrics = [
  { value: '10,347', label: 'Heliostat Mirrors' },
  { value: '640 FT', label: 'Central Receiver Tower' },
  { value: '110 MW', label: 'Net Power Capacity' },
  { value: '10 HOURS', label: 'Thermal Energy Storage' },
]
</script>

<template>
  <section class="metrics-section" aria-labelledby="tec-metrics-heading">
    <div class="container">
      <header class="metrics-header" data-aos="fade-up" data-aos-duration="800">
        <p class="eyebrow">IN THE NUMBERS</p>
        <h2 id="tec-metrics-heading" class="metrics-title">Built at Desert Scale</h2>
      </header>

      <div class="metrics-grid" data-aos="fade-up" data-aos-duration="800">
        <div v-for="metric in metrics" :key="metric.label" class="metric-item">
          <p class="metric-value">{{ metric.value }}</p>
          <p class="metric-label">{{ metric.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.metrics-section {
  background-color: var(--color-white);
  padding-block: 44px 56px;
}

.metrics-header {
  text-align: center;
  margin-bottom: 36px;
}

.eyebrow {
  color: var(--color-red-600);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.metrics-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.8vw, 3rem);
  font-weight: 400;
  line-height: 1.1;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  border-top: 1px solid #edf0f4;
  border-bottom: 1px solid #edf0f4;
}

.metric-item {
  padding: 28px 16px;
  text-align: center;
  border-right: 1px solid #edf0f4;
  border-bottom: 1px solid #edf0f4;
}

.metric-item:nth-child(2n) {
  border-right: 0;
}

.metric-item:nth-child(n + 3) {
  border-bottom: 0;
}

.metric-value {
  color: #000;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 400;
  line-height: 1.1;
  margin-bottom: 8px;
}

.metric-label {
  color: var(--color-text-muted);
  font-size: 12.5px;
  line-height: 1.4;
}

@media (min-width: 768px) {
  .metrics-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .metric-item {
    padding: 36px 20px;
    border-bottom: 0;
    border-right: 1px solid #edf0f4;
  }

  .metric-item:nth-child(2n) {
    border-right: 1px solid #edf0f4;
  }

  .metric-item:last-child {
    border-right: 0;
  }
}

@media (min-width: 1024px) {
  .metrics-section {
    padding-block: 56px 72px;
  }

  .metrics-header {
    margin-bottom: 44px;
  }
}

@media (min-width: 1600px) {
  .metrics-section {
    padding-block: 68px 88px;
  }

  .eyebrow {
    font-size: 28px;
  }

  .metrics-title {
    font-size: 56px;
  }

  .metric-item {
    padding: 44px 24px;
  }

  .metric-value {
    font-size: 56px;
  }

  .metric-label {
    font-size: 20px;
  }
}

@media (min-width: 2200px) {
  .metrics-section {
    padding-block: 84px 108px;
  }

  .eyebrow {
    font-size: 15px;
  }

  .metrics-title {
    font-size: 82px;
  }

  .metric-item {
    padding: 54px 30px;
  }

  .metric-value {
    font-size: 50px;
  }

  .metric-label {
    font-size: 18px;
  }
}

@media(max-width:575px) {
  .metric-label[data-v-7b977cd2] {
    color: #767676;
    font-size: 14px;
  }
}

@media(max-width:375px) {
  .metric-value {
    font-size: 23px;
  }
}
</style>
