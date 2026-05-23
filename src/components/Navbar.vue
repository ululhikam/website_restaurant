<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { store } from '../store.js'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="navbar-wrapper" :class="{ 'scrolled': isScrolled, 'mobile-open': isMobileMenuOpen }">
    <div class="container navbar-container">
      <!-- Logo -->
      <a href="#" class="logo-area" @click="closeMobileMenu">
        <div class="logo-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z" />
          </svg>
        </div>
        <div class="logo-text">
          <span class="brand">Rasa Nusantara</span>
          <span class="sub">Traditional Fine Dining</span>
        </div>
      </a>

      <!-- Desktop Nav -->
      <nav class="desktop-nav">
        <a href="#" class="nav-link">Beranda</a>
        <a href="#about" class="nav-link">Tentang Kami</a>
        <a href="#menu" class="nav-link">Menu Favorit</a>
        <a href="#reservation" class="nav-link">Reservasi Meja</a>
      </nav>

      <!-- Right Actions (Cart & CTA) -->
      <div class="navbar-actions">
        <!-- Shopping Cart Trigger -->
        <button class="cart-trigger-btn" @click="store.isCartOpen = true" aria-label="Buka Keranjang">
          <div class="cart-icon-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="24" height="24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            <span v-if="store.getCartCount() > 0" class="cart-badge">{{ store.getCartCount() }}</span>
          </div>
          <span class="cart-amount-label">Rp {{ store.getCartTotal().toLocaleString('id-ID') }}</span>
        </button>

        <a href="#reservation" class="btn btn-primary btn-nav-reserve">Pesan Meja</a>

        <!-- Mobile Menu Toggle -->
        <button class="hamburger-btn" @click="toggleMobileMenu" :class="{ 'active': isMobileMenuOpen }" aria-label="Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div class="mobile-nav-drawer" :class="{ 'open': isMobileMenuOpen }">
      <nav class="mobile-nav-links">
        <a href="#" class="mobile-nav-link" @click="closeMobileMenu">Beranda</a>
        <a href="#about" class="mobile-nav-link" @click="closeMobileMenu">Tentang Kami</a>
        <a href="#menu" class="mobile-nav-link" @click="closeMobileMenu">Menu Favorit</a>
        <a href="#reservation" class="mobile-nav-link" @click="closeMobileMenu">Reservasi Meja</a>
        <a href="#reservation" class="btn btn-primary" style="margin-top: 1.5rem;" @click="closeMobileMenu">Pesan Meja Sekarang</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  padding: 1.25rem 0;
  background: transparent;
  transition: all var(--transition-normal);
}

.navbar-wrapper.scrolled {
  padding: 0.75rem 0;
  background: rgba(253, 252, 249, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: var(--shadow-sm);
  border-bottom: 1px solid var(--color-border-warm);
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Logo Section */
.logo-area {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-icon {
  background-color: var(--color-primary);
  color: #ffffff;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(194, 65, 12, 0.2);
}

.logo-icon svg {
  color: white;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.brand {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--color-secondary);
  line-height: 1.1;
}

.sub {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-primary);
  font-weight: 700;
}

/* Navigation Links */
.desktop-nav {
  display: flex;
  align-items: center;
  gap: 2.5rem;
}

.nav-link {
  font-weight: 600;
  color: var(--color-secondary);
  position: relative;
  font-size: 0.95rem;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--color-primary);
  transition: var(--transition-fast);
}

.nav-link:hover {
  color: var(--color-primary);
}

.nav-link:hover::after {
  width: 100%;
}

/* Right Actions */
.navbar-actions {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.cart-trigger-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--color-primary-light);
  color: var(--color-primary);
  padding: 0.6rem 1rem;
  border-radius: var(--radius-full);
  cursor: pointer;
  font-weight: 700;
  font-size: 0.9rem;
  transition: all var(--transition-normal);
  border: 1px solid rgba(194, 65, 12, 0.1);
}

.cart-trigger-btn:hover {
  background-color: var(--color-primary);
  color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(194, 65, 12, 0.15);
}

.cart-icon-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: var(--color-accent-gold);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  min-width: 1.15rem;
  height: 1.15rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: 2px solid var(--color-bg-base);
}

.cart-amount-label {
  border-left: 1px solid rgba(194, 65, 12, 0.15);
  padding-left: 0.75rem;
}

.cart-trigger-btn:hover .cart-amount-label {
  border-left-color: rgba(255, 255, 255, 0.25);
}

.btn-nav-reserve {
  padding: 0.6rem 1.5rem;
  font-size: 0.9rem;
}

/* Hamburger button */
.hamburger-btn {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 1.5rem;
  height: 1.1rem;
  background: transparent;
  cursor: pointer;
  z-index: 1010;
}

.hamburger-btn span {
  width: 100%;
  height: 2px;
  background-color: var(--color-secondary);
  border-radius: 2px;
  transition: all var(--transition-fast);
  transform-origin: left center;
}

.hamburger-btn.active span:nth-child(1) {
  transform: rotate(45deg);
  background-color: var(--color-primary);
}

.hamburger-btn.active span:nth-child(2) {
  opacity: 0;
}

.hamburger-btn.active span:nth-child(3) {
  transform: rotate(-45deg);
  background-color: var(--color-primary);
}

/* Mobile Nav Drawer */
.mobile-nav-drawer {
  position: fixed;
  top: 0;
  right: -100%;
  width: 80%;
  max-width: 320px;
  height: 100vh;
  background-color: var(--color-bg-base);
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.05);
  z-index: 999;
  display: flex;
  flex-direction: column;
  padding: 6rem 2rem 2rem;
  transition: right var(--transition-normal) ease-in-out;
  border-left: 1px solid var(--color-border-warm);
}

.mobile-nav-drawer.open {
  right: 0;
}

.mobile-nav-links {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.mobile-nav-link {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-secondary);
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--color-border);
}

.mobile-nav-link:hover {
  color: var(--color-primary);
}

@media (max-width: 991px) {
  .desktop-nav {
    display: none;
  }
}

@media (max-width: 768px) {
  .btn-nav-reserve {
    display: none;
  }
  
  .hamburger-btn {
    display: flex;
  }
}
</style>
