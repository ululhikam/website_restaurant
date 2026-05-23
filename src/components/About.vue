<script setup>
import interiorImg from '../assets/restaurant_interior.png'
</script>

<template>
  <section id="about" class="section section-bg-warm">
    <div class="container about-container">
      <!-- Left side: Images structure -->
      <div class="about-images">
        <div class="image-grid">
          <img :src="interiorImg" alt="Restoran Teakwood Cozy Interior" class="about-main-img" />
          <div class="deco-box"></div>
        </div>
      </div>

      <!-- Right side: Content -->
      <div class="about-content">
        <div class="section-header-left">
          <span class="tag">Kisah Kami</span>
          <h2>Melestarikan Warisan Rasa Nusantara</h2>
        </div>
        
        <p class="description-bold">
          Berawal dari kecintaan keluarga kami terhadap keanekaragaman kuliner tradisional Indonesia, Rasa Nusantara hadir untuk menjadi oase kuliner autentik yang dibalut keanggunan modern.
        </p>
        
        <p class="description-text">
          Sejak tahun 2014, kami konsisten bekerja sama dengan petani lokal di berbagai pelosok nusantara demi mendapatkan pasokan bahan baku segar dan rempah murni berkualitas tinggi. Mulai dari biji pala Maluku, cengkeh Manado, hingga cabai pilihan dari lereng Gunung Merapi—semuanya diolah secara cermat dengan resep kuno keluarga kami yang dijaga ketat rahasianya.
        </p>

        <!-- Stats Grid -->
        <div class="stats-grid">
          <div class="stat-card">
            <span class="number">30+</span>
            <span class="label">Menu Kuno Autentik</span>
          </div>
          <div class="stat-card">
            <span class="number">15+</span>
            <span class="label">Pemasok Bahan Lokal</span>
          </div>
          <div class="stat-card">
            <span class="number">100k+</span>
            <span class="label">Pelanggan Setia</span>
          </div>
        </div>

        <div class="about-footer-note">
          <div class="quote-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="36" height="36">
              <path d="M11.192 15.757c0-.954-.083-1.91-.25-2.87h1.042a3.75 3.75 0 0 0 3.75-3.75V6.75H9.484v5.378c0 2.227.674 4.145 2.023 5.754l-.315-.125zm7.5 0c0-.954-.083-1.91-.25-2.87h1.042a3.75 3.75 0 0 0 3.75-3.75V6.75H16.98v5.378c0 2.227.674 4.145 2.023 5.754l-.311-.125z" />
            </svg>
          </div>
          <div class="quote-text">
            "Bagi kami, memasak adalah cara melestarikan sejarah dan membagikan cinta kasih tanah air kepada dunia."
            <span class="author">— Ibu Kartika Sari, Chef & Pendiri</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-container {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  align-items: center;
  gap: 5rem;
}

/* Image grid */
.about-images {
  position: relative;
}

.image-grid {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 460px;
}

.about-main-img {
  width: 100%;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  display: block;
  aspect-ratio: 4/5;
  object-fit: cover;
}

.deco-box {
  position: absolute;
  bottom: -25px;
  right: -25px;
  width: 120px;
  height: 120px;
  background-color: var(--color-accent);
  border-radius: var(--radius-md);
  z-index: -1;
  opacity: 0.15;
}

/* Content styling */
.section-header-left {
  margin-bottom: 2rem;
}

.section-header-left .tag {
  display: inline-block;
  padding: 0.4rem 1rem;
  background-color: var(--color-primary-light);
  color: var(--color-primary);
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: var(--radius-full);
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.section-header-left h2 {
  font-size: 2.5rem;
  margin-top: 0.5rem;
  color: var(--color-secondary);
}

.description-bold {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-secondary);
  margin-bottom: 1.25rem;
}

.description-text {
  font-size: 1rem;
  color: var(--color-text-muted);
  margin-bottom: 2.5rem;
}

/* Stats Section */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 3rem;
  border-top: 1px solid var(--color-border-warm);
  border-bottom: 1px solid var(--color-border-warm);
  padding: 1.5rem 0;
}

.stat-card {
  text-align: center;
}

.stat-card .number {
  font-family: var(--font-serif);
  font-size: 2.25rem;
  font-weight: 800;
  color: var(--color-primary);
  display: block;
}

.stat-card .label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Founder quote block */
.about-footer-note {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: 1.5rem;
  background-color: #ffffff;
  border-left: 4px solid var(--color-primary);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  box-shadow: var(--shadow-sm);
}

.quote-icon {
  color: var(--color-primary-light);
  flex-shrink: 0;
}

.quote-text {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-style: italic;
  color: var(--color-secondary);
}

.quote-text .author {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 700;
  font-style: normal;
  color: var(--color-primary);
  text-transform: uppercase;
  margin-top: 0.5rem;
  letter-spacing: 0.05em;
}

@media (max-width: 991px) {
  .about-container {
    grid-template-columns: 1fr;
    gap: 4rem;
  }
  
  .about-images {
    display: flex;
    justify-content: center;
  }
}
</style>
