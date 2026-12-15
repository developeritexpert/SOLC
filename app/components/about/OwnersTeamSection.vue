<script setup lang="ts">
interface FounderCard {
  id: string
  name: string
  role: string
  image: string
  alt: string
  bio: string
}

const founders: FounderCard[] = [
  {
    id: 'ross-rhett',
    name: 'Ross Rhett',
    role: 'CEO',
    image: '/aboutus_page/ross-portrait.webp',
    alt: 'Ross Rhett, CEO of Sons of Liberty Construction',
    bio: 'An Army Vet that honorably served multiple tours for his country, he quickly transitioned into a professional career in the oil field - started at the bottom and within 5 years moved up to site manager. In 2022 Ross co-founded Independent Off-Shore Services and they are one of the fastest growing specialty services companies in the gulf. After seeing the importance of customer satisfaction and the opportunity for an on-shore industrial construction company, Sons of Liberty was born. Ross brings an immense amount of technical expertise, labor relationships, team building, management, all with customer success at the epicenter of his purpose.',
  },
  {
    id: 'rowe-rhett',
    name: 'Rowe Rhett',
    role: 'COO',
    image: '/aboutus_page/rowe-portrait.webp',
    alt: 'Rowe Rhett, COO of Sons of Liberty Construction',
    bio: 'A Mechanical Engineer by trade with a start in industrial machine production at Caterpillar. He continued to develop his engineering design skill set in joining Holmac as a heavy-truck manufacturing & design engineer. In 2016 he transitioned to Voith Paper entering as an R&D Engineer and exiting as the R&D Manager, this is where he refined his managerial skill set and expanded his design expertise to an international customer base. He brings his passion for systems, processes, design expertise, and project management to the Sons of Liberty brotherhood.',
  },
  {
    id: 'richard-rhett',
    name: 'Richard Rhett',
    role: 'Co-Founder',
    image: '/aboutus_page/richard-portrait.webp',
    alt: 'Richard Rhett, Co-Founder of Sons of Liberty Construction',
    bio: 'A Mechanical Engineer that turned into a serial entrepreneur. His professional start was as a junior engineer with the Dept. of Homeland Security, while quickly transitioning to a program manager for large civil projects. He left this role in 2014 to venture out and start multiple successful businesses. Learning valuable lessons in serving a wide variety of customers, growing and developing efficient teams, and managing explosive growth. In 2026 he has turned a new page in joining his brothers in Sons of Liberty Construction, bringing his passion for service, technology, automation, and civil construction experience.',
  },
]
</script>

<template>
  <section class="owners-team-section" aria-labelledby="about-owners-heading">
    <div class="container">
      <div class="founders-header" data-aos="fade-up" data-aos-duration="800">
        <div class="eyebrow-wrap">
          <span class="eyebrow">LEADERSHIP</span>
          <span class="eyebrow-line" aria-hidden="true" />
        </div>
        <h2 id="about-owners-heading" class="founders-title">
          Meet the Founders
        </h2>
      </div>

      <div class="founders-stack">
        <article
          v-for="(founder, idx) in founders"
          :key="founder.id"
          class="founder-card"
          data-aos="fade-up"
          data-aos-duration="800"
          :data-aos-delay="idx * 80"
        >
          <div class="founder-media">
            <img
              :src="founder.image"
              :alt="founder.alt"
              width="450"
              height="540"
              class="founder-img"
              loading="lazy"
              decoding="async"
            >
          </div>

          <div class="founder-content">
            <div class="founder-title-row">
              <h3 class="founder-name">{{ founder.name }}</h3>
              <span class="founder-role-combo">
                <span class="dash-sep" aria-hidden="true" />
                <span class="founder-role-navy">{{ founder.role }}</span>
              </span>
            </div>
            <p class="founder-bio">{{ founder.bio }}</p>
          </div>
        </article>
      </div>

      <div class="leadership-bar" data-aos="fade-up" data-aos-duration="700">
        <div class="leadership-bar-copy">
          <span class="bar-eyebrow">DIRECT INQUIRIES</span>
          <p class="bar-title">
            Ready to put owner-led execution behind your next schedule?
          </p>
        </div>

        <a href="mailto:info@solc.co" class="bar-mail-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span>info@solc.co</span>
          <span class="bar-arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.owners-team-section {
  background-color: #f8fafc;
  border-top: 1px solid #eef2f6;
  padding-block: 64px 96px;
}

.founders-header {
  margin-bottom: 36px;
}

