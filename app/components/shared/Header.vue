<script setup lang="ts">
const route = useRoute()
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact-us' },
]

watch(
  () => route.fullPath,
  () => {
    isMobileMenuOpen.value = false
  },
)
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <!-- Brand Logo -->
      <NuxtLink to="/" class="brand-logo" aria-label="Sons of Liberty Construction Home">
        <img
          src="/common/solc-logo.png"
          alt="Sons of Liberty Construction"
          class="brand-logo-img"
          width="60"
          height="55"
        >
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="desktop-nav" aria-label="Primary">
        <ul class="nav-list">
          <li v-for="item in navLinks" :key="item.to" class="nav-item">
            <NuxtLink
              :to="item.to"
              class="nav-link"
              :class="{ 'is-active': route.path === item.to }"
            >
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

        <button
          type="button"
          class="mobile-toggle"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation menu"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          {{ isMobileMenuOpen ? 'Close' : 'Menu' }}
        </button>
      </div>
    </div>
    <!-- Mobile Navigation Drawer -->
    <nav
      v-if="isMobileMenuOpen"
      id="mobile-navigation"
      class="mobile-nav"
      aria-label="Mobile Primary"
    >
      <div class="container mobile-nav-inner">
        <ul class="mobile-nav-list">
          <li v-for="item in navLinks" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="mobile-nav-link"
              :class="{ 'is-active': route.path === item.to }"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink to="/contact-us" class="header-cta mobile-cta">
          Get In Touch
        </NuxtLink>
      </div>
    </nav>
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
  width: 60px;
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
  padding: 12px 24px;
  border-radius: 6px;
  background-color: var(--color-red-600);
  color: var(--color-white);
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  transition: background-color 0.2s ease;
}

.header-cta:hover {
  background-color: var(--color-red-700);
}

.mobile-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 14px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.08);
  color: var(--color-white);
  font-size: 13px;
  font-weight: 600;
}

.mobile-nav {
  margin-top: 12px;
  padding-block: 20px;
  background: rgba(6, 20, 40, 0.96);
  backdrop-filter: blur(12px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.mobile-nav-inner {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mobile-nav-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mobile-nav-link {
  display: block;
  padding-block: 6px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 15px;
  font-weight: 500;
}

.mobile-nav-link.is-active {
  color: var(--color-white);
  font-weight: 600;
}

.mobile-cta {
  display: inline-flex;
  align-self: flex-start;
}

@media (min-width: 768px) {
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
    width: 72px;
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
</style>
