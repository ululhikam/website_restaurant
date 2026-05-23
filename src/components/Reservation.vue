<script setup>
import { reactive, ref } from 'vue'
import { store } from '../store.js'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  guests: 2,
  date: '',
  time: '18:00',
  preference: 'indoor',
  notes: ''
})

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  date: ''
})

const timeSlots = [
  '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', 
  '17:00', '18:00', '19:00', '20:00', '21:00'
]

const preferences = [
  { id: 'indoor', name: 'Indoor (AC & Nyaman)' },
  { id: 'outdoor', name: 'Outdoor Garden (Asri & Alami)' },
  { id: 'vip', name: 'Private VIP Room (Eksklusif)' },
  { id: 'lesehan', name: 'Lesehan Tradisional (Santai)' }
]

const validate = () => {
  let isValid = true
  
  // Name
  if (!form.name.trim()) {
    errors.name = 'Nama lengkap wajib diisi'
    isValid = false
  } else {
    errors.name = ''
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!form.email.trim()) {
    errors.email = 'Alamat email wajib diisi'
    isValid = false
  } else if (!emailRegex.test(form.email)) {
    errors.email = 'Format email tidak valid'
    isValid = false
  } else {
    errors.email = ''
  }

  // Phone
  if (!form.phone.trim()) {
    errors.phone = 'Nomor WhatsApp wajib diisi'
    isValid = false
  } else {
    errors.phone = ''
  }

  // Date
  if (!form.date) {
    errors.date = 'Tanggal reservasi wajib ditentukan'
    isValid = false
  } else {
    const selectedDate = new Date(form.date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    if (selectedDate < today) {
      errors.date = 'Tanggal tidak boleh di masa lampau'
      isValid = false
    } else {
      errors.date = ''
    }
  }

  return isValid
}

const handleSubmit = () => {
  if (!validate()) return

  // Mock code generation
  const bookingCode = 'RSV-' + Math.random().toString(36).substr(2, 6).toUpperCase()

  const reservationData = {
    code: bookingCode,
    name: form.name,
    email: form.email,
    phone: form.phone,
    guests: form.guests,
    date: form.date,
    time: form.time,
    preference: preferences.find(p => p.id === form.preference).name,
    notes: form.notes
  }

  store.addReservation(reservationData)

  // Reset form
  form.name = ''
  form.email = ''
  form.phone = ''
  form.guests = 2
  form.date = ''
  form.time = '18:00'
  form.preference = 'indoor'
  form.notes = ''
}

const closeSuccessModal = () => {
  store.showBookingSuccess = false
  store.lastBooking = null
}
</script>

<template>
  <section id="reservation" class="section section-bg-warm">
    <div class="container">
      <div class="section-header">
        <span class="tag">Reservasi Meja</span>
        <h2>Amankan Meja Terbaik Anda</h2>
        <p>Nikmati santap malam eksklusif bersama orang tersayang tanpa perlu mengantre. Pesan meja Anda sekarang.</p>
      </div>

      <div class="reservation-box card">
        <div class="reservation-grid">
          <!-- Reservation form -->
          <form @submit.prevent="handleSubmit" class="reservation-form">
            <h3 class="form-title">Formulir Pemesanan</h3>
            
            <div class="form-grid">
              <!-- Name -->
              <div class="form-group">
                <label for="name">Nama Lengkap</label>
                <input 
                  type="text" 
                  id="name" 
                  v-model="form.name" 
                  placeholder="Contoh: Budi Santoso"
                  :class="{ 'input-error': errors.name }"
                />
                <span v-if="errors.name" class="error-msg">{{ errors.name }}</span>
              </div>

              <!-- Phone -->
              <div class="form-group">
                <label for="phone">Nomor WhatsApp</label>
                <input 
                  type="tel" 
                  id="phone" 
                  v-model="form.phone" 
                  placeholder="Contoh: 08123456789"
                  :class="{ 'input-error': errors.phone }"
                />
                <span v-if="errors.phone" class="error-msg">{{ errors.phone }}</span>
              </div>

              <!-- Email -->
              <div class="form-group">
                <label for="email">Alamat Email</label>
                <input 
                  type="email" 
                  id="email" 
                  v-model="form.email" 
                  placeholder="budi@email.com"
                  :class="{ 'input-error': errors.email }"
                />
                <span v-if="errors.email" class="error-msg">{{ errors.email }}</span>
              </div>

              <!-- Guests -->
              <div class="form-group">
                <label for="guests">Jumlah Tamu</label>
                <select id="guests" v-model="form.guests">
                  <option v-for="n in 10" :key="n" :value="n">
                    {{ n }} Orang
                  </option>
                  <option value="group">Grup / Acara (> 10 Orang)</option>
                </select>
              </div>

              <!-- Date -->
              <div class="form-group">
                <label for="date">Tanggal</label>
                <input 
                  type="date" 
                  id="date" 
                  v-model="form.date" 
                  :class="{ 'input-error': errors.date }"
                />
                <span v-if="errors.date" class="error-msg">{{ errors.date }}</span>
              </div>

              <!-- Time -->
              <div class="form-group">
                <label for="time">Waktu Kedatangan</label>
                <select id="time" v-model="form.time">
                  <option v-for="slot in timeSlots" :key="slot" :value="slot">
                    {{ slot }} WIB
                  </option>
                </select>
              </div>

              <!-- Preference Area -->
              <div class="form-group full-width">
                <label>Pilihan Area Duduk</label>
                <div class="preference-radio-grid">
                  <label 
                    v-for="pref in preferences" 
                    :key="pref.id" 
                    class="pref-label-card"
                    :class="{ 'active': form.preference === pref.id }"
                  >
                    <input 
                      type="radio" 
                      name="preference" 
                      :value="pref.id" 
                      v-model="form.preference"
                      class="hidden-radio"
                    />
                    <span class="pref-text">{{ pref.name }}</span>
                  </label>
                </div>
              </div>

              <!-- Notes -->
              <div class="form-group full-width">
                <label for="notes">Catatan Khusus (Opsional)</label>
                <textarea 
                  id="notes" 
                  v-model="form.notes" 
                  rows="3" 
                  placeholder="Contoh: Perayaan ulang tahun pernikahan, mohon siapkan lilin kecil."
                ></textarea>
              </div>
            </div>

            <button type="submit" class="btn btn-primary submit-reservation-btn">
              Konfirmasi Reservasi Meja
            </button>
          </form>

          <!-- Side info -->
          <div class="reservation-info-pane">
            <h3 class="info-title">Ketentuan & Keuntungan</h3>
            
            <div class="info-list">
              <div class="info-item">
                <div class="info-icon">🕒</div>
                <div class="info-details">
                  <h4>Toleransi Keterlambatan</h4>
                  <p>Meja pesanan Anda akan kami amankan hingga 15 menit dari jam reservasi yang tertera.</p>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon">💎</div>
                <div class="info-details">
                  <h4>Tanpa Minimum Order</h4>
                  <p>Tidak ada syarat minimum pembelanjaan untuk reservasi area reguler dan Lesehan.</p>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon">🎻</div>
                <div class="info-details">
                  <h4>Hiburan Musik Tradisional</h4>
                  <p>Nikmati alunan Gamelan secara langsung setiap malam akhir pekan mulai pukul 19:00 WIB.</p>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon">📞</div>
                <div class="info-details">
                  <h4>Butuh Bantuan Cepat?</h4>
                  <p>Hubungi Customer Service kami di nomor <strong>(021) 555-8989</strong> untuk perubahan jadwal mendadak.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Success Modal Overlay -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="store.showBookingSuccess && store.lastBooking" class="modal-overlay" @click="closeSuccessModal">
          <div class="modal-card glass" @click.stop>
            <div class="success-checkmark">
              <div class="check-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" width="36" height="36">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
            </div>
            
            <h2>Reservasi Berhasil!</h2>
            <p class="modal-intro">Kode pemesanan meja Anda telah diterbitkan. Silakan simpan detail di bawah ini:</p>

            <div class="booking-receipt">
              <div class="receipt-header">
                <span class="code-label">Kode Reservasi</span>
                <span class="code-value">{{ store.lastBooking.code }}</span>
              </div>
              
              <div class="receipt-body">
                <div class="receipt-line">
                  <span class="r-label">Nama</span>
                  <span class="r-val">{{ store.lastBooking.name }}</span>
                </div>
                <div class="receipt-line">
                  <span class="r-label">Tamu</span>
                  <span class="r-val">{{ store.lastBooking.guests }} Orang</span>
                </div>
                <div class="receipt-line">
                  <span class="r-label">Waktu</span>
                  <span class="r-val">{{ store.lastBooking.date }} / {{ store.lastBooking.time }} WIB</span>
                </div>
                <div class="receipt-line">
                  <span class="r-label">Area Duduk</span>
                  <span class="r-val">{{ store.lastBooking.preference }}</span>
                </div>
                <div v-if="store.lastBooking.notes" class="receipt-line notes-line">
                  <span class="r-label">Catatan</span>
                  <span class="r-val">"{{ store.lastBooking.notes }}"</span>
                </div>
              </div>
            </div>

            <p class="receipt-footer-text">
              Tunjukkan kode reservasi ini kepada staf penyambut kami setibanya Anda di restoran. Sampai jumpa!
            </p>

            <button class="btn btn-primary close-modal-btn" @click="closeSuccessModal">
              Mengerti & Tutup
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.reservation-box {
  background-color: #ffffff;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.reservation-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
}

/* Form panel */
.reservation-form {
  padding: 3rem;
}

.form-title {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  font-family: var(--font-serif);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group.full-width {
  grid-column: span 2;
}

label {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--color-secondary);
}

input, select, textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-border-warm);
  background-color: #fdfbf7;
  border-radius: var(--radius-md);
  font-size: 0.95rem;
  transition: all var(--transition-normal);
}

