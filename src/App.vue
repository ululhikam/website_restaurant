<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import MenuSection from './components/MenuSection.vue'
import Cart from './components/Cart.vue'
import Reservation from './components/Reservation.vue'
import Testimonials from './components/Testimonials.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="app-root">
    <!-- Navigation sticky top -->
    <Navbar />

    <!-- Main sections -->
    <main>
      <Hero />
      <About />
      <MenuSection />
      <Reservation />
      <Testimonials />
    </main>

    <!-- Slide-out Shopping Cart Overlay Drawer -->
    <Cart />

    <!-- Footer block -->
    <Footer />
  </div>
</template>

<style>
.app-root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>
