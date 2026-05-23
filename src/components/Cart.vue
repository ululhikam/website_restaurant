<script setup>
import { store } from '../store.js'

const getSpiceLabel = (level) => {
  const labels = ['Mild (Tidak Pedas)', 'Sedang', 'Pedas 🔥', 'Sangat Pedas 🔥🔥', 'Level Gila 🌶️🔥']
  return labels[level - 1]
}
</script>

<template>
  <Teleport to="body">
    <!-- Backdrop overlay -->
    <Transition name="fade">
      <div 
        v-if="store.isCartOpen" 
        class="cart-overlay" 
        @click="store.isCartOpen = false"
      ></div>
    </Transition>

    <!-- Sidebar Drawer -->
    <Transition name="slide">
      <div v-if="store.isCartOpen" class="cart-sidebar glass">
        <!-- Cart Header -->
        <div class="cart-header">
          <div class="header-title">
            <h3>Keranjang Anda</h3>
            <span class="items-count">{{ store.getCartCount() }} Menu</span>
          </div>
          <button class="close-btn" @click="store.isCartOpen = false" aria-label="Tutup Keranjang">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" width="22" height="22">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Cart Body -->
        <div class="cart-body">
          <div v-if="store.cart.length > 0" class="cart-items-list">
            <div 
              v-for="item in store.cart" 
              :key="item.id" 
              class="cart-item"
            >
              <div class="item-main-row">
                <!-- Emoji Illustration -->
                <div class="item-visual">
                  <span class="visual-emoji">{{ item.imageIcon }}</span>
                </div>
                
                <!-- Details -->
                <div class="item-details">
                  <h4 class="item-name">{{ item.name }}</h4>
                  <span class="item-price-unit">Rp {{ item.price.toLocaleString('id-ID') }}</span>
                </div>

                <!-- Quantity Controls -->
                <div class="quantity-controller">
                  <button class="qty-btn" @click="store.updateQuantity(item.id, -1)">-</button>
                  <span class="qty-num">{{ item.quantity }}</span>
                  <button class="qty-btn" @click="store.updateQuantity(item.id, 1)">+</button>
                </div>
              </div>

              <!-- Traditional Customization (Spice Level) -->
              <div class="item-customization">
                <div class="custom-row spice-selection">
                  <span class="custom-label">Tingkat Kepedasan:</span>
                  <div class="spice-levels-btn">
                    <button 
                      v-for="level in 5" 
                      :key="level"
                      class="spice-btn"
                      :class="{ 'active': item.spiceLevel === level, [`level-${level}`]: true }"
                      @click="store.updateSpiceLevel(item.id, level)"
                      :title="getSpiceLabel(level)"
                    >
                      {{ level }}
                    </button>
                  </div>
                </div>
                <div class="spice-text-label">{{ getSpiceLabel(item.spiceLevel) }}</div>

                <!-- Notes Input -->
                <div class="custom-row note-input-row">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="14" height="14" class="note-icon">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                  </svg>
                  <input 
                    type="text" 
                    placeholder="Catatan (contoh: kuah dipisah, no kol)..." 
                    :value="item.notes"
                    @input="store.updateNotes(item.id, $event.target.value)"
                    class="note-field"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State Inside Cart -->
          <div v-else class="cart-empty-state">
            <div class="empty-emoji">🛒</div>
            <h4>Keranjang Anda Kosong</h4>
            <p>Sepertinya Anda belum memilih hidangan lezat kami. Jelajahi menu sekarang!</p>
            <button class="btn btn-primary" @click="store.isCartOpen = false">Jelajahi Menu</button>
          </div>
        </div>

        <!-- Cart Footer -->
        <div v-if="store.cart.length > 0" class="cart-footer">
          <div class="summary-line">
            <span>Subtotal</span>
            <span class="subtotal-val">Rp {{ store.getCartTotal().toLocaleString('id-ID') }}</span>
          </div>
          <div class="summary-line tax-line">
            <span>Biaya Pemesanan (Pajak + Service)</span>
            <span class="tax-val">GRATIS UMKM</span>
          </div>
          <div class="summary-line total-line">
            <span>Total Pembayaran</span>
            <span class="total-val">Rp {{ store.getCartTotal().toLocaleString('id-ID') }}</span>
          </div>

          <button class="btn btn-primary checkout-btn" @click="store.checkoutWhatsApp">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" width="18" height="18" class="wa-icon">
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 512l148.5-39c32.8 17.9 69.6 27.3 107.4 27.3 122.4 0 222-99.6 222-222 0-59.3-23.2-115-65-156.9zM223.9 474c-33.2 0-65.7-8.9-94-25.7l-6.7-4-88 23.1 23.5-85.8-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
            </svg>
            Pesan Sekarang (WhatsApp)
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.cart-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(18, 24, 20, 0.4);
  backdrop-filter: blur(4px);
  z-index: 1050;
}

.cart-sidebar {
  position: fixed;
  top: 0;
  right: 0;
  width: 100%;
  max-width: 440px;
  height: 100vh;
  z-index: 1060;
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  border-left: 1px solid rgba(255, 255, 255, 0.5);
}

