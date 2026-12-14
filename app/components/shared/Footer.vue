<script setup lang="ts">
const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Tonopah Energy Center', to: '/tonopahenergycenter' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact-us' },
]

const serviceLinks = [
  { label: 'Construction', id: 'construction' },
  { label: 'Maintenance', id: 'maintenance' },
  { label: 'Decommissioning', id: 'decommissioning' },
  { label: 'Electric Power', id: 'electric-power' },
  { label: 'Underground Utility', id: 'underground-utility' },
  { label: 'Renewables', id: 'renewables' },
  { label: 'Broadband', id: 'broadband' },
  { label: 'Specialty', id: 'specialty' },
  { label: 'Utility Performance Solutions', id: 'utility-performance-solutions' },
  { label: 'Engineering', id: 'engineering' },
  { label: 'Concrete Solutions', id: 'concrete-solutions' },
]
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <!-- Brand Column -->
        <div class="footer-brand">
          <NuxtLink to="/" aria-label="Sons of Liberty Construction Home" class="footer-logo-link">
            <img src="/common/solc-logo.png" alt="Sons of Liberty Construction" class="footer-logo-img" width="74"
              height="68">
          </NuxtLink>

          <p class="footer-summary">
            SOLC is a top-tier team delivering turn-key construction, maintenance
            and decommissioning across space and launch infrastructure, data
            centers and chip fabs, power and renewables, midstream and
            downstream energy, chemical plants and mining.
          </p>
        </div>

        <!-- Quick Links -->
        <div class="footer-col">
          <h3 class="footer-heading">Quick Links</h3>
          <ul class="footer-list">
            <li v-for="link in quickLinks" :key="link.to">
              <NuxtLink :to="link.to" class="footer-link">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Our Services -->
        <div class="footer-col">
          <h3 class="footer-heading">Our Services</h3>
          <ul class="footer-list">
            <li v-for="service in serviceLinks" :key="service.id">
              <NuxtLink :to="{ path: '/services', hash: `#${service.id}` }" class="footer-link">
                {{ service.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact Us -->
        <div class="footer-col">
          <h3 class="footer-heading">Contact Us</h3>
          <ul class="footer-contact-list">
            <li class="footer-contact-item">
              <img src="/common/footer-phone.svg" alt="" aria-hidden="true" class="footer-icon" width="14" height="15">
              <a href="tel:+19019791563" class="footer-link">+1 901-979-1563</a>
            </li>
            <li class="footer-contact-item">
              <img src="/common/footer-email.svg" alt="" aria-hidden="true" class="footer-icon" width="16" height="12">
              <a href="mailto:info@solc.co" class="footer-link">info@solc.co</a>
            </li>
            <li class="footer-contact-item">
              <img src="/common/footer-location.svg" alt="" aria-hidden="true" class="footer-icon" width="14"
                height="18">
              <span class="footer-address">
                1337 W 43rd St., Unit #1182<br>
                Houston, TX 77018
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">Copyright SOLC © 2026 All Rights Reserved.</p>
        <nav class="legal-links" aria-label="Legal">
          <NuxtLink to="/privacy-policy" class="footer-link">Privacy Policy</NuxtLink>
          <NuxtLink to="/terms-of-service" class="footer-link">Terms of Service</NuxtLink>
        </nav>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: var(--color-navy-950);
  color: var(--color-white);
  padding-top: 8px;
  padding-bottom: 36px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  padding-bottom: 64px;
}

.footer-logo-link {
  display: inline-block;
  margin-bottom: 20px;
}

.footer-logo-img {
  display: block;
  width: 74px;
  height: auto;
}

.footer-summary {
  max-width: 280px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 12.5px;
  line-height: 1.65;
}

.footer-heading {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 400;
  margin-bottom: 18px;
}

.footer-list,
.footer-contact-list {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.footer-link,
.footer-address {
  color: rgba(255, 255, 255, 0.72);
  font-size: 12.5px;
  line-height: 1.5;
  transition: color 0.2s ease;
}

.footer-link:hover {
  color: var(--color-white);
}

.footer-contact-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.footer-icon {
  flex-shrink: 0;
  width: 14px;
  height: 15px;
  margin-top: 2px;
  object-fit: contain;
}

.footer-bottom {
  display: flex;
  flex-direction: column;
  gap: 14px;
  justify-content: space-between;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.copyright {
  color: rgba(255, 255, 255, 0.58);
  font-size: 11.5px;
}

.legal-links {
  display: flex;
  align-items: center;
  gap: 28px;
}

.legal-links .footer-link {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.58);
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.5fr 0.8fr 1fr 1.1fr;
    gap: 32px;
  }

  .footer-bottom {
    flex-direction: row;
    align-items: center;
  }
}

@media (min-width: 1600px) {
  .site-footer {
    padding-bottom: 48px;
  }

  .footer-grid {
    gap: 48px;
    padding-bottom: 80px;
  }

  .footer-logo-img {
    width: 90px;
  }

  .footer-summary {
    max-width: 350px;
    font-size: 15px;
  }

  .footer-heading {
    font-size: 17px;
    margin-bottom: 22px;
  }

  .footer-list,
  .footer-contact-list {
    gap: 14px;
  }

  .footer-link,
  .footer-address {
    font-size: 15px;
  }

  .footer-icon {
    width: 16px;
    height: 17px;
  }

  .footer-bottom {
    padding-top: 30px;
  }

  .copyright,
  .legal-links .footer-link {
    font-size: 13.5px;
  }
}

@media (min-width: 2200px) {
  .site-footer {
    padding-bottom: 60px;
  }

  .footer-grid {
    gap: 64px;
    padding-bottom: 96px;
  }

  .footer-logo-img {
    width: 108px;
  }

  .footer-summary {
    max-width: 440px;
    font-size: 18px;
  }

  .footer-heading {
    font-size: 21px;
    margin-bottom: 26px;
  }

  .footer-list,
  .footer-contact-list {
    gap: 18px;
  }

  .footer-link,
  .footer-address {
    font-size: 18px;
  }

  .footer-icon {
    width: 19px;
    height: 20px;
  }

  .footer-bottom {
    padding-top: 38px;
  }

  .copyright,
  .legal-links .footer-link {
    font-size: 16px;
  }

  .legal-links {
    gap: 36px;
  }
}

@media(max-width:575px) {
  .footer-logo-img {
    width: 145px;
  }

  .footer-summary {
    font-size: 14px;
    max-width: 100%;
  }

  .footer-heading {
    font-size: 20px;
  }

  .footer-link,
  .footer-address,
  .copyright,
  .legal-links .footer-link {
    font-size: 16px;
  }

  .footer-bottom {
    align-items: center;
    justify-content: center;

  }
}

@media(max-width:375px) {
  .footer-logo-img {
    width: 98px;
  }

  .footer-link,
  .footer-address,
  .copyright,
  .legal-links .footer-link {
    font-size: 14px;
  }

  .footer-heading {
    font-size: 19px;
  }
}
</style>
