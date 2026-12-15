<template>
  <section class="mission-section" aria-labelledby="about-mission-heading">
    <div class="container">
      <div class="origin-offset" data-aos="fade-up" data-aos-duration="800">
        <div class="origin-spine" aria-hidden="true">
          <span class="origin-spine-text">OPERATING SINCE 2024 // HOUSTON TX</span>
          <span class="origin-spine-line" />
        </div>

        <div class="origin-canvas">
          <span class="origin-year" aria-hidden="true">2024</span>
          <span class="origin-bg-word" aria-hidden="true">BUILD AMERICA</span>

          <div class="origin-top">
            <p id="about-mission-heading" class="eyebrow">HOW WE STARTED</p>
            <blockquote class="origin-quote">
              Founded by three brothers—Ross, Rowe, and Richard Rhett—SOLC was
              built to bring an &ldquo;old school&rdquo; standard of ownership
              back to Building America.
            </blockquote>
          </div>

          <div class="origin-bottom">
            <span class="origin-dash" aria-hidden="true" />
            <div>
              <p class="origin-body">
                Operating since 2024, the brothers established Sons of Liberty
                Construction to bring dedicated leadership, self-perform craft,
                and schedule certainty to onshore industrial projects across
                America.
              </p>
              <p class="origin-sig">Ross, Rowe &amp; Richard Rhett &mdash; Houston, TX</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mission-section {
  background-color: var(--color-white);
  padding-block: 64px 80px;
}

.origin-offset {
  position: relative;
  display: flex;
  gap: 28px;
  align-items: stretch;
  overflow: hidden;
  padding-block: 16px;
}

.origin-spine {
  display: none;
}

.origin-canvas {
  position: relative;
  flex: 1;
}

.origin-year {
  position: absolute;
  top: -16px;
  right: 0;
  font-family: var(--font-display);
  font-size: clamp(5rem, 15vw, 11rem);
  line-height: 0.85;
  color: #e8eaedff;
  pointer-events: none;
  user-select: none;
}

.origin-bg-word {
  position: absolute;
  bottom: -10px;
  left: 0;
  font-family: var(--font-display);
  font-size: clamp(3rem, 9vw, 6.5rem);
  line-height: 0.9;
  color: #e8eaedff;
  letter-spacing: -0.02em;
  pointer-events: none;
  user-select: none;
}

.origin-top {
  position: relative;
  z-index: 1;
  max-width: 740px;
  padding-left: 24px;
  border-left: 3px solid #dc2626;
  margin-bottom: 36px;
}

.eyebrow {
  color: #dc2626;
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-bottom: 14px;
}

.origin-quote {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 2.9vw, 2.3rem);
  font-weight: 400;
  line-height: 1.24;
}

.origin-bottom {
  position: relative;
  z-index: 1;
  max-width: 600px;
  margin-left: auto;
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.origin-dash {
  flex-shrink: 0;
  width: 32px;
  height: 2px;
  margin-top: 12px;
  background-color: #dc2626;
}

.origin-body {
  color: #475569;
  font-size: 16px;
  line-height: 1.72;
}

.origin-sig {
  color: #64748b;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  margin-top: 12px;
}

@media (min-width: 768px) {
  .origin-spine {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding-top: 6px;
    flex-shrink: 0;
  }

  .origin-spine-text {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    color: #94a3b8;
    font-family: monospace;
    font-size: 11px;
    letter-spacing: 0.16em;
  }

  .origin-spine-line {
    width: 1px;
    flex: 1;
    background-color: #e2e8f0;
  }
}

@media (min-width: 1024px) {
  .mission-section {
    padding-block: 80px 96px;
  }
}

@media (min-width: 1600px) {
  .mission-section {
    padding-block: 96px 116px;
  }

  .eyebrow {
    font-size: 14px;
  }

  .origin-top {
    max-width: 860px;
    padding-left: 30px;
    margin-bottom: 44px;
  }

  .origin-quote {
    font-size: 40px;
  }

  .origin-bottom {
    max-width: 680px;
  }

  .origin-body {
    font-size: 18px;
  }

  .origin-sig {
    font-size: 14.5px;
  }
}

@media (min-width: 2200px) {
  .origin-top {
    max-width: 960px;
  }

  .origin-quote {
    font-size: 46px;
  }

  .origin-body {
    font-size: 19.5px;
  }
}

@media (max-width: 575px) {
  .mission-section {
    padding-block: 48px 64px;
  }

  .origin-top {
    padding-left: 18px;
    margin-bottom: 28px;
  }

  .origin-bottom {
    gap: 14px;
  }

  .origin-dash {
    width: 22px;
  }

  .origin-body {
    font-size: 15px;
  }
}
</style>
