<script setup lang="ts">
const form = reactive({
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  companyName: '',
  message: '',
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
    <div class="container">
      <div class="form-card">
        <div class="form-grid">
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

            <form class="contact-form" @submit.prevent="handleSubmit">
              <div class="field-row">
                <input
                  v-model="form.firstName"
                  type="text"
                  required
                  aria-label="First Name"
                  placeholder="First Name*"
                  class="field-input"
                >
                <input
                  v-model="form.lastName"
                  type="text"
                  required
                  aria-label="Last Name"
                  placeholder="Last Name*"
                  class="field-input"
                >
              </div>

              <div class="field-row">
                <input
                  v-model="form.phone"
                  type="tel"
                  required
                  aria-label="Phone"
                  placeholder="Phone*"
                  class="field-input"
                >
                <input
                  v-model="form.email"
                  type="email"
                  required
                  aria-label="Email"
                  placeholder="Email*"
                  class="field-input"
                >
              </div>

              <input
                v-model="form.companyName"
                type="text"
                aria-label="Company Name"
                placeholder="Company Name"
                class="field-input"
              >

              <textarea
                v-model="form.message"
                rows="6"
                aria-label="Message"
                placeholder="Message"
                class="field-input field-textarea"
              />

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
    </div>
  </section>
</template>

<style scoped>
.message-form-section {
  background-color: var(--color-white);
  padding-block: 32px 84px;
}

.form-card {
  max-width: 960px;
  margin-inline: auto;
  background-color: #f4f6f9;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 44px 24px;
  box-shadow: 0 10px 30px rgba(17, 50, 81, 0.04);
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
  font-size: 12.5px;
  line-height: 1.62;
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
  border: 1.5px solid #cbd5e1;
  border-radius: 8px;
  padding: 15px 18px;
  font-family: inherit;
  font-size: 13px;
  color: var(--color-text-dark);
  outline: none;
  box-shadow: 0 1px 2px rgba(17, 50, 81, 0.04);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.field-input::placeholder {
  color: #64748b;
}

.field-input:hover {
  border-color: #94a3b8;
}

.field-input:focus {
  border-color: var(--color-navy-900);
  box-shadow: 0 0 0 3px rgba(17, 50, 81, 0.1);
}

.field-textarea {
  resize: vertical;
  min-height: 130px;
}

.submit-row {
  margin-top: 8px;
}

.submit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  padding: 12px 24px;
  border-radius: 5px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12px;
  font-weight: 600;
  transition: background-color 0.2s ease;
}

.submit-btn:hover {
  background-color: var(--color-red-700);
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
    max-width: 1280px;
    padding: 72px 68px;
    border-radius: 26px;
  }

  .form-grid {
    grid-template-columns: 340px 1fr;
    gap: 64px;
  }

  .form-heading {
    font-size: 38px;
  }

  .form-intro {
    font-size: 15.5px;
    margin-bottom: 42px;
  }

  .contact-form,
  .field-row {
    gap: 18px;
  }

  .field-input {
    padding: 18px 22px;
    border-radius: 10px;
    font-size: 15.5px;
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
    max-width: 1600px;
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
</style>
