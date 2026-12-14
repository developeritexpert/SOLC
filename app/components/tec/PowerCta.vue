<template>
  <section id="power-cta" class="drawings-section" aria-labelledby="power-cta-heading">
<!--   <img src="/common/drawings-card-pattern.png" alt="" aria-hidden="true" class="drawings-pattern" loading="lazy" decoding="async">
-->
    <div class="container drawings-inner" data-aos="fade-up" data-aos-duration="800">
      <div class="drawings-header">
        <h2 id="power-cta-heading" class="drawings-title">
          Need Power?<br>
          Let's Build It.
        </h2>

        <p class="drawings-copy">
          Data centers, industrial campuses and utilities need new generation faster
          than the grid can deliver it. Sons of Liberty Energy develops, restores and
          builds power generation, from concentrated solar and storage to
          turbine-based bridge power. Bring us your site, your load and your timeline.
        </p>

        <div class="power-cta-actions">
          <NuxtLink to="/contact-us?subject=Power+generation" class="submit-btn">
            <span>Discuss a Power Project</span>
            <img src="/common/send-arrow.svg" alt="" aria-hidden="true" class="submit-icon" width="16" height="14">
          </NuxtLink>

          <p class="power-contact-line">
            Call
            <a href="tel:+19019791563" class="drawings-link">+1 901-979-1563</a>
            or write
            <a href="mailto:info@solc.co" class="drawings-link">info@solc.co</a>.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.drawings-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-block: 72px 84px;
}

.drawings-pattern {
  position: absolute;
  top: 0;
  left: 0;
  width: min(38vw, 420px);
  height: auto;
  opacity: 0.65;
  pointer-events: none;
  user-select: none;
}

.drawings-inner {
  position: relative;
  z-index: 1;
}

.drawings-header {
  max-width: 760px;
}

.drawings-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 400;
  line-height: 1.08;
  margin-bottom: 18px;
}

.drawings-copy {
  color: #475569;
  font-size: 16px;
  line-height: 1.65;
  margin-bottom: 28px;
}

.power-cta-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}

.submit-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 14px;
  font-weight: 600;
  transition: background-color 0.25s ease, transform 0.25s ease;
}

.submit-btn:hover {
  background-color: var(--color-red-700);
  transform: translateY(-1px);
}

.submit-icon {
  filter: brightness(0) invert(1);
}

.power-contact-line {
  color: #475569;
  font-size: 15px;
  line-height: 1.5;
}

.drawings-link {
  color: #dc2626;
  font-weight: 600;
}

.drawings-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