input:focus, select:focus, textarea:focus {
  background-color: #ffffff;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(194, 65, 12, 0.1);
}

input.input-error {
  border-color: #ef4444;
  background-color: #fef2f2;
}

.error-msg {
  font-size: 0.75rem;
  color: #ef4444;
  font-weight: 600;
}

/* Preference area visual radio */
.preference-radio-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}

.pref-label-card {
  border: 1px solid var(--color-border-warm);
  background-color: #fdfcf9;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  cursor: pointer;
  text-align: center;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.pref-label-card:hover {
  border-color: var(--color-primary-light);
  background-color: #fffbeb;
}

.pref-label-card.active {
  background-color: var(--color-primary-light);
  border-color: var(--color-primary);
  color: var(--color-primary);
  font-weight: 700;
}

.hidden-radio {
  display: none;
}

.pref-text {
  font-size: 0.85rem;
}

.submit-reservation-btn {
  width: 100%;
  padding: 0.9rem;
}

/* Side info panel */
.reservation-info-pane {
  background-color: var(--color-secondary);
  color: #ffffff;
  padding: 3rem;
  display: flex;
  flex-direction: column;
}

.info-title {
  color: #ffffff;
  font-size: 1.5rem;
  margin-bottom: 2.5rem;
  font-family: var(--font-serif);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 0.75rem;
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.info-item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.info-icon {
  font-size: 1.75rem;
  line-height: 1;
}

.info-details h4 {
  color: #ffffff;
  font-size: 1.05rem;
  font-family: var(--font-sans);
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.info-details p {
  color: #cbd5e1;
  font-size: 0.85rem;
  line-height: 1.5;
}

/* Success Modal Overlay */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(18, 24, 20, 0.6);
  backdrop-filter: blur(8px);
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.modal-card {
  width: 100%;
  max-width: 480px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  text-align: center;
  box-shadow: var(--shadow-xl);
  animation: scaleUp 0.4s var(--transition-slow);
}

.success-checkmark {
  width: 5rem;
  height: 5rem;
  background-color: #dcfce7;
  color: var(--color-success);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem auto;
}

.modal-card h2 {
  font-size: 2rem;
  color: var(--color-secondary);
  margin-bottom: 0.5rem;
}

.modal-intro {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin-bottom: 1.5rem;
}

/* Receipt ticket */
.booking-receipt {
  border: 1px solid var(--color-border-warm);
  background-color: #fdfdfc;
  border-radius: var(--radius-md);
  margin-bottom: 1.5rem;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.receipt-header {
  background-color: var(--color-primary-light);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  border-bottom: 1px dashed var(--color-border-warm);
}

.code-label {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-primary);
}

.code-value {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-secondary);
  font-family: var(--font-serif);
  letter-spacing: 0.02em;
}

.receipt-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.receipt-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
}

.r-label {
  color: var(--color-text-muted);
  font-weight: 600;
}

.r-val {
  font-weight: 700;
  color: var(--color-secondary);
}

.notes-line {
  border-top: 1px solid var(--color-border-warm);
  padding-top: 0.75rem;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
}

.notes-line .r-val {
  font-style: italic;
  font-weight: 500;
  color: var(--color-text-muted);
  text-align: left;
}

.receipt-footer-text {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  margin-bottom: 2rem;
}

.close-modal-btn {
  width: 100%;
  padding: 0.85rem;
}

@media (max-width: 991px) {
  .reservation-grid {
    grid-template-columns: 1fr;
  }
  
  .reservation-info-pane {
    padding: 3rem;
  }
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .form-group.full-width {
    grid-column: span 1;
  }
  
  .preference-radio-grid {
    grid-template-columns: 1fr;
  }
  
  .reservation-form {
    padding: 1.5rem;
  }
}
</style>
