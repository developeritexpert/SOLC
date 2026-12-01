<template>
  <section id="owners" class="owners-section" aria-labelledby="owners-heading">
    <!-- Decorative curved swirl graphic -->
    <img
      src="/common/Frame%202.png"
      alt=""
      aria-hidden="true"
      class="owners-watermark"
    >

    <div class="container owners-inner">
      <!-- Top Row: Heading left, Circular SOLC Badge right -->
      <div class="owners-header-row">
        <h2 id="owners-heading" class="owners-title">
          Owners Run Your<br>
          Work.
        </h2>

        <div class="owners-badge" aria-hidden="true">
          <img
            src="/home_page/Ellipse%207.png"
            alt=""
            class="owners-badge-bg"
          >
          <img
            src="/common/Mask%20group.png"
            alt="Sons of Liberty Construction emblem"
            class="owners-emblem"
          >
        </div>
      </div>

      <!-- Bottom Row: Copy + CTA left, Portrait right -->
      <div class="owners-grid">
        <div class="owners-copy">
          <div class="owners-divider" aria-hidden="true" />

          <p class="owners-paragraph">
            We push our people to the edge of their performance and pay them with
            ownership. Superintendents, general foremen and managers who earn
            equity answer faster, push harder and protect your schedule like their
            own investment, because it is.
          </p>

          <p class="owners-paragraph">
            Behind them is a bench that has run refinery turnarounds for BP and
            Shell, launched Ford's Blue Oval campus with 350 people on site, and
            kept Nissan and GM lines running. 150+ years of combined field
            leadership in power, data, refining, steel and aerospace.
          </p>

          <NuxtLink to="/contact-us" class="owners-cta">
            Build with us
          </NuxtLink>
        </div>

        <div class="owners-media">
          <img
            src="/common/Rectangle%2056-015.png"
            alt="SOLC Leadership"
            class="owners-portrait"
          >
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.owners-section {
  position: relative;
  overflow: hidden;
  background-color: #113251;
  padding-top: 72px;
  padding-bottom: 0;
}

.owners-watermark {
  position: absolute;
  top: 0;
  left: 0;
  width: min(52vw, 560px);
  height: auto;
  opacity: 1;
  pointer-events: none;
  user-select: none;
}

.owners-inner {
  position: relative;
  z-index: 1;
}

.owners-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
}

.owners-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 4.2vw, 3.25rem);
  font-weight: 400;
  line-height: 1.08;
}

.owners-badge {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 96px;
  height: 96px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.owners-badge-bg {
  position: absolute;
  inset: 8px;
  width: calc(100% - 16px);
  height: calc(100% - 16px);
  border-radius: 9999px;
  object-fit: cover;
}

.owners-emblem {
  position: relative;
  z-index: 1;
  width: 64px;
  height: auto;
  object-fit: contain;
}

.owners-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  align-items: end;
}

.owners-copy {
  padding-bottom: 56px;
}

.owners-divider {
  width: 48px;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.55);
  margin-top: 28px;
  margin-bottom: 28px;
}

.owners-paragraph {
  max-width: 460px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 13.5px;
  line-height: 1.65;
  margin-bottom: 20px;
}

.owners-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 10px;
  padding: 13px 28px;
  border-radius: 5px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12.5px;
  font-weight: 600;
  transition: background-color 0.2s ease;
}

.owners-cta:hover {
  background-color: var(--color-red-700);
}

.owners-media {
  display: flex;
  justify-content: center;
}

.owners-portrait {
  display: block;
  width: min(100%, 420px);
  aspect-ratio: 4 / 4.65;
  object-fit: cover;
  object-position: center top;
  border-top-left-radius: 14px;
  border-top-right-radius: 14px;
}

@media (min-width: 1024px) {
  .owners-section {
    padding-top: 84px;
  }

  .owners-header-row {
    margin-bottom: 12px;
  }

  .owners-badge {
    width: 112px;
    height: 112px;
    margin-right: 48px;
  }

  .owners-emblem {
    width: 74px;
  }

  .owners-grid {
    grid-template-columns: 1.1fr 0.9fr;
    gap: 48px;
  }

  .owners-copy {
    padding-bottom: 84px;
  }

  .owners-media {
    justify-content: flex-end;
  }
}
</style>
