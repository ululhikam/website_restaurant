import { reactive, watch } from 'vue'

// Initialize reservations from localStorage
const storedReservations = JSON.parse(localStorage.getItem('restoran_reservations') || '[]')

export const store = reactive({
  // Cart State
  cart: [],
  isCartOpen: false,
  
  // Reservation State
  reservations: storedReservations,
  lastBooking: null,
  showBookingSuccess: false,

  // Cart Methods
  addToCart(item) {
    const existing = this.cart.find(i => i.id === item.id)
    if (existing) {
      existing.quantity++
    } else {
      this.cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: 1,
        spiceLevel: 2, // 1: Mild, 2: Medium, 3: Spicy, 4: Extra Hot, 5: Insane
        notes: ''
      })
    }
    this.isCartOpen = true // Open cart immediately when item is added for a smooth UX
  },

  removeFromCart(id) {
    this.cart = this.cart.filter(item => item.id !== id)
  },

  updateQuantity(id, amount) {
    const item = this.cart.find(i => i.id === id)
    if (item) {
      item.quantity += amount
      if (item.quantity <= 0) {
        this.removeFromCart(id)
      }
    }
  },

  updateSpiceLevel(id, level) {
    const item = this.cart.find(i => i.id === id)
    if (item) {
      item.spiceLevel = level
    }
  },

  updateNotes(id, text) {
    const item = this.cart.find(i => i.id === id)
    if (item) {
      item.notes = text
    }
  },

  clearCart() {
    this.cart = []
  },

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  },

  getCartCount() {
    return this.cart.reduce((count, item) => count + item.quantity, 0)
  },

  // WhatsApp Checkout Integration
  checkoutWhatsApp() {
    if (this.cart.length === 0) return

    const phone = '6281234567890' // Dummy WA target number
    let message = `*Halo Rasa Nusantara! Saya ingin memesan hidangan berikut:*\n\n`
    
    this.cart.forEach((item, index) => {
      const spiceLevels = ['Mild', 'Sedang', 'Pedas', 'Sangat Pedas', 'Level Gila 🔥']
      const spice = spiceLevels[item.spiceLevel - 1]
      message += `${index + 1}. *${item.name}* (x${item.quantity})\n`
      message += `   • Kepedasan: ${spice}\n`
      if (item.notes.trim()) {
        message += `   • Catatan: "${item.notes}"\n`
      }
      message += `   • Subtotal: Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n\n`
    })

    const total = this.getCartTotal()
    message += `*Total Pembayaran: Rp ${total.toLocaleString('id-ID')}*\n\n`
    message += `Mohon dikonfirmasi pesanannya untuk segera disiapkan. Terima kasih! 🙏`

    const encodedText = encodeURIComponent(message)
    const url = `https://wa.me/${phone}?text=${encodedText}`
    window.open(url, '_blank')
  },

  // Reservation Methods
  addReservation(reservation) {
    const newReservation = {
      id: Date.now(),
      ...reservation,
      createdAt: new Date().toISOString()
    }
    
    this.reservations.push(newReservation)
    localStorage.setItem('restoran_reservations', JSON.stringify(this.reservations))
    this.lastBooking = newReservation
    this.showBookingSuccess = true
  }
})
