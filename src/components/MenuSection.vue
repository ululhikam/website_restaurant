<script setup>
import { ref, computed } from 'vue'
import { store } from '../store.js'

const activeCategory = ref('all')
const searchQuery = ref('')

const categories = [
  { id: 'all', name: 'Semua Menu' },
  { id: 'makanan', name: 'Hidangan Utama' },
  { id: 'camilan', name: 'Camilan Tradisional' },
  { id: 'minuman', name: 'Minuman Segar' }
]

const menuItems = [
  {
    id: 1,
    name: 'Rendang Daging Minang',
    description: 'Daging sapi wagyu pilihan dengan paduan santan kental, kelapa parut sangrai, dan rempah pedas khas Sumatra Barat.',
    price: 95000,
    category: 'makanan',
    rating: 4.9,
    reviews: 312,
    tags: ['Pedas', 'Favorit'],
    imageIcon: '🥩'
  },
  {
    id: 2,
    name: 'Nasi Goreng Kampung Nusantara',
    description: 'Nasi goreng aromatik dengan bumbu terasi bakar cirebon, kecap manis organik, suwiran ayam kampung, telur mata sapi, sate ayam, dan kerupuk udang.',
    price: 55000,
    category: 'makanan',
    rating: 4.8,
    reviews: 245,
    tags: ['Rekomendasi'],
    imageIcon: '🍳'
  },
  {
    id: 3,
    name: 'Sate Ayam Madura Premium',
    description: 'Sate daging dada ayam kampung super empuk, dipanggang di atas arang batok kelapa, disiram saus kacang gurih kental dan kecap manis.',
    price: 48000,
    category: 'makanan',
    rating: 4.7,
    reviews: 189,
    tags: ['Resep Kuno'],
    imageIcon: '🍢'
  },
  {
    id: 4,
    name: 'Bebek Goreng Krispi Ubud',
    description: 'Bebek ungkep bumbu kuning Bali yang digoreng krispi garing di luar namun sangat lembut di dalam, disajikan dengan sambal matah segar.',
    price: 85000,
    category: 'makanan',
    rating: 4.9,
    reviews: 154,
    tags: ['Pedas', 'Terlaris'],
    imageIcon: '🍗'
  },
  {
    id: 5,
    name: 'Tahu Gejrot Cirebon Istimewa',
    description: 'Tahu pong goreng disiram kuah asam pedas manis dari bawang merah, bawang putih, cabai rawit hijau, dan gula merah asli.',
    price: 25000,
    category: 'camilan',
    rating: 4.6,
    reviews: 98,
    tags: ['Pedas'],
    imageIcon: '🥟'
  },
  {
    id: 6,
    name: 'Pisang Goreng Madu Wijen',
    description: 'Pisang kepok pilihan digoreng tepung renyah dibalut karamel madu alami dan taburan wijen sangrai.',
    price: 28000,
    category: 'camilan',
    rating: 4.8,
    reviews: 176,
    tags: ['Manis', 'Terlaris'],
    imageIcon: '🍌'
  },
  {
    id: 7,
    name: 'Es Cendol Duren Gading',
    description: 'Es serut legendaris berisi cendol pandan wangi alami, buah durian segar, disiram santan gurih dan gula merah kental khas Cilacap.',
    price: 35000,
    category: 'minuman',
    rating: 4.9,
    reviews: 288,
    tags: ['Manis', 'Dingin'],
    imageIcon: '🥤'
  },
  {
    id: 8,
    name: 'Wedang Jahe Serai Keraton',
    description: 'Minuman hangat tradisional dari perasan jahe emprit bakar, serai, cengkeh, kayu manis, dan pemanis gula batu murni.',
    price: 22000,
    category: 'minuman',
    rating: 4.7,
    reviews: 82,
    tags: ['Hangat', 'Sehat'],
    imageIcon: '☕'
  }
]

const filteredItems = computed(() => {
  return menuItems.filter(item => {
    const matchesCategory = activeCategory.value === 'all' || item.category === activeCategory.value
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesCategory && matchesSearch
  })
})
</script>

