<script setup lang="ts">
const metrics = [
  { value: '10,347', label: 'Heliostat Mirrors' },
  { value: '640 FT', label: 'Central Receiver Tower' },
  { value: '110 MW', label: 'Net Power Capacity' },
  { value: '10 HOURS', label: 'Thermal Energy Storage' },
]

const gridRef = ref<HTMLElement | null>(null)
const hoveredIndex = ref(-1)

function onGridMove(e: MouseEvent) {
  if (!gridRef.value) return
  const rect = gridRef.value.getBoundingClientRect()
  gridRef.value.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  gridRef.value.style.setProperty('--my', `${e.clientY - rect.top}px`)
  gridRef.value.style.setProperty('--spot-opacity', '1')
}

function onGridLeave() {
  hoveredIndex.value = -1
  if (!gridRef.value) return
  gridRef.value.style.setProperty('--spot-opacity', '0')
}
</script>

<template>
  <section class="metrics-section" aria-labelledby="tec-metrics-heading">
    <div class="container">
      <header class="metrics-header" data-aos="fade-up" data-aos-duration="800">
        <p class="eyebrow">IN THE NUMBERS</p>
        <h2 id="tec-metrics-heading" class="metrics-title">
          Built at Desert Scale
        </h2>
      </header>

      <div
        ref="gridRef"
        class="metrics-grid"
        data-aos="fade-up"
        data-aos-duration="800"
        @mousemove="onGridMove"
        @mouseleave="onGridLeave"
      >
        <div
          v-for="(metric, index) in metrics"
          :key="metric.label"
          class="metric-item"
          :class="{
            'is-hovered': hoveredIndex === index,
            'is-prev-of-hovered': hoveredIndex !== -1 && index === hoveredIndex - 1,
            'is-neighbor': hoveredIndex !== -1 && Math.abs(hoveredIndex - index) === 1,
            'is-dimmed': hoveredIndex !== -1 && Math.abs(hoveredIndex - index) > 1,
          }"
          @mouseenter="hoveredIndex = index"
        >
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
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  border-top: 1px solid #e6ebf1;
  border-bottom: 1px solid #e6ebf1;
  --mx: 50%;
  --my: 50%;
  --spot-opacity: 0;
  transition: border-color 0.25s ease;
}

.metrics-grid::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: var(--spot-opacity);
  background: radial-gradient(
    260px circle at var(--mx) var(--my),
    rgba(17, 50, 81, 0.065),
    transparent 70%
  );
  transition: opacity 0.25s ease;
}

.metric-item {
  position: relative;
  padding: 36px 16px 48px;
  text-align: center;
  border-right: 1px solid #e6ebf1;
  border-bottom: 1px solid #e6ebf1;
  transition:
    border-color 0.25s ease,
    background-color 0.25s ease,
    box-shadow 0.25s ease,
    opacity 0.25s ease;
}

.metric-item.is-hovered {
  z-index: 2;
  border-right-color: var(--color-navy-900);
  box-shadow:
    inset 0 1.5px 0 var(--color-navy-900),
    inset 0 -1.5px 0 var(--color-navy-900);
}

.metric-item.is-prev-of-hovered {
  border-right-color: var(--color-navy-900);
}

.metric-item.is-neighbor {
  border-right-color: #94a3b8;
  border-bottom-color: #94a3b8;
  box-shadow:
    inset 0 1px 0 #cbd5e1,
    inset 0 -1px 0 #cbd5e1;
}

.metric-item.is-dimmed {
  opacity: 0.45;
}

/* Remove borders between the last items */
.metric-item:nth-child(2n) {
  border-right: 0;
}

.metric-item:nth-child(n + 3) {
  border-bottom: 0;
}

/* Common plus icon styles */
.metric-item::before,
.metric-item::after {
  content: "";
  position: absolute;
  right: -7.5px;
  width: 14px;
  height: 14px;
  background-image: url("/common/plus-icon.png");
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  pointer-events: none;
  transform-origin: center center;
  opacity: 0.35;
  transition: opacity 0.25s ease;
  animation: metricPlusBlink 1.4s ease-in-out infinite;
}

.metric-item.is-hovered::before,
.metric-item.is-hovered::after {
  opacity: 1;
}

.metric-item.is-neighbor::before,
.metric-item.is-neighbor::after {
  opacity: 0.65;
}

.metric-item.is-dimmed::before,
.metric-item.is-dimmed::after {
  opacity: 0.15;
}

/* Top plus icon */
.metric-item::before {
  top: -7.5px;
}

/* Bottom plus icon */
.metric-item::after {
  bottom: -7.5px;
}

.metric-item:nth-child(2n)::before,
.metric-item:nth-child(2n)::after {
  display: none;
}

/* Staggered blinking */
.metric-item:nth-child(2)::before,
.metric-item:nth-child(2)::after {
  animation-delay: 0.35s;
}

.metric-item:nth-child(3)::before,
.metric-item:nth-child(3)::after {
  animation-delay: 0.7s;
}

.metric-item:nth-child(4)::before,
.metric-item:nth-child(4)::after {
  animation-delay: 1.05s;
}

/* Blink without changing position */
@keyframes metricPlusBlink {

  0%,
  100% {
    opacity: 0.8;
    transform: scale(0.85);
  }

  50% {
    opacity: 1;
    transform: scale(1.2);
  }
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

/* Tablet and desktop */
@media (min-width: 768px) {
  .metrics-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .metric-item {
    padding: 36px 20px 48px;
    border-bottom: 0;
    border-right: 1px solid #e6ebf1;
  }

  .metric-item:nth-child(2n) {
    border-right: 1px solid #e6ebf1;
  }

  .metric-item.is-neighbor,
  .metric-item.is-neighbor:nth-child(2n) {
    border-right-color: #94a3b8;
  }

  .metric-item.is-hovered,
  .metric-item.is-hovered:nth-child(2n),
  .metric-item.is-prev-of-hovered,
  .metric-item.is-prev-of-hovered:nth-child(2n) {
    border-right-color: var(--color-navy-900);
  }

  .metric-item:nth-child(2n)::before,
  .metric-item:nth-child(2n)::after {
    display: block;
  }

  .metric-item:last-child {
    border-right: 0;
  }

  .metric-item:last-child::before,
  .metric-item:last-child::after {
    display: none;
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
    padding: 44px 24px 54px;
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
    padding: 54px 30px 64px;
  }

  .metric-value {
    font-size: 50px;
  }

  .metric-label {
    font-size: 18px;
  }
}

@media (max-width: 575px) {
  .metric-label {
    color: #767676;
    font-size: 14px;
  }
}

@media (max-width: 375px) {
  .metric-value {
    font-size: 23px;
  }
}

/* Reduced motion accessibility */
@media (prefers-reduced-motion: reduce) {

  .metric-item::before,
  .metric-item::after {
    animation: none;
  }
}
</style>
