<script setup lang="ts">
const capabilityPoints = [
  'Code piping per ASME B31.1 and B31.3: carbon, stainless, Cu-Ni, HDPE butt fusion',
  'Hot taps, tie-ins, flushing ports, expansion tanks, misc. taps on live data halls',
  'Equipment setting through acceptance: millwright alignment, grout, anchor, tie-in',
  'Rotating equipment and turbine work: install, laser alignment, repair',
  'Heat exchanger retube, repair and hydro on your outage clock',
  'Controlled bolted-joint integrity: technical bolting and torquing with traceability',
  'Clean stainless tubing and UHP process tubing for fabs and launch',
]
</script>

<template>
  <section class="capability-section" aria-labelledby="capability-heading">
    <span class="watermark-text" aria-hidden="true">SONS</span>

    <div class="container capability-inner">
      <div class="capability-wrapper">
        <!-- Left Photo Card -->
        <div class="capability-media-card">
          <img
            src="/common/Rectangle%2030-002.jpg"
            alt="Industrial process towers and piping"
            class="capability-bg-img"
          >
          <div class="capability-media-overlay" aria-hidden="true" />
          <h2 id="capability-heading" class="capability-media-title">
            Our<br>
            Capability
          </h2>

          <div class="media-progress" aria-hidden="true">
            <span class="media-bar is-active" />
            <span class="media-bar" />
            <span class="media-bar" />
          </div>
        </div>

        <!-- Right Details Card -->
        <div class="capability-detail-card">
          <div class="detail-header">
            <span class="detail-num">01</span>
            <h3 class="detail-title">
              Mechanical And<br>
              Process Piping
            </h3>
          </div>

          <p class="detail-summary">
            Industrial mechanical scope from shop spool to final alignment. We
            install and maintain the code piping, rotating equipment, exchangers
            and tie-ins a facility lives on, backed by five certified shops that
            fabricate ahead of the field.
          </p>

          <ul class="detail-list">
            <li v-for="point in capabilityPoints" :key="point" class="detail-item">
              <img
                src="/service_page/Vector.svg"
                alt=""
                aria-hidden="true"
                class="check-icon"
                width="14"
                height="12"
              >
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.capability-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-block: 32px 64px;
}

.watermark-text {
  position: absolute;
  top: 10px;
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

.capability-inner {
  position: relative;
  z-index: 1;
}

.capability-wrapper {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
  max-width: 960px;
  margin-inline: auto;
}

.capability-media-card {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 16px;
  min-height: 360px;
  padding: 36px 32px 24px;
  background-color: #0e386d;
}

.capability-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.capability-media-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(13, 56, 110, 0.88) 0%,
    rgba(13, 56, 110, 0.35) 60%,
    rgba(6, 20, 40, 0.65) 100%
  );
}

.capability-media-title {
  position: relative;
  z-index: 1;
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(1.85rem, 3vw, 2.4rem);
  font-weight: 400;
  line-height: 1.08;
}

.media-progress {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}

.media-bar {
  width: 36px;
  height: 2px;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.32);
}

.media-bar.is-active {
  background-color: var(--color-white);
}

.capability-detail-card {
  background-color: #f7f8fa;
  border-radius: 16px;
  padding: 32px 28px;
  border: 1px solid #eef2f6;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 18px;
}

.detail-num {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 46px;
  font-weight: 400;
  line-height: 0.95;
}

.detail-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 400;
  line-height: 1.18;
}

.detail-summary {
  color: #334155;
  font-size: 12.5px;
  line-height: 1.58;
  margin-bottom: 20px;
}

.detail-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #64748b;
  font-size: 11.5px;
  line-height: 1.48;
}

.check-icon {
  flex-shrink: 0;
  width: 12px;
  height: 10px;
  margin-top: 3px;
  object-fit: contain;
}

@media (min-width: 768px) {
  .capability-wrapper {
    grid-template-columns: 0.95fr 1.05fr;
  }

  .capability-media-card {
    min-height: 410px;
  }

  .capability-detail-card {
    padding: 34px 32px;
  }
}
</style>
