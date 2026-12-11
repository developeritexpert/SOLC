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
      wordsClass: 'equity-word',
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
  <section class="equity-section" aria-label="Leadership accountability">
    <div class="container equity-inner" data-aos="fade-up" data-aos-duration="800">
      <p ref="statementRef" class="equity-statement">
        Our best managers and sub-principals earn real equity and are paid on
        results. When you call about your schedule, the person who answers owns
        part of the outcome.
      </p>

      <NuxtLink to="/about" class="equity-cta">
        Meet the owners who run your work
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.equity-section {
  background-color: var(--color-white);
  padding-block: 76px 56px;
}

.equity-inner {
  max-width: 780px;
  text-align: center;
}

.equity-statement {
  color: #C7C7C7;
  font-size: clamp(1.25rem, 2.3vw, 1.65rem);
  font-weight: 400;
  line-height: 1.48;
  margin-bottom: 28px;
}

.equity-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 28px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 11.5px;
  font-weight: 600;

  position: relative;
  isolation: isolate;
  overflow: hidden;

  transition: color 0.3s ease;
}

.equity-cta::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: var(--color-red-700);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}

.equity-cta:hover::before {
  transform: scaleX(1);
}

@media (min-width: 1600px) {
  .equity-section {
    padding-block: 96px 72px;
  }

  .equity-inner {
    max-width: 1040px;
  }

  .equity-statement {
    font-size: 35px;
    margin-bottom: 36px;
  }

  .equity-cta {
    padding: 16px 36px;
    font-size: 14.5px;
  }
}

@media (min-width: 2200px) {
  .equity-section {
    padding-block: 116px 88px;
  }

  .equity-inner {
    max-width: 1320px;
  }

  .equity-statement {
    font-size: 40px;
    line-height: 1.44;
    margin-bottom: 44px;
  }

  .equity-cta {
    padding: 20px 44px;
    font-size: 17px;
    border-radius: 8px;
  }
}

@media(max-width:575px) {
  .equity-statement {
    font-size: 28px;
  }

  .equity-section {
    padding-block: 0;
    padding-top: 50px;
    padding-bottom: 30px;
  }
}

@media(max-width:375px) {
  .equity-statement {
    font-size: 20px;
  }
}
</style>
