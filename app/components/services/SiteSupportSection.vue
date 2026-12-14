<script setup lang="ts">
const logisticsItems = [
  {
    title: 'Crew parking & shuttles',
    description: 'Remote lots and shuttle service to the gate, running every shift.',
    icon: 'bus',
  },
  {
    title: 'Surge manpower',
    description: 'Crews mobilized fast for 12-hour day and night shifts.',
    icon: 'users',
  },
  {
    title: 'Laydown & material handling',
    description: 'Yards, receiving and staging for steel, pipe and equipment.',
    icon: 'layers',
  },
  {
    title: 'Site safety support',
    description: "Safety personnel and programs that plug into the owner's HSE plan.",
    icon: 'shield',
  },
  {
    title: 'Drone mapping',
    description: 'Site surveys and progress capture from the air.',
    icon: 'drone',
  },
]
</script>

<template>
  <section class="site-support-section" aria-labelledby="site-support-heading">
    <div class="container">
      <div class="support-header" data-aos="fade-up" data-aos-duration="800">
        <p class="support-eyebrow">CAMPUS EXECUTION</p>
        <h2 id="site-support-heading" class="support-heading">
          Site Support &amp; Logistics
        </h2>
        <p class="support-body">
          Big campuses don't stall on steel alone. They stall on parking, transport and
          people. SOLC runs the site support that keeps thousands of workers moving, so
          the trades can stay on the critical path.
        </p>
      </div>

      <div class="support-grid" data-aos="fade-up" data-aos-duration="800">
        <article v-for="item in logisticsItems" :key="item.title" class="support-card">
          <div class="support-icon-wrap" aria-hidden="true">
            <svg v-if="item.icon === 'bus'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M8 6v6" /><path d="M15 6v6" /><path d="M2 12h19.6" /><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" /><circle cx="7" cy="18" r="2" /><path d="M9 18h5" /><circle cx="16" cy="18" r="2" />
            </svg>
            <svg v-else-if="item.icon === 'users'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <svg v-else-if="item.icon === 'layers'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" /><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" /><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
            </svg>
            <svg v-else-if="item.icon === 'shield'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" />
            </svg>
            <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 10v4" /><path d="M2 10h20" /><circle cx="5" cy="7" r="2" /><circle cx="19" cy="7" r="2" /><circle cx="5" cy="17" r="2" /><circle cx="19" cy="17" r="2" /><rect x="9" y="9" width="6" height="6" rx="1" />
            </svg>
          </div>
          <h3 class="support-title">{{ item.title }}</h3>
          <p class="support-desc">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.site-support-section {
  background-color: var(--color-white);
  padding-block: 56px 72px;
}

.support-header {
  max-width: 720px;
  margin: 0 auto 40px;
  text-align: center;
}

.support-eyebrow {
  color: #dc2626;
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.support-heading {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.85rem, 3.4vw, 2.5rem);
  font-weight: 400;
  line-height: 1.15;
  margin-bottom: 14px;
}

.support-body {
  color: #475569;
  font-size: 16px;
  line-height: 1.65;
}

.support-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.support-card {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 24px 20px;
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
}

.support-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 12px 28px rgba(8, 27, 51, 0.06);
  transform: translateY(-2px);
}

.support-icon-wrap {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background-color: rgba(220, 38, 38, 0.08);
  color: #dc2626;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}

.support-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 400;
  line-height: 1.25;
  margin-bottom: 6px;
}

.support-desc {
  color: #475569;
  font-size: 14px;
  line-height: 1.55;
}

@media (min-width: 768px) {
  .support-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .site-support-section {
    padding-block: 68px 84px;
  }

  .support-grid {
    grid-template-columns: repeat(5, 1fr);
  }
}
</style>
