<script setup>
import { ref } from 'vue'

const activeIndex = ref(0)

const reviews = [
  {
    id: 1,
    name: 'Ahmad Fauzi',
    location: 'Jakarta',
    role: 'Pencinta Kuliner',
    comment: 'Pengalaman bersantap yang luar biasa! Rendang Wagyu-nya meleleh di mulut dan bumbunya benar-benar meresap sampai ke serat daging terdalam. Tempatnya juga sangat nyaman dengan alunan live gamelan yang syahdu.',
    stars: 5,
    avatar: '👨‍💼'
  },
  {
    id: 2,
    name: 'Sarah Wijaya',
    location: 'Bandung',
    role: 'Ibu Rumah Tangga',
    comment: 'Es Cendol Duren di sini adalah yang terbaik yang pernah saya coba. Tingkat kemanisan gula merahnya pas sekali dan buah duriannya sangat royal. Anak-anak juga sangat menyukai pisang goreng wijennya.',
    stars: 5,
    avatar: '👩‍💼'
  },
  {
    id: 3,
    name: 'Deni Ramadhan',
    location: 'Surabaya',
    role: 'Pengusaha',
    comment: 'Sangat merekomendasikan area lesehan untuk kumpul keluarga. Pelayanannya sangat ramah dan cepat tanggap meski restoran sedang ramai. Pemesanan meja online lewat website sangat mudah dan informatif!',
    stars: 5,
    avatar: '👨‍💻'
  }
]

const next = () => {
  activeIndex.value = (activeIndex.value + 1) % reviews.length
}

const prev = () => {
  activeIndex.value = (activeIndex.value - 1 + reviews.length) % reviews.length
}

const setIndex = (index) => {
  activeIndex.value = index
}
</script>

<template>
  <section class="section testimonials-section">
    <div class="container">
      <div class="section-header">
        <span class="tag">Ulasan Pelanggan</span>
        <h2>Apa Kata Mereka?</h2>
        <p>Kebahagiaan pelanggan adalah kebanggaan terbesar kami. Berikut adalah cerita rasa dari mereka yang telah berkunjung.</p>
      </div>

      <div class="carousel-container">
        <!-- Quote decor -->
        <div class="large-quote-mark">“</div>
        
        <!-- Active Review Card -->
        <div class="testimonial-card card glass">
          <div class="review-avatar">
            <span class="avatar-emoji">{{ reviews[activeIndex].avatar }}</span>
          </div>

          <div class="review-content">
            <div class="stars-row">
              <svg v-for="n in reviews[activeIndex].stars" :key="n" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="star-icon">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            
            <p class="comment-text">
              "{{ reviews[activeIndex].comment }}"
            </p>

            <div class="author-details">
              <h4 class="author-name">{{ reviews[activeIndex].name }}</h4>
              <span class="author-info">{{ reviews[activeIndex].role }} — {{ reviews[activeIndex].location }}</span>
            </div>
          </div>
        </div>

        <!-- Controls -->
        <div class="controls-row">
          <button class="nav-arrow-btn" @click="prev" aria-label="Sebelumnya">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          
          <div class="dots-indicators">
            <button 
              v-for="(review, index) in reviews" 
              :key="review.id"
              class="dot-btn"
              :class="{ 'active': activeIndex === index }"
              @click="setIndex(index)"
              :aria-label="'Ulasan ke-' + (index + 1)"
            ></button>
          </div>

          <button class="nav-arrow-btn" @click="next" aria-label="Berikutnya">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.testimonials-section {
  position: relative;
  background-color: var(--color-bg-base);
  overflow: hidden;
}

.carousel-container {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
}

.large-quote-mark {
  position: absolute;
  top: -60px;
  left: -20px;
  font-family: var(--font-serif);
  font-size: 10rem;
  line-height: 1;
  color: var(--color-primary-light);
  opacity: 0.8;
  z-index: 0;
  pointer-events: none;
  font-style: italic;
}

/* Card */
.testimonial-card {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 3rem;
  padding: 3rem;
  margin-bottom: 2.5rem;
}

.review-avatar {
  background-color: #fdfaf2;
  width: 6.5rem;
  height: 6.5rem;
  border-radius: 50%;
  border: 4px solid var(--color-primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
  flex-shrink: 0;
}

.avatar-emoji {
  font-size: 3.5rem;
}

.review-content {
  flex-grow: 1;
}

.stars-row {
  display: flex;
  gap: 2px;
  color: #fbbf24;
  margin-bottom: 1rem;
}

.star-icon {
  width: 1.25rem;
  height: 1.25rem;
}

.comment-text {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  line-height: 1.6;
  color: var(--color-secondary);
  font-style: italic;
  margin-bottom: 1.5rem;
}

.author-details {
  border-top: 1px solid var(--color-border-warm);
  padding-top: 1rem;
}

.author-name {
  font-size: 1.1rem;
  color: var(--color-secondary);
  font-weight: 700;
  margin-bottom: 0.15rem;
}

.author-info {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Nav Buttons */
.controls-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  position: relative;
  z-index: 1;
}

.nav-arrow-btn {
  background-color: #ffffff;
  border: 1px solid var(--color-border-warm);
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-sm);
  color: var(--color-secondary);
  transition: all var(--transition-normal);
}

.nav-arrow-btn:hover {
  background-color: var(--color-primary);
  color: #ffffff;
  border-color: var(--color-primary);
  transform: scale(1.05);
  box-shadow: var(--shadow-md);
}

.dots-indicators {
  display: flex;
  gap: 0.5rem;
}

.dot-btn {
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
  background-color: #e2d9cc;
  cursor: pointer;
  transition: all var(--transition-normal);
}

.dot-btn.active {
  background-color: var(--color-primary);
  width: 1.5rem;
  border-radius: var(--radius-full);
}

@media (max-width: 768px) {
  .testimonial-card {
    flex-direction: column;
    text-align: center;
    padding: 2rem;
    gap: 1.5rem;
  }
  
  .stars-row {
    justify-content: center;
  }
  
  .comment-text {
    font-size: 1.1rem;
  }
}
</style>
