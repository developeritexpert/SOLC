<script setup lang="ts">
const route = useRoute()

const initialSubject =
  typeof route.query.subject === 'string' && route.query.subject.trim()
    ? `${route.query.subject.trim()} — `
    : ''

const form = reactive({
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  companyName: '',
  message: initialSubject,
})

const submitted = ref(false)

function handleSubmit() {
  if (!form.firstName.trim() || !form.lastName.trim() || !form.phone.trim() || !form.email.trim()) {
    return
  }
  submitted.value = true
}
</script>

<template>
  <section class="message-form-section" aria-labelledby="send-message-heading">
    <div class="container-fluid">
      <div class="form-card">
        <div class="form-grid" data-aos="fade-up" data-aos-duration="800">
          <div class="form-left">
            <h2 id="send-message-heading" class="form-heading">
              Send Us a Message
            </h2>
          </div>

          <div class="form-right">
            <p class="form-intro">
              Fill out the form below and a member of our team will get back to
              you as soon as possible. Please provide as much detail as possible
              so we can better assist you.
            </p>


          </div>
        </div>
        <div class="bottom-form-wrap" data-aos="fade-up" data-aos-duration="800">
          <form class="contact-form" @submit.prevent="handleSubmit">
            <div class="field-row">
              <input v-model="form.firstName" type="text" required aria-label="First Name" placeholder="First Name*"
                class="field-input">
              <input v-model="form.lastName" type="text" required aria-label="Last Name" placeholder="Last Name*"
                class="field-input">
            </div>

            <div class="field-row">
              <input v-model="form.phone" type="tel" required aria-label="Phone" placeholder="Phone*"
                class="field-input">
              <input v-model="form.email" type="email" required aria-label="Email" placeholder="Email*"
                class="field-input">
            </div>

            <input v-model="form.companyName" type="text" aria-label="Company Name" placeholder="Company Name"
              class="field-input">

            <textarea v-model="form.message" rows="6" aria-label="Message" placeholder="Message"
              class="field-input field-textarea" />

            <div class="submit-row">
              <button type="submit" class="submit-btn">
                Send A Request
              </button>
            </div>

            <p v-if="submitted" class="form-status" role="status">
              Thank you. Your message has been received and our team will reach out shortly.
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bottom-form-wrap {
  max-width: 1200px;
  margin-inline: auto;
}

.message-form-section {
  background-color: var(--color-white);
  padding-block: 32px 84px;
}

.form-card {
  max-width: 100%;
  margin-inline: auto;
  background-color: #f4f6f9;
  border-radius: 20px;
  padding: 44px 24px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

.form-heading {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.45rem, 2.4vw, 1.9rem);
  font-weight: 400;
  line-height: 1.18;
}

.form-intro {
  color: #64748b;
  font-size: 18px;
  line-height: 1.62;
  max-width: 600px;
  margin-bottom: 34px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

.field-input {
  width: 100%;
  background-color: var(--color-white);
  border: unset;
  border-radius: 8px;
  padding: 22px 18px;
  font-family: inherit;
  font-size: 15px;
  color: var(--color-text-dark);
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.field-input::placeholder {
  color: #818B93;
}

.field-input:hover {
  border-color: #94a3b800;
}

.field-input:focus {
  border-color: unset;
  box-shadow: unset;
}

.field-textarea {
  resize: vertical;
  min-height: 130px;
}

.submit-row {
  margin-top: 8px;
}

.submit-btn {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  padding: 15px 27px;
  border-radius: 5px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12px;
  font-weight: 600;
  transition: color 0.3s ease;
}

.submit-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: var(--color-red-700);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}

.submit-btn:hover::before {
  transform: scaleX(1);
}

.form-status {
  color: #0b2d56;
  font-size: 12.5px;
  font-weight: 500;
}

@media (min-width: 640px) {
  .field-row {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 768px) {
  .form-card {
    padding: 56px 52px;
  }

  .form-grid {
    grid-template-columns: 270px 1fr;
    gap: 48px;
    align-items: start;
  }
}

@media (min-width: 1600px) {
  .message-form-section {
    padding-block: 44px 104px;
  }

  .form-card {
    max-width: 100%;
    padding: 72px 68px;
    border-radius: 26px;
  }

  .form-grid {
    grid-template-columns: 540px 1fr;
    gap: 64px;
  }

  .form-heading {
    font-size: 50px;
  }

  .form-intro {
    font-size: 20px;
    margin-bottom: 42px;
  }

  .contact-form,
  .field-row {
    gap: 18px;
  }

  .field-input {
    padding: 30px 22px;
    border-radius: 10px;
    font-size: 20px;
  }

  .field-textarea {
    min-height: 160px;
  }

  .submit-btn {
    padding: 16px 34px;
    font-size: 15px;
  }

  .form-status {
    font-size: 15px;
  }
}

@media (min-width: 2200px) {
  .message-form-section {
    padding-block: 56px 128px;
  }

  .form-card {
    max-width: 100%;
    padding: 88px 84px;
    border-radius: 32px;
  }

  .form-grid {
    grid-template-columns: 420px 1fr;
    gap: 80px;
  }

  .form-heading {
    font-size: 48px;
  }

  .form-intro {
    font-size: 19px;
    margin-bottom: 52px;
  }

  .contact-form,
  .field-row {
    gap: 22px;
  }

  .field-input {
    padding: 22px 26px;
    border-radius: 12px;
    font-size: 19px;
  }

  .field-textarea {
    min-height: 195px;
  }

  .submit-btn {
    padding: 20px 42px;
    border-radius: 8px;
    font-size: 18px;
  }

  .form-status {
    font-size: 18.5px;
  }
}

@media(max-width:1599px) {
  .form-heading {
    font-size: 40px;
  }

  .form-grid {
    grid-template-columns: 460px 1fr;
  }

  .bottom-form-wrap {
    max-width: 900px;
    margin-inline: auto;
  }
}

@media(max-width:1199px) {
  .form-grid {
    grid-template-columns: 340px 1fr;
  }

  .form-intro {
    font-size: 15px;
  }

  .form-heading {
    font-size: 34px;
  }
}

@media(max-width:991px) {
  .form-grid {
    grid-template-columns: 170px 1fr;
  }

  .form-heading {
    font-size: 32px;
  }
}

@media(max-width:575px) {
  .form-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .form-heading {
    font-size: 35px;
  }

  .field-input {
    padding: 19px 18px;
    font-size: 13px;
  }

  .form-card {
    padding: 35px 14px;

  }
}
</style>
