<script setup lang="ts">
const route = useRoute()
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Tonopah Energy Center', to: '/tonopahenergycenter' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact-us' },
]

watch(
  () => route.fullPath,
  () => {
    isMobileMenuOpen.value = false
  },
)

watch(isMobileMenuOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <header class="site-header">
    <div class="container-fluid header-inner">
      <!-- Brand Logo -->
      <NuxtLink to="/" class="brand-logo" aria-label="Sons of Liberty Construction Home">
        <img src="/common/solc-logo.png" alt="Sons of Liberty Construction" class="brand-logo-img" width="60"
          height="55">
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="desktop-nav" aria-label="Primary">
        <ul class="nav-list">
          <li v-for="item in navLinks" :key="item.to" class="nav-item">
            <NuxtLink :to="item.to" class="nav-link" :class="{ 'is-active': route.path === item.to }">
              <span>{{ item.label }}</span>
              <span v-if="route.path === item.to" class="active-dot" aria-hidden="true" />
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Header Right CTA + Mobile Toggle -->
      <div class="header-actions">
        <NuxtLink to="/contact-us" class="header-cta">
          Get In Touch
        </NuxtLink>

        <button type="button" class="mobile-toggle" :class="{ 'is-open': isMobileMenuOpen }"
          :aria-expanded="isMobileMenuOpen" aria-controls="mobile-navigation" aria-label="Toggle navigation menu"
          @click="isMobileMenuOpen = !isMobileMenuOpen">
          <span class="burger-line" />
          <span class="burger-line burger-line-short" />
        </button>
      </div>
    </div>
    <!-- Full-Screen Mobile Navigation Drawer -->
    <Transition name="mobile-drawer">
      <nav v-if="isMobileMenuOpen" id="mobile-navigation" class="mobile-nav" aria-label="Mobile Primary">
        <div class="container-fluid mobile-nav-inner">
          <div class="mobile-drawer-top">
            <NuxtLink to="/" class="brand-logo" aria-label="Sons of Liberty Construction Home"
              @click="isMobileMenuOpen = false">
              <img src="/common/solc-logo.png" alt="Sons of Liberty Construction" class="brand-logo-img" width="60"
                height="55">
            </NuxtLink>

            <button type="button" class="mobile-close-btn" aria-label="Close navigation menu"
              @click="isMobileMenuOpen = false">
              <span class="close-line" />
              <span class="close-line" />
            </button>
          </div>

          <ul class="mobile-nav-list">
            <li v-for="item in navLinks" :key="item.to">
              <NuxtLink :to="item.to" class="mobile-nav-link" :class="{ 'is-active': route.path === item.to }"
                @click="isMobileMenuOpen = false">
                <span>{{ item.label }}</span>
                <span v-if="route.path === item.to" class="mobile-active-dot" aria-hidden="true" />
              </NuxtLink>
            </li>
          </ul>

          <div class="mobile-divider" aria-hidden="true" />

          <div class="mobile-contact-block">
            <p class="mobile-contact-heading">GET IN TOUCH</p>
            <ul class="mobile-meta-list">
              <li>
                <a href="tel:+19019791563" class="mobile-meta-link">
                  <svg class="mobile-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path
                      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+1 901-979-1563</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@solc.co" class="mobile-meta-link">
                  <svg class="mobile-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  <span>info@solc.co</span>
                </a>
              </li>
              <li>
                <span class="mobile-meta-link">
                  <svg class="mobile-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                    <circle cx="12" cy="11" r="2.2" />
                  </svg>
                  <span>717 Texas Ave, Suite 1200, Houston, TX 77002</span>
                </span>
              </li>
            </ul>
          </div>

          <div class="mobile-drawer-footer">
            <NuxtLink to="/contact-us" class="mobile-touch-cta" @click="isMobileMenuOpen = false">
              <span class="mobile-touch-label">Get in touch</span>
              <span class="mobile-touch-circle" aria-hidden="true">
                <svg class="mobile-touch-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </span>
            </NuxtLink>

            <div class="mobile-legal-row">
              <NuxtLink to="/privacy-policy" class="mobile-legal-link" @click="isMobileMenuOpen = false">
                Privacy Policy
              </NuxtLink>
              <span class="mobile-legal-dot" aria-hidden="true">&bull;</span>
              <NuxtLink to="/terms-of-service" class="mobile-legal-link" @click="isMobileMenuOpen = false">
                Terms of Service
              </NuxtLink>
            </div>
          </div>
        </div>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.site-header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  padding-block: 24px;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand-logo {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.brand-logo-img {
  display: block;
  width: 56px;
  height: auto;
  object-fit: contain;
}

.desktop-nav {
  display: none;
}

.nav-list {
  display: flex;
  align-items: center;
  gap: 44px;
}

.nav-link {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  color: rgba(255, 255, 255, 0.78);
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--color-white);
}

.nav-link.is-active {
  font-weight: 700;
}

.active-dot {
  position: absolute;
  bottom: -10px;
  width: 4px;
  height: 4px;
  border-radius: 9999px;
  background-color: var(--color-red-600);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}

.header-cta {
  display: none;
  align-items: center;
  justify-content: center;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 12px 24px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  transition: color 0.3s ease;
}

.header-cta::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: var(--color-red-700);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}

.header-cta:hover::before {
  transform: scaleX(1);
}

.mobile-toggle {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 6px;
  width: 36px;
  height: 36px;
  padding: 4px;
  border: 0;
  background: transparent;
  transition: opacity 0.18s ease;
}

.mobile-toggle.is-open {
  opacity: 0;
  pointer-events: none;
}

.burger-line {
  display: block;
  width: 24px;
  height: 1.8px;
  border-radius: 9999px;
  background-color: var(--color-white);
}