.cart-header {
  padding: 1.5rem;
  border-bottom: 1px solid var(--color-border-warm);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-title h3 {
  font-size: 1.35rem;
  font-family: var(--font-serif);
}

.items-count {
  font-size: 0.8rem;
  font-weight: 700;
  background-color: var(--color-primary-light);
  color: var(--color-primary);
  padding: 0.2rem 0.5rem;
  border-radius: var(--radius-full);
  margin-left: 0.5rem;
}

.close-btn {
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: color var(--transition-fast);
}

.close-btn:hover {
  color: var(--color-primary);
}

.cart-body {
  flex-grow: 1;
  overflow-y: auto;
  padding: 1.5rem;
}

.cart-items-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-item {
  background-color: #ffffff;
  border: 1px solid var(--color-border-warm);
  border-radius: var(--radius-md);
  padding: 1rem;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.item-main-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.item-visual {
  width: 3rem;
  height: 3rem;
  background-color: #fdfaf2;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border-warm);
}

.visual-emoji {
  font-size: 1.8rem;
}

.item-details {
  flex-grow: 1;
}

.item-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-secondary);
  line-height: 1.2;
}

.item-price-unit {
  font-size: 0.85rem;
  color: var(--color-primary);
  font-weight: 600;
}

/* Quantity controls */
.quantity-controller {
  display: flex;
  align-items: center;
  background-color: #f8fafc;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.qty-btn {
  background-color: transparent;
  color: var(--color-text-dark);
  font-weight: 700;
  width: 1.75rem;
  height: 1.75rem;
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.qty-btn:hover {
  background-color: #e2e8f0;
}

.qty-num {
  font-size: 0.85rem;
  font-weight: 700;
  min-width: 1.5rem;
  text-align: center;
}

/* Customizations */
.item-customization {
  border-top: 1px dashed var(--color-border-warm);
  padding-top: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.custom-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.custom-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-muted);
}

.spice-levels-btn {
  display: flex;
  gap: 3px;
}

.spice-btn {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background-color: #f1f5f9;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.spice-btn.active {
  color: #ffffff;
}

.spice-btn.active.level-1 { background-color: #10b981; }
.spice-btn.active.level-2 { background-color: #fbbf24; }
.spice-btn.active.level-3 { background-color: #f59e0b; }
.spice-btn.active.level-4 { background-color: #ea580c; }
.spice-btn.active.level-5 { background-color: #dc2626; animation: pulseGlow 1.5s infinite; }

.spice-text-label {
  font-size: 0.7rem;
  font-weight: 700;
  text-align: right;
  color: var(--color-primary);
  margin-top: -0.25rem;
}

.note-input-row {
  background-color: #fafaf9;
  border: 1px solid var(--color-border-warm);
  padding: 0.35rem 0.6rem;
  border-radius: var(--radius-sm);
  margin-top: 0.25rem;
}

.note-icon {
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.note-field {
  width: 100%;
  background: transparent;
  font-size: 0.75rem;
  color: var(--color-text-dark);
}

/* Empty State */
.cart-empty-state {
  text-align: center;
  padding: 4rem 1rem;
}

.empty-emoji {
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.cart-empty-state h4 {
  font-size: 1.15rem;
  margin-bottom: 0.5rem;
}

.cart-empty-state p {
  font-size: 0.85rem;
  margin-bottom: 1.5rem;
}

/* Cart Footer */
.cart-footer {
  padding: 1.5rem;
  border-top: 1px solid var(--color-border-warm);
  background-color: #fafaf9;
}

.summary-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin-bottom: 0.5rem;
}

.subtotal-val {
  font-weight: 600;
  color: var(--color-secondary);
}

.tax-line {
  font-size: 0.8rem;
  border-bottom: 1px solid var(--color-border-warm);
  padding-bottom: 0.75rem;
  margin-bottom: 0.75rem;
}

.tax-val {
  color: var(--color-success);
  font-weight: 700;
}

.total-line {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--color-secondary);
  margin-bottom: 1.5rem;
}

.total-val {
  color: var(--color-primary);
  font-size: 1.25rem;
}

.checkout-btn {
  width: 100%;
  padding: 0.9rem;
  border-radius: var(--radius-md);
  box-shadow: 0 10px 20px -5px rgba(22, 163, 74, 0.2);
  background-color: var(--color-success);
}

.checkout-btn:hover {
  background-color: #15803d;
  box-shadow: 0 15px 30px -5px rgba(22, 163, 74, 0.35);
  transform: translateY(-2px);
}

.wa-icon {
  margin-right: 0.25rem;
}

/* Vue Transitions */
.fade-enter-active, .fade-leave-active {
  transition: opacity var(--transition-normal);
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.slide-enter-active, .slide-leave-active {
  transition: transform var(--transition-normal) ease-in-out;
}
.slide-enter-from, .slide-leave-to {
  transform: translateX(100%);
}
</style>