<template>
  <section id="menu" class="section">
    <div class="container">
      <!-- Header -->
      <div class="section-header">
        <span class="tag">Menu Istimewa</span>
        <h2>Mahakarya Rasa Nusantara</h2>
        <p>Setiap menu diracik langsung oleh juru masak andalan kami untuk melestarikan cita rasa nusantara sejati.</p>
      </div>

      <!-- Controls (Filter Category & Search) -->
      <div class="menu-controls">
        <div class="categories-tab">
          <button 
            v-for="cat in categories" 
            :key="cat.id" 
            class="tab-btn" 
            :class="{ 'active': activeCategory === cat.id }"
            @click="activeCategory = cat.id"
          >
            {{ cat.name }}
          </button>
        </div>
        
        <div class="search-box">
          <div class="search-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.602 10.602z" />
            </svg>
          </div>
          <input 
            type="text" 
            placeholder="Cari hidangan favorit Anda..." 
            v-model="searchQuery" 
            class="search-input"
          />
        </div>
      </div>

      <!-- Menu Grid -->
      <div v-if="filteredItems.length > 0" class="menu-grid">
        <div 
          v-for="item in filteredItems" 
          :key="item.id" 
          class="card menu-card"
        >
          <!-- Food Image Icon Wrapper -->
          <div class="menu-img-container">
            <span class="food-emoji">{{ item.imageIcon }}</span>
            <div class="menu-badge-container">
              <span v-for="tag in item.tags" :key="tag" class="menu-tag" :class="tag.toLowerCase()">
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- Card Content -->
          <div class="menu-card-body">
            <div class="menu-meta">
              <div class="rating-stars">
                <svg v-for="n in 5" :key="n" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="star" :class="{ 'filled': n <= Math.floor(item.rating) }">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span class="rating-value">{{ item.rating }}</span>
              </div>
              <span class="reviews-count">({{ item.reviews }} ulasan)</span>
            </div>

            <h3 class="menu-item-title">{{ item.name }}</h3>
            <p class="menu-item-desc">{{ item.description }}</p>

            <div class="menu-card-footer">
              <div class="price-box">
                <span class="currency">Rp</span>
                <span class="amount">{{ item.price.toLocaleString('id-ID') }}</span>
              </div>
              <button 
                class="btn btn-primary add-to-cart-btn" 
                @click="store.addToCart(item)"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" width="18" height="18">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Tambah
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="empty-menu-state">
        <div class="empty-icon">🍽️</div>
        <h3>Menu Tidak Ditemukan</h3>
        <p>Mohon maaf, kami tidak menemukan menu yang sesuai dengan pencarian Anda.</p>
        <button class="btn btn-secondary" @click="searchQuery = ''; activeCategory = 'all'">Reset Pencarian</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.menu-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 3.5rem;
  flex-wrap: wrap;
}

/* Category filter styling */
.categories-tab {
  display: flex;
  background-color: #f5efe6;
  padding: 0.35rem;
  border-radius: var(--radius-full);
  gap: 0.25rem;
  overflow-x: auto;
  max-width: 100%;
}

.tab-btn {
  background-color: transparent;
  color: var(--color-text-muted);
  font-weight: 600;
  padding: 0.65rem 1.35rem;
  border-radius: var(--radius-full);
  cursor: pointer;
  white-space: nowrap;
  font-size: 0.9rem;
  transition: all var(--transition-fast);
}

.tab-btn.active {
  background-color: var(--color-primary);
  color: #ffffff;
  box-shadow: var(--shadow-sm);
}

/* Search input styling */
.search-box {
  position: relative;
  width: 100%;
  max-width: 320px;
}

.search-icon {
  position: absolute;
  left: 1.15rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  background-color: #ffffff;
  border: 1px solid var(--color-border-warm);
  padding: 0.75rem 1rem 0.75rem 2.85rem;
  border-radius: var(--radius-full);
  font-size: 0.95rem;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
}

.search-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(194, 65, 12, 0.15);
}

/* Menu Grid Card layout */
.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2.25rem;
}

.menu-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.menu-img-container {
  height: 200px;
  background-color: #fdfaf2;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid var(--color-border-warm);
}

.food-emoji {
  font-size: 5.5rem;
  filter: drop-shadow(0 8px 12px rgba(194, 65, 12, 0.15));
  transition: transform var(--transition-normal);
}

.menu-card:hover .food-emoji {
  transform: scale(1.1) rotate(5deg);
}

.menu-badge-container {
  position: absolute;
  top: 1rem;
  left: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.menu-tag {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-full);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #ffffff;
}

.menu-tag.pedas {
  background-color: #dc2626;
}

.menu-tag.favorit, .menu-tag.terlaris {
  background-color: var(--color-accent-gold);
}

.menu-tag.rekomendasi {
  background-color: var(--color-accent);
}

.menu-tag.resep.kuno {
  background-color: #64748b;
}

.menu-tag.manis {
  background-color: #0284c7;
}

.menu-tag.sehat {
  background-color: #059669;
}

/* Card Content Details */
.menu-card-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.menu-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  font-size: 0.8rem;
}

.rating-stars {
  display: flex;
  align-items: center;
  gap: 1px;
}

.star {
  width: 0.9rem;
  height: 0.9rem;
  color: #e2e8f0;
}

.star.filled {
  color: #fbbf24;
}

.rating-value {
  font-weight: 700;
  color: var(--color-secondary);
  margin-left: 0.25rem;
}

.reviews-count {
  color: var(--color-text-muted);
}

.menu-item-title {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  font-family: var(--font-serif);
}

.menu-item-desc {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin-bottom: 1.5rem;
  flex-grow: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Price & Button Footer */
.menu-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--color-border-warm);
  padding-top: 1rem;
}

.price-box {
  display: flex;
  align-items: baseline;
  color: var(--color-primary);
  font-weight: 800;
}

.price-box .currency {
  font-size: 0.85rem;
  margin-right: 2px;
}

.price-box .amount {
  font-size: 1.35rem;
}

.add-to-cart-btn {
  padding: 0.5rem 1.15rem;
  font-size: 0.85rem;
  gap: 0.25rem;
}

/* Empty State */
.empty-menu-state {
  text-align: center;
  padding: 4rem 1rem;
  border: 1px dashed var(--color-border-warm);
  border-radius: var(--radius-lg);
  background-color: #fdfcf9;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-menu-state h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.empty-menu-state p {
  margin-bottom: 1.5rem;
}

@media (max-width: 768px) {
  .menu-controls {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-box {
    max-width: 100%;
  }
}
</style>
