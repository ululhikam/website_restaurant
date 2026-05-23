<script setup>
import { ref } from 'vue'

const email = ref('')
const isSubscribed = ref(false)

const handleSubscribe = () => {
  if (!email.value.trim()) return
  
  // Simulate API call
  isSubscribed.value = true
  email.value = ''
  
  setTimeout(() => {
    isSubscribed.value = false
  }, 5000)
}
</script>

<template>
  <footer class="footer-wrapper">
    <!-- Top Footer -->
    <div class="container footer-top-grid">
      <!-- Column 1: Restaurant Brand -->
      <div class="footer-col col-brand">
        <div class="brand-header">
          <div class="brand-icon">🍽️</div>
          <h3 class="brand-name">Rasa Nusantara</h3>
        </div>
        <p class="brand-desc">
          Melestarikan seni kuliner tradisional Indonesia dengan standar pelayanan internasional dan kemewahan modern. Rasa sejati warisan leluhur.
        </p>
        <div class="social-links">
          <a href="#" class="social-btn" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="18" height="18">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 10-2.636 6.364M16.5 12V8.25" />
            </svg>
          </a>
          <a href="#" class="social-btn" aria-label="Facebook">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="18" height="18">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
            </svg>
          </a>
          <a href="#" class="social-btn" aria-label="YouTube">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="18" height="18">
              <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- Column 2: Quick Links -->
      <div class="footer-col">
        <h4 class="col-title">Navigasi</h4>
        <nav class="footer-nav">
          <a href="#" class="foot-link">Beranda</a>
          <a href="#about" class="foot-link">Tentang Kami</a>
          <a href="#menu" class="foot-link">Menu Favorit</a>
          <a href="#reservation" class="foot-link">Reservasi Meja</a>
        </nav>
      </div>

      <!-- Column 3: Contact Info -->
      <div class="footer-col">
        <h4 class="col-title">Jam Operasional & Hubungi</h4>
        <div class="footer-contact-info">
          <div class="contact-line">
            <span class="icon">🕒</span>
            <div class="details">
              <strong>Setiap Hari</strong>
              <span>10:00 - 22:00 WIB</span>
            </div>
          </div>
          <div class="contact-line">
            <span class="icon">📍</span>
            <div class="details">
              <strong>Lokasi Restoran</strong>
              <span>Jl. Rempah Kemang No. 45, Jakarta Selatan</span>
            </div>
          </div>
          <div class="contact-line">
            <span class="icon">📞</span>
            <div class="details">
              <strong>Telepon Layanan</strong>
              <span>(021) 555-8989 / 0812-3456-789</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Column 4: Newsletter -->
      <div class="footer-col col-newsletter">
        <h4 class="col-title">Langganan Info Menu</h4>
        <p class="newsletter-desc">
          Dapatkan pembaruan menu bulanan eksklusif dan promo spesial khusus pelanggan setia.
        </p>
        
        <form @submit.prevent="handleSubscribe" class="newsletter-form">
          <input 
            type="email" 
            placeholder="Alamat email Anda..." 
            v-model="email" 
            class="newsletter-input"
            required
          />
          <button type="submit" class="btn btn-primary newsletter-btn">
            Gabung
          </button>
        </form>

        <Transition name="fade">
          <div v-if="isSubscribed" class="newsletter-success">
            ✨ Terima kasih! Anda berhasil berlangganan newsletter kami.
          </div>
        </Transition>
      </div>
    </div>

    <!-- Bottom Footer -->
    <div class="footer-bottom">
      <div class="container bottom-container">
        <span class="copy-text">
          &copy; 2026 Rasa Nusantara. Melayani Dengan Sepenuh Hati.
        </span>
        <span class="credits">
          Website UMKM Kuliner Premium Tradisional.
        </span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-wrapper {
  background-color: var(--color-bg-dark);
  color: #ffffff;
  padding-top: 5rem;
  border-top: 2px solid var(--color-primary);
}

.footer-top-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.6fr 1.2fr 1fr;
  gap: 3.5rem;
  padding-bottom: 4rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Col Brand */
.brand-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-icon {
  font-size: 2rem;
}

.brand-name {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: #ffffff;
}

.brand-desc {
  color: #94a3b8;
  font-size: 0.9rem;
}

.social-links {
  display: flex;
  gap: 0.75rem;
}

.social-btn {
  background-color: rgba(255, 255, 255, 0.05);
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-normal);
  color: #cbd5e1;
}

.social-btn:hover {
  background-color: var(--color-primary);
  color: #ffffff;
  transform: translateY(-2px);
}

/* Column titles */
.col-title {
  color: #ffffff;
  font-family: var(--font-sans);
  font-size: 1.05rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-left: 3px solid var(--color-primary);
  padding-left: 0.75rem;
}

/* Nav links */
.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.foot-link {
  color: #94a3b8;
  font-weight: 600;
  font-size: 0.9rem;
}

.foot-link:hover {
  color: var(--color-primary);
  padding-left: 0.25rem;
}

/* Contact Info */
.footer-contact-info {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contact-line {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
}

.contact-line .icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.contact-line .details {
  display: flex;
  flex-direction: column;
}

.contact-line .details strong {
  font-size: 0.9rem;
  color: #e2e8f0;
}

.contact-line .details span {
  font-size: 0.85rem;
  color: #94a3b8;
}

/* Newsletter */
.newsletter-desc {
  color: #94a3b8;
  font-size: 0.9rem;
}

.newsletter-form {
  display: flex;
  gap: 0.5rem;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.35rem;
  border-radius: var(--radius-full);
}

.newsletter-input {
  flex-grow: 1;
  background: transparent;
  padding: 0.5rem 1rem;
  color: #ffffff;
  font-size: 0.85rem;
}

.newsletter-input::placeholder {
  color: #64748b;
}

.newsletter-btn {
  padding: 0.5rem 1.25rem;
  font-size: 0.85rem;
}

.newsletter-success {
  color: #4ade80;
  font-size: 0.8rem;
  font-weight: 600;
  background-color: rgba(74, 222, 128, 0.08);
  padding: 0.6rem 1rem;
  border-radius: var(--radius-md);
  border: 1px solid rgba(74, 222, 128, 0.2);
}

/* Copyright */
.footer-bottom {
  margin-top: 4rem;
  padding: 1.5rem 0;
  background-color: #0b0f0c;
  border-top: 1px solid rgba(255, 255, 255, 0.02);
}

.bottom-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.8rem;
  color: #64748b;
}

.credits {
  font-weight: 600;
  color: var(--color-primary);
}

@media (max-width: 991px) {
  .footer-top-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 3rem;
  }
}

@media (max-width: 576px) {
  .footer-top-grid {
    grid-template-columns: 1fr;
  }
  
  .bottom-container {
    flex-direction: column;
    text-align: center;
  }
}
</style>
