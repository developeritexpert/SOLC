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

          <ul class="mobile-meta-list">
            <li>
              <a href="tel:+19019791563" class="mobile-meta-link">+1 901-979-1563</a>
            </li>
            <li>
              <a href="mailto:info@solc.co" class="mobile-meta-link">info@solc.co</a>
            </li>
            <li>
              <span class="mobile-meta-link">717 Texas Ave, Suite 1200, Houston, TX 77002</span>
            </li>
            <li>
              <NuxtLink to="/privacy-policy" class="mobile-meta-link" @click="isMobileMenuOpen = false">
                Privacy Policy
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/terms-of-service" class="mobile-meta-link" @click="isMobileMenuOpen = false">
                Terms of Service
              </NuxtLink>
            </li>
          </ul>

          <div class="mobile-drawer-footer">
            <NuxtLink to="/contact-us" class="mobile-touch-cta" @click="isMobileMenuOpen = false">
              <span class="mobile-touch-label">Get in touch</span>
              <span class="mobile-touch-circle" aria-hidden="true">
                <img src="/common/send-arrow.svg" alt="" class="mobile-touch-arrow" width="15" height="14">
              </span>
            </NuxtLink>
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
  margin-bottom: 38px;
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
  gap: 14px;
}

.mobile-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: rgba(255, 255, 255, 0.72);
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 400;
  line-height: 1.2;
  transition: color 0.2s ease;
}

.mobile-nav-link:hover,
.mobile-nav-link.is-active {
  color: var(--color-white);
}

.mobile-active-dot {
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background-color: var(--color-red-600);
}

.mobile-divider {
  width: 100%;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.12);
  margin-block: 28px;
}

.mobile-meta-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mobile-meta-link {
  color: rgba(255, 255, 255, 0.56);
  font-size: 14.5px;
  line-height: 1.4;
  transition: color 0.2s ease;
}

.mobile-meta-link:hover {
  color: var(--color-white);
}

.mobile-drawer-footer {
  margin-top: auto;
  padding-top: 36px;
  display: flex;
  justify-content: flex-end;
}

.mobile-touch-cta {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  color: var(--color-white);
}

.mobile-touch-label {
  font-size: 16px;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 6px;
}

.mobile-touch-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 9999px;
  background-color: var(--color-red-600);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.mobile-touch-cta:hover .mobile-touch-circle {
  background-color: var(--color-red-700);
  transform: translate(2px, -2px);
}

.mobile-touch-arrow {
  width: 15px;
  height: 14px;
  object-fit: contain;
}

.mobile-drawer-enter-active,
.mobile-drawer-leave-active {
  transition: opacity 0.22s ease;
}

.mobile-drawer-enter-active .mobile-nav-list,
.mobile-drawer-enter-active .mobile-meta-list,
.mobile-drawer-enter-active .mobile-drawer-footer {
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.22s ease;
}

.mobile-drawer-enter-from,
.mobile-drawer-leave-to {
  opacity: 0;
}

.mobile-drawer-enter-from .mobile-nav-list,
.mobile-drawer-enter-from .mobile-meta-list,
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

  .mobile-nav-link {
    font-size: 20px;
  }
}
</style>
