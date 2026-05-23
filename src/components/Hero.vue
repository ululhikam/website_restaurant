<script setup>
import heroImg from '../assets/restaurant_hero.png'
</script>

<template>
  <section class="hero-section">
    <div class="hero-bg-shapes">
      <div class="shape shape-1"></div>
      <div class="shape shape-2"></div>
    </div>
    
    <div class="container hero-container">
      <!-- Left text area -->
      <div class="hero-content">
        <span class="hero-tagline">Restoran Tradisional Bintang Lima</span>
        <h1 class="hero-title">
          Cita Rasa <span class="highlight">Autentik</span> Nusantara
        </h1>
        <p class="hero-description">
          Kami memadukan bumbu rempah warisan leluhur Indonesia dengan teknik kuliner modern. Setiap suapan menyajikan kehangatan tradisi yang mewah dan tak terlupakan.
        </p>
        
        <!-- Key Features -->
        <div class="hero-features">
          <div class="feature-item">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="20" height="20">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0110 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0114 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.745 3.745 0 011.043 3.296A3.745 3.745 0 0121 12z" />
              </svg>
            </div>
            <span>100% Rempah Asli</span>
          </div>
          <div class="feature-item">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="20" height="20">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
              </svg>
            </div>
            <span>Resep Leluhur</span>
          </div>
          <div class="feature-item">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="20" height="20">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75-3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v3a2.25 2.25 0 002.25 2.25z" />
              </svg>
            </div>
            <span>Bahan Organik Segar</span>
          </div>
        </div>

        <div class="hero-actions">
          <a href="#menu" class="btn btn-primary">Jelajahi Menu</a>
          <a href="#reservation" class="btn btn-secondary">Reservasi Meja</a>
        </div>
      </div>

      <!-- Right image area -->
      <div class="hero-image-area">
        <div class="image-wrapper">
          <img :src="heroImg" alt="Traditional Indonesian Gourmet Spread" class="main-hero-img" />
          <div class="experience-card glass">
            <span class="number">12+</span>
            <span class="text">Tahun Menjaga Kualitas Rasa</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 8rem;
  padding-bottom: 4rem;
  overflow: hidden;
  background-color: var(--color-bg-base);
}

/* Background Shapes */
.hero-bg-shapes {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.shape {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.12;
}

.shape-1 {
  background-color: var(--color-primary);
  width: 500px;
  height: 500px;
  top: -10%;
  right: -5%;
}

.shape-2 {
  background-color: var(--color-accent-gold);
  width: 400px;
  height: 400px;
  bottom: -10%;
  left: -5%;
}

.hero-container {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  align-items: center;
  gap: 4rem;
  position: relative;
  z-index: 1;
}

/* Hero Content */
.hero-content {
  animation: fadeIn 1s var(--transition-slow);
}

.hero-tagline {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--color-primary);
  margin-bottom: 1.25rem;
  border-left: 3px solid var(--color-primary);
  padding-left: 0.75rem;
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  color: var(--color-secondary);
  line-height: 1.15;
  margin-bottom: 1.5rem;
}

.hero-title .highlight {
  color: var(--color-primary);
  position: relative;
}

.hero-title .highlight::after {
  content: '';
  position: absolute;
  bottom: 8px;
  left: 0;
  width: 100%;
  height: 8px;
  background-color: var(--color-primary-light);
  z-index: -1;
  border-radius: 4px;
}

.hero-description {
  font-size: 1.15rem;
  color: var(--color-text-muted);
  margin-bottom: 2.25rem;
  max-width: 550px;
}

/* Key Features */
.hero-features {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 600;
  color: var(--color-secondary);
}

.feature-icon {
  background-color: var(--color-primary-light);
  color: var(--color-primary);
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

/* Hero Image Section */
.hero-image-area {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  animation: scaleUp 1s var(--transition-slow);
}

.image-wrapper {
  position: relative;
  width: 100%;
  max-width: 480px;
}

.image-wrapper::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 20px;
  right: -20px;
  bottom: -20px;
  border: 2px solid var(--color-primary-light);
  border-radius: var(--radius-lg);
  z-index: -1;
}

.main-hero-img {
  width: 100%;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  object-fit: cover;
  aspect-ratio: 1/1.05;
  transition: all var(--transition-slow);
}

.main-hero-img:hover {
  transform: scale(1.02);
}

/* Experience Card */
.experience-card {
  position: absolute;
  bottom: 30px;
  left: -40px;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  max-width: 220px;
  animation: pulseGlow 3s infinite;
}

.experience-card .number {
  font-family: var(--font-serif);
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--color-primary);
  line-height: 1;
}

.experience-card .text {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

@media (max-width: 991px) {
  .hero-container {
    grid-template-columns: 1fr;
    gap: 4rem;
    text-align: center;
  }
  
  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .hero-title {
    font-size: 3rem;
  }
  
  .hero-features {
    align-items: center;
  }
  
  .experience-card {
    left: 20px;
    bottom: -20px;
  }
  
  .hero-section {
    padding-top: 6rem;
  }
}
</style>