.eyebrow-wrap {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 10px;
}

.eyebrow {
  color: #dc2626;
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.eyebrow-line {
  display: inline-block;
  width: 36px;
  height: 1px;
  background-color: rgba(220, 38, 38, 0.45);
}

.founders-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.6vw, 2.75rem);
  font-weight: 400;
  line-height: 1.12;
}

.founders-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.founder-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: center;
  padding: 20px;
  border-radius: 16px;
  background-color: var(--color-white);
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 14px rgba(8, 27, 51, 0.035);
  transition: border-color 0.22s ease, box-shadow 0.22s ease, transform 0.22s ease;
}

.founder-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 12px 30px rgba(8, 27, 51, 0.08);
  transform: translateY(-2px);
}

.founder-media {
  overflow: hidden;
  border-radius: 12px;
  background-color: #16181b;
  aspect-ratio: 5 / 6;
  max-width: 300px;
  width: 100%;
  margin-inline: auto;
}

.founder-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.founder-card:hover .founder-img {
  transform: scale(1.03);
}

.founder-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  width: 100%;
}

.founder-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding-bottom: 14px;
  margin-bottom: 16px;
  border-bottom: 1px solid #eef2f6;
}

.founder-role-combo {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.dash-sep {
  display: inline-block;
  width: 22px;
  height: 1.5px;
  background-color: #dc2626;
  transition: width 0.25s ease;
}

.founder-card:hover .dash-sep {
  width: 30px;
}

.founder-role-navy {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 6px;
  background-color: var(--color-navy-900);
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 11.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.founder-name {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 2.5vw, 2.05rem);
  font-weight: 400;
  line-height: 1.15;
}

.founder-bio {
  color: #475569;
  font-size: 15px;
  line-height: 1.72;
  max-width: 68ch;
}

.leadership-bar {
  margin-top: 24px;
  padding: 20px 28px;
  border-radius: 12px;
  background-color: var(--color-white);
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 14px rgba(8, 27, 51, 0.035);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.leadership-bar-copy {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.bar-eyebrow {
  color: #dc2626;
  font-family: var(--font-display);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.bar-title {
  color: var(--color-navy-900);
  font-family: var(--font-display);
  font-size: 17px;
  line-height: 1.3;
}

.bar-mail-btn {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 10px 18px;
  border-radius: 8px;
  background-color: var(--color-navy-900);
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 14px;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.bar-mail-btn:hover {
  background-color: #dc2626;
  transform: translateY(-1px);
}

.bar-arrow {
  transition: transform 0.2s ease;
}

.bar-mail-btn:hover .bar-arrow {
  transform: translateX(3px);
}

@media (min-width: 768px) {
  .founder-card {
    grid-template-columns: 235px 1fr;
    gap: 32px;
    padding: 24px 32px 24px 24px;
  }

  .founder-media {
    max-width: none;
    margin-inline: 0;
  }

  .leadership-bar {
    flex-direction: row;
    align-items: center;
  }
}

@media (min-width: 1024px) {
  .owners-team-section {
    padding-block: 76px 112px;
  }

  .founder-card {
    grid-template-columns: 255px 1fr;
    gap: 36px;
    padding: 26px 36px 26px 26px;
  }

  .founder-bio {
    font-size: 15px;
  }
}

@media (min-width: 1600px) {
  .owners-team-section {
    padding-block: 96px 132px;
  }

  .eyebrow {
    font-size: 14px;
  }

  .founders-title {
    font-size: 52px;
  }

  .founders-stack {
    gap: 30px;
  }

  .founder-card {
    grid-template-columns: 285px 1fr;
    gap: 44px;
    padding: 30px 44px 30px 30px;
  }

  .founder-role-navy {
    font-size: 13px;
    padding: 6px 14px;
  }

  .founder-name {
    font-size: 34px;
  }

  .founder-bio {
    font-size: 16px;
    line-height: 1.75;
  }

  .leadership-bar {
    margin-top: 28px;
    padding: 24px 32px;
  }

  .bar-eyebrow {
    font-size: 12px;
  }

  .bar-title {
    font-size: 20px;
  }

  .bar-mail-btn {
    padding: 12px 22px;
    font-size: 15.5px;
  }
}

@media (max-width: 575px) {
  .owners-team-section {
    padding-block: 48px 72px;
  }

  .founder-card {
    padding: 16px;
    gap: 18px;
  }

  .founder-bio {
    font-size: 15px;
  }
}
</style>
