<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

const statementRef = ref<HTMLElement | null>(null)

let ctx: gsap.Context | undefined
let split: SplitText | undefined

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger, SplitText)

  ctx = gsap.context(() => {
    if (!statementRef.value) return

    split = SplitText.create(statementRef.value, {
      type: 'words',
      wordsClass: 'statement-word',
      aria: 'none',
    })

    gsap.fromTo(
      split.words,
      {
        color: '#C7C7C7',
      },
      {
        color: '#000000',
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: {
          trigger: statementRef.value,
          start: 'top 85%',
          end: 'bottom 45%',
          scrub: 1,
        },
      }
    )
  })
})

onUnmounted(() => {
  ctx?.revert()
  split?.revert()
})
</script>

<template>
  <section class="accountability-section" aria-labelledby="accountability-intro-heading">
    <span class="watermark-text" aria-hidden="true">SONS</span>

    <div class="container accountability-inner" data-aos="fade-up" data-aos-duration="800">
      <p id="accountability-intro-heading" class="eyebrow">
        One Contract. One Accountability Chain.
      </p>

      <p ref="statementRef" class="statement">
        SOLC self-performs the trades on your critical path, one company owning
        the schedule, the quality and the safety record from first dirt to
        turnover. Our crews pour the foundations, erect the steel, run the pipe,
        pull and terminate the cable, set equipment, and fabricate in our own
        shops.
      </p>

      <p class="cta-substrip">One Contract · One Schedule · One Call</p>

      <NuxtLink to="/about" class="cta-btn">
        Meet the owners who run your work
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.accountability-section {
  position: relative;
  overflow: hidden;
  background-color: var(--color-white);
  padding-block: 88px 72px;
}

.watermark-text {
  position: absolute;
  top: -18px;
  left: -12px;
  font-family: var(--font-display);
  font-size: clamp(5rem, 11vw, 9.5rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  line-height: 0.9;
  color: transparent;
  background: linear-gradient(var(--color-watermark), var(--color-watermark));
  -webkit-background-clip: text;
  background-clip: text;
  pointer-events: none;
  user-select: none;
}

.accountability-inner {
  position: relative;
  z-index: 1;
  max-width: 820px;
  text-align: center;
}

.eyebrow {
  color: var(--color-red-600);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 400;
  margin-bottom: 18px;
}

.statement {
  color: #C7C7C7;
  font-size: clamp(1.15rem, 2.15vw, 1.5rem);
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.02em;
  margin-bottom: 16px;
}

.cta-substrip {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 28px;
}

.cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 28px;
  border-radius: 5px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: -0.02em;

  position: relative;
  isolation: isolate;
  overflow: hidden;
  transition: color 0.3s ease;
}

.cta-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  background-color: var(--color-red-700);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
  z-index: -1;
}

.cta-btn:hover::before {
  transform: scaleX(1);
}

@media (min-width: 1600px) {
  .accountability-section {
    padding-block: 108px 88px;
  }

  .watermark-text {
    font-size: 11.5rem;
  }

  .accountability-inner {
    max-width: 1040px;
  }

  .eyebrow {
    font-size: 26px;
    margin-bottom: 22px;
  }

  .statement {
    font-size: 29px;
    margin-bottom: 40px;
  }

  .cta-btn {
    padding: 20px 37px;
    font-size: 16px;
  }
}

@media (min-width: 2200px) {
  .accountability-section {
    padding-block: 132px 108px;
  }

  .watermark-text {
    font-size: 14rem;
  }

  .accountability-inner {
    max-width: 1280px;
  }

  .eyebrow {
    font-size: 24px;
    margin-bottom: 26px;
  }

  .statement {
    font-size: 36px;
    line-height: 1.46;
    margin-bottom: 48px;
  }

  .cta-btn {
    padding: 20px 44px;
    border-radius: 8px;
    font-size: 18px;
  }
}

@media(max-width:575px) {
  .accountability-section {
    padding-block: 60px;
  }

  .eyebrow {
    font-size: 24px;
    max-width: 250px;
    margin-inline: auto;
    line-height: 1.2;
  }

  .statement {
    font-size: 24px;
  }
}

@media(max-width:375px) {
  .statement {
    font-size: 17px;
  }
}
</style>
