<template>
  <section class="why-solc-section" aria-labelledby="why-solc-heading">
    <div class="container why-solc-grid">
      <div class="why-solc-media">
        <img src="/aboutus_page/why-solc-piping.avif" alt="Stainless steel insulated industrial piping"
          class="why-solc-img">
      </div>

      <div class="why-solc-copy" data-aos="fade-up" data-aos-duration="800">
        <p class="eyebrow">WHY SOLC</p>
        <h2 id="why-solc-heading" class="why-solc-title">
          One Contract. One
          Accountability <br>
          Chain.
        </h2>

        <p class="why-solc-paragraph">
          Most industrial schedules die in the hand-offs: the steel sub waiting
          on the civil sub, the pipe crew waiting on both, three companies
          pointing at each other. We took the hand-offs out. SOLC crews pour the
          foundations, erect the steel, run the pipe and fabricate the spools,
          and the same people who signed the contract supervise the trades we buy.
        </p>

        <p class="why-solc-paragraph">
          Our best managers and sub-principals earn real equity and are paid on
          results. When you call about your schedule, the person who answers
          owns part of the outcome.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why-solc-section {
  background-color: var(--color-white);
  padding-block: 36px 72px;
}

.why-solc-media img {
  height: 100%;
}

.why-solc-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
  align-items: stretch;
}

.why-solc-img {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1.05;
  object-fit: cover;
  border-radius: 16px;
}

.why-solc-copy {
  text-align: center;
}

.eyebrow {
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.why-solc-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 3.2vw, 2.4rem);
  font-weight: 400;
  line-height: 1.12;
  margin-bottom: 20px;
}

.why-solc-paragraph {
  color: #475569;
  font-size: 16px;
  line-height: 1.65;
  margin-bottom: 16px;
  max-width: 600px;
}

.why-solc-paragraph:last-child {
  margin-bottom: 0;
}

@media (min-width: 768px) {
  .why-solc-grid {
    grid-template-columns: 0.95fr 1.05fr;
    gap: 52px;
  }

  .why-solc-copy {
    text-align: left;
  }
}

@media (min-width: 1600px) {
  .why-solc-section {
    padding-block: 48px 92px;
  }

  .why-solc-grid {
    gap: 72px;
  }

  .why-solc-img {
    border-radius: 20px;
  }

  .eyebrow {
    font-size: 26px;
    margin-bottom: 16px;
  }

  .why-solc-title {
    font-size: 60px;
    margin-bottom: 24px;
  }

  .why-solc-paragraph {
    font-size: 20px;
    margin-bottom: 20px;
  }
}

@media (min-width: 2200px) {
  .why-solc-section {
    padding-block: 64px 112px;
  }

  .why-solc-grid {
    gap: 92px;
  }

  .why-solc-img {
    border-radius: 24px;
  }

  .eyebrow {
    font-size: 18.5px;
    margin-bottom: 18px;
  }

  .why-solc-title {
    font-size: 60px;
    margin-bottom: 28px;
  }

  .why-solc-paragraph {
    font-size: 19px;
    line-height: 1.68;
    margin-bottom: 24px;
  }
}


@media(max-width:1599px) {
  .why-solc-title {
    font-size: 50px;
  }

  .eyebrow {
    font-size: 18px;
  }
}

@media(max-width:991px) {
  .why-solc-title {
    font-size: 40px;
  }

  .why-solc-paragraph {
    font-size: 16px;
  }

  .why-solc-grid {
    gap: 25px;
  }


}

@media(max-width:575px) {
  .why-solc-title {
    font-size: 34px;
  }
}
</style>
