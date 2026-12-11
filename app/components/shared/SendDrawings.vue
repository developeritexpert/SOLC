<script setup lang="ts">
const email = ref('')
const project = ref('')
const submitted = ref(false)

function handleSubmit() {
  if (!email.value.trim() || !project.value.trim()) return
  submitted.value = true
}
</script>

<template>
  <section id="send-drawings" class="drawings-section" aria-labelledby="send-drawings-heading">
    <!-- Subtle left-side geometric pattern from Figma -->
    <img src="/common/drawings-card-pattern.png" alt="" aria-hidden="true" class="drawings-pattern" loading="lazy" decoding="async">

    <div class="container drawings-inner" data-aos="fade-up" data-aos-duration="800">
      <div class="drawings-header">
        <h2 id="send-drawings-heading" class="drawings-title">
          Send Us The<br>
          Drawings.
        </h2>

        <p class="drawings-copy">
          Budget pricing in days, hard numbers in a week, crews on site when the PO lands.
          Call Ross Rhett at
          <a href="tel:+19019791563" class="drawings-link">+1 901-979-1563</a>
          or write
          <a href="mailto:info@solc.co" class="drawings-link">info@solc.co</a>.
        </p>
      </div>

      <form class="drawings-form" @submit.prevent="handleSubmit">
        <div class="form-line">
          <label for="drawings-email" class="form-phrase">Hi, my email is</label>
          <input id="drawings-email" v-model="email" type="email" required placeholder="your@email"
            class="inline-input email-input">
          <label for="drawings-project" class="form-phrase">I'm writing about</label>
        </div>

        <div class="form-line form-line-bottom">
          <input id="drawings-project" v-model="project" type="text" required placeholder="Your Project"
            class="inline-input project-input">

          <button type="submit" class="submit-btn">
            <span>Submit</span>
            <img src="/common/send-arrow.svg" alt="" aria-hidden="true" class="submit-icon" width="16" height="14">
          </button>
        </div>

        <p v-if="submitted" class="form-status" role="status">
          Thank you. Our estimating team will reach out shortly.
        </p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.drawings-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-navy-950);
  padding-top: 56px;
  padding-bottom: 12px;
}

.drawings-pattern {
  position: absolute;
  left: -40px;
  bottom: -20px;
  width: 340px;
  height: auto;
  opacity: 0.08;
  pointer-events: none;
  user-select: none;
}

.drawings-inner {
  position: relative;
  z-index: 1;
}

.drawings-header {
  display: flex;
  flex-direction: column;
  gap: 18px;
  justify-content: space-between;
  margin-bottom: 36px;
}

.drawings-title {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: clamp(2.45rem, 9.5vw, 3.5rem);
  font-weight: 400;
  line-height: 1.06;
}

.drawings-copy {
  max-width: 390px;
  color: rgba(255, 255, 255, 0.84);
  font-size: 14px;
  line-height: 1.6;
}

.drawings-link {
  color: var(--color-white);
  text-decoration: underline;
  text-underline-offset: 3px;
  white-space: nowrap;
}

.drawings-form {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: baseline;
  gap: 12px 10px;
  max-width: 960px;
  margin-inline: auto;
}

.form-line {
  display: contents;
}

.form-line-bottom {
  display: contents;
}

.form-phrase {
  color: var(--color-white);
  font-size: clamp(0.95rem, 4vw, 1.1rem);
  font-weight: 400;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.inline-input {
  width: 100%;
  min-width: 0;
  background: transparent;
  border: 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.22);
  color: var(--color-white);
  font-family: inherit;
  font-size: clamp(0.95rem, 4vw, 1.1rem);
  font-weight: 400;
  padding-bottom: 4px;
  outline: none;
  transition: border-color 0.2s ease;
}

.inline-input::placeholder {
  color: rgba(255, 255, 255, 0.34);
}

.inline-input:focus {
  border-bottom-color: rgba(255, 255, 255, 0.72);
}

.email-input,
.project-input {
  width: 100%;
}

.submit-btn {
  grid-column: 1 / -1;
  justify-self: start;
  margin-top: 4px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 15px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.04);
  color: var(--color-white);
  font-size: 11px;
  font-weight: 500;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.submit-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.55);
}

.submit-icon {
  width: 10px;
  height: 10px;
  object-fit: contain;
}

.form-status {
  grid-column: 1 / -1;
  margin-top: 8px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 13px;
}

@media (min-width: 768px) {
  .drawings-section {
    padding-top: 88px;
  }

  .drawings-header {
    flex-direction: row;
    align-items: flex-start;
    gap: 24px;
    margin-bottom: 56px;
  }

  .drawings-title {
    font-size: clamp(2.15rem, 4.2vw, 3.5rem);
    line-height: 1.08;
  }

  .form-phrase {
    font-weight: 500;
  }

  .drawings-form {
    display: block;
  }

  .form-line {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 16px 22px;
    margin-bottom: 28px;
  }

  .form-line-bottom {
    align-items: center;
    margin-bottom: 0;
  }

  .form-phrase,
  .inline-input {
    font-size: clamp(1.1rem, 2.5vw, 1.85rem);
  }

  .inline-input {
    width: auto;
    padding-bottom: 8px;
  }

  .email-input {
    width: min(100%, 310px);
  }

  .project-input {
    flex: 1 1 320px;
    min-width: 240px;
  }

  .submit-btn {
    margin-top: 0;
    gap: 10px;
    padding: 13px 28px;
    font-size: 14px;
  }

  .submit-icon {
    width: 16px;
    height: 14px;
  }

  .form-status {
    margin-top: 18px;
  }
}

@media (min-width: 1600px) {
  .drawings-section {
    padding-top: 108px;
    padding-bottom: 20px;
  }

  .drawings-pattern {
    width: 420px;
  }

  .drawings-header {
    margin-bottom: 68px;
  }

  .drawings-title {
    font-size: 80px;
  }

  .drawings-copy {
    max-width: 480px;
    font-size: 24px;
  }

  .drawings-form {
    max-width: 1180px;
  }

  .form-phrase,
  .inline-input {
    font-size: 35px;
  }

  .email-input {
    width: min(100%, 380px);
  }

  .submit-btn {
    padding: 16px 34px;
    font-size: 16.5px;
  }
}

@media (min-width: 2200px) {
  .drawings-section {
    padding-top: 132px;
    padding-bottom: 28px;
  }

  .drawings-pattern {
    width: 520px;
  }

  .drawings-header {
    margin-bottom: 84px;
  }

  .drawings-title {
    font-size: 82px;
  }

  .drawings-copy {
    max-width: 580px;
    font-size: 20.5px;
  }

  .drawings-form {
    max-width: 1460px;
  }

  .form-line {
    gap: 20px 28px;
    margin-bottom: 36px;
  }

  .form-phrase,
  .inline-input {
    font-size: 42px;
  }

  .email-input {
    width: min(100%, 460px);
  }

  .submit-btn {
    padding: 20px 42px;
    font-size: 19.5px;
  }

  .submit-icon {
    width: 20px;
    height: 18px;
  }
}

@media(max-width:575px) {
  .drawings-title {
    font-size: 50px;
  }

  .drawings-copy {
    font-size: 18px;
  }
}

@media(max-width:375px) {
  .drawings-title {
    font-size: 30px;
  }

  .drawings-copy {
    font-size: 15px;
  }
}
</style>