.burger-line-short {
  width: 15px;
}

.mobile-nav {
  position: fixed;
  inset: 0;
  z-index: 100;
  background-color: var(--color-navy-950);
  overflow-y: auto;
  padding-block: 24px 32px;
}

.mobile-nav-inner {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.mobile-drawer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 34px;
}

.mobile-close-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.04);
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.mobile-close-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.42);
}

.close-line {
  position: absolute;
  width: 16px;
  height: 1.5px;
  border-radius: 9999px;
  background-color: var(--color-white);
}

.close-line:first-child {
  transform: rotate(45deg);
}

.close-line:last-child {
  transform: rotate(-45deg);
}

.mobile-nav-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mobile-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.88);
  font-family: var(--font-sans);
  font-size: 20px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.01em;
  transition: color 0.2s ease;
}

.mobile-nav-link:hover,
.mobile-nav-link.is-active {
  color: var(--color-white);
  font-weight: 600;
}

.mobile-active-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background-color: #e11d2e;
  flex-shrink: 0;
}

.mobile-divider {
  width: 100%;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.12);
  margin-block: 28px 24px;
}

.mobile-contact-block {
  display: flex;
  flex-direction: column;
}

.mobile-contact-heading {
  color: rgba(255, 255, 255, 0.45);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.mobile-meta-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.mobile-meta-link {
  display: inline-flex;
  align-items: flex-start;
  gap: 12px;
  color: rgba(255, 255, 255, 0.78);
  font-size: 14px;
  line-height: 1.45;
  transition: color 0.2s ease;
}

.mobile-meta-icon {
  width: 16px;
  height: 16px;
  margin-top: 2px;
  color: #e11d2e;
  flex-shrink: 0;
}

.mobile-meta-link:hover {
  color: var(--color-white);
}

.mobile-drawer-footer {
  margin-top: auto;
  padding-top: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.mobile-touch-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 8px 8px 8px 22px;
  border-radius: 9999px;
  background-color: #df2027;
  color: var(--color-white);
  box-shadow: 0 10px 28px rgba(223, 32, 39, 0.28);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.mobile-touch-cta:hover {
  background-color: var(--color-red-700);
}

.mobile-touch-label {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.mobile-touch-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.2);
  color: var(--color-white);
  transition: transform 0.2s ease;
}

.mobile-touch-cta:hover .mobile-touch-circle {
  transform: translateX(2px);
}

.mobile-touch-arrow {
  width: 16px;
  height: 16px;
}

.mobile-legal-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.mobile-legal-link {
  color: rgba(255, 255, 255, 0.45);
  font-size: 12px;
  transition: color 0.2s ease;
}

.mobile-legal-link:hover {
  color: rgba(255, 255, 255, 0.8);
}

.mobile-legal-dot {
  color: rgba(255, 255, 255, 0.35);
  font-size: 12px;
}

.mobile-drawer-enter-active,
.mobile-drawer-leave-active {
  transition: opacity 0.22s ease;
}

.mobile-drawer-enter-active .mobile-nav-list,
.mobile-drawer-enter-active .mobile-contact-block,
.mobile-drawer-enter-active .mobile-drawer-footer {
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.22s ease;
}

.mobile-drawer-enter-from,
.mobile-drawer-leave-to {
  opacity: 0;
}

.mobile-drawer-enter-from .mobile-nav-list,
.mobile-drawer-enter-from .mobile-contact-block,
.mobile-drawer-enter-from .mobile-drawer-footer {
  opacity: 0;
  transform: translateY(10px);
}

.mobile-cta {
  display: inline-flex;
  align-self: flex-start;
}

.nav-item {
  position: relative;
}

.nav-item::after {
  content: '';
  position: absolute;
  background-color: #FF0000;
  height: 1px;
  width: 60%;
  left: 0;
  bottom: -8px;
  transform-origin: left;
  transform: scaleX(0);
  transition: .3s all;
}

.nav-item:hover::after {
  transform: scaleX(1);
}

.nav-item:has(.nav-link.is-active)::after {
  display: none;
}

@media (min-width: 768px) {
  .brand-logo-img {
    width: 80px;
  }

  .desktop-nav {
    display: block;
    margin-left: 96px;
  }

  .header-cta {
    display: inline-flex;
  }

  .mobile-toggle {
    display: none;
  }
}

@media (min-width: 1024px) {
  .desktop-nav {
    margin-left: 140px;
  }
}

@media (min-width: 1600px) {
  .site-header {
    padding-block: 28px;
  }

  .brand-logo-img {
    width: 130px;
  }

  .desktop-nav {
    margin-left: 180px;
  }

  .nav-list {
    gap: 56px;
  }

  .nav-link {
    font-size: 16px;
  }

  .header-cta {
    padding: 15px 30px;
    font-size: 15px;
  }
}

@media (min-width: 2200px) {
  .site-header {
    padding-block: 34px;
  }

  .brand-logo-img {
    width: 86px;
  }

  .desktop-nav {
    margin-left: 220px;
  }

  .nav-list {
    gap: 72px;
  }

  .nav-link {
    font-size: 19px;
  }

  .active-dot {
    bottom: -12px;
    width: 5px;
    height: 5px;
  }

  .header-cta {
    padding: 18px 36px;
    border-radius: 8px;
    font-size: 17.5px;
  }

}

@media(max-width:991px) {
  .desktop-nav {
    margin-left: 48px;
  }
}

@media(max-width:575px) {
  .brand-logo-img {
    width: 90px;
  }

  .site-header {
    padding-block: 10px;
  }

  .mobile-nav {
    padding-block: 10px 28px;
  }

  .mobile-nav-link {
    font-size: 20px;
  }
}
</style>
