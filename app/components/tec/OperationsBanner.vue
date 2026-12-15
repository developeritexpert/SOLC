<template>
  <section class="operations-section" aria-labelledby="tec-operations-heading">
    <div class="container">
      <div class="operations-card">
        <img src="/TEC/tec-operations-field.webp"
          alt="Heliostat mirror field and central tower at Tonopah Energy Center" class="operations-bg"
          width="1900" height="1069" loading="lazy" decoding="async">
        <div class="operations-overlay" aria-hidden="true" />

        <div class="operations-content " data-aos="fade-up" data-aos-duration="800">
          <h2 id="tec-operations-heading" class="operations-title">
            Reliable Operations. <br> Uncompromising <br> Safety.
          </h2>

          <p class="operations-copy">
            At TEC, we focus on responsible plant operations, equipment reliability, and
            protecting the people and infrastructure that keep the facility running.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.operations-section {
  background-color: var(--color-white);
  padding-top: 64px;
  padding-bottom: 40px;
}

.operations-card {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  min-height: 620px;
  background-color: var(--color-navy-950);
  display: flex;
}

.operations-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 62% 45%;
  display: block;
}

.operations-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg,
      rgba(4, 24, 48, 0.88) 0%,
      rgba(4, 24, 48, 0.56) 44%,
      rgba(4, 24, 48, 0.08) 100%),
    linear-gradient(180deg,
      rgba(4, 24, 48, 0.55) 0%,
      rgba(4, 24, 48, 0.08) 45%,
      rgba(4, 24, 48, 0.68) 100%);
}

.operations-content {
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  padding: 36px 26px;
}

.operations-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.8vw, 3rem);
  font-weight: 400;
  line-height: 1.08;
}

.operations-copy {
  max-width: 240px;
  align-self: flex-end;
  text-align: left;
  color: rgba(255, 255, 255, 0.9);
  font-size: 20px;
  line-height: 1.55;
}

@media (min-width: 768px) {
  .operations-card {
    min-height: 440px;
    border-radius: 24px;
  }

  .operations-bg {
    object-position: center 45%;
  }

  .operations-content {
    padding: 44px 42px;
  }

  .operations-copy {
    max-width: 390px;
    font-size: 20px;
  }
}

@media (min-width: 1024px) {
  .operations-section {
    padding-top: 84px;
    padding-bottom: 56px;
  }

  .operations-card {
    min-height: 480px;
  }

  .operations-content {
    padding: 52px 54px;
  }
}

@media (min-width: 1600px) {
  .operations-section {
    padding-top: 104px;
    padding-bottom: 68px;
  }

  .operations-card {
    min-height: 560px;
    border-radius: 28px;
  }

  .operations-content {
    padding: 64px 66px;
  }

  .operations-title {
    font-size: 70px;
  }

  .operations-copy {
    max-width: 580px;
    font-size: 36px;
  }
}

@media (min-width: 2200px) {
  .operations-section {
    padding-top: 128px;
    padding-bottom: 84px;
  }

  .operations-card {
    min-height: 670px;
    border-radius: 32px;
  }

  .operations-content {
    padding: 78px 80px;
  }

  .operations-title {
    font-size: 68px;
  }

  .operations-copy {
    max-width: 560px;
    font-size: 19.5px;
  }
}


@media(max-width:575px) {
  .operations-title {
    font-size: 45px
  }

  .operations-copy[data-v-b62bf7cf] {
    max-width: 280px;
    font-size: 18px;
  }
}

@media(max-width:375px) {
  .operations-title {
    font-size: 30px;
  }
}
</style>
