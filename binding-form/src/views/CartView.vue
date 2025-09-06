<template>
  <div class="cart-view">
    <div class="container">
      <div class="row">
        <div class="col-lg-8">
          <div class="card mb-4">
            <div class="card-header bg-white">
              <h2 class="h5 mb-0">Carrito de Compras</h2>
            </div>
            <div class="card-body">
              <div v-if="cartItems.length === 0" class="text-center py-5">
                <i class="fas fa-shopping-cart fa-4x text-muted mb-3"></i>
                <h3>Tu carrito está vacío</h3>
                <p class="text-muted">Agrega productos a tu carrito para continuar</p>
                <router-link to="/" class="btn btn-primary mt-3">
                  <i class="fas fa-arrow-left me-2"></i> Seguir Comprando
                </router-link>
              </div>
              
              <div v-else>
                <div v-for="(item, index) in cartItems" :key="item.id" class="cart-item mb-4 pb-4 border-bottom">
                  <div class="row align-items-center">
                    <div class="col-md-2">
                      <img :src="item.img || '/src/assets/images/placeholder.png'" 
                           :alt="item.name" 
                           class="img-fluid rounded"
                           @error="handleImageError"
                           style="max-height: 80px; object-fit: contain;">
                    </div>
                    <div class="col-md-4">
                      <h5 class="mb-1">{{ item.name }}</h5>
                      <p class="text-muted mb-0">Precio unitario: ${{ item.price.toFixed(2) }}</p>
                    </div>
                    <div class="col-md-3">
                      <div class="input-group" style="max-width: 120px;">
                        <button class="btn btn-outline-secondary" 
                                type="button" 
                                @click="updateQuantity(index, item.quantity - 1)"
                                :disabled="item.quantity <= 1">
                          <i class="fas fa-minus"></i>
                        </button>
                        <input type="number" 
                               class="form-control text-center" 
                               v-model.number="item.quantity" 
                               min="1"
                               @change="updateQuantity(index, item.quantity)">
                        <button class="btn btn-outline-secondary" 
                                type="button" 
                                @click="updateQuantity(index, item.quantity + 1)">
                          <i class="fas fa-plus"></i>
                        </button>
                      </div>
                    </div>
                    <div class="col-md-2 text-end">
                      <div class="fw-bold">${{ (item.price * item.quantity).toFixed(2) }}</div>
                    </div>
                    <div class="col-md-1 text-end">
                      <button class="btn btn-link text-danger" @click="removeFromCart(index)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
                
                <div class="d-flex justify-content-between align-items-center mt-4">
                  <router-link to="/" class="text-decoration-none">
                    <i class="fas fa-arrow-left me-2"></i> Seguir Comprando
                  </router-link>
                  <button class="btn btn-danger" @click="clearCart" :disabled="cartItems.length === 0">
                    <i class="fas fa-trash me-2"></i> Vaciar Carrito
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-lg-4">
          <div class="card">
            <div class="card-header bg-white">
              <h3 class="h6 mb-0">Resumen del Pedido</h3>
            </div>
            <div class="card-body">
              <div class="d-flex justify-content-between mb-2" v-if="cartItems.length > 0">
                <span>Subtotal ({{ cartItemCount }} {{ cartItemCount === 1 ? 'producto' : 'productos' }})</span>
                <span>${{ cartSubtotal.toFixed(2) }}</span>
              </div>
              <div class="d-flex justify-content-between mb-2" v-if="cartItems.length > 0">
                <span>Impuestos (15%)</span>
                <span>${{ taxAmount.toFixed(2) }}</span>
              </div>
              <div class="d-flex justify-content-between mb-3 pb-3 border-bottom" v-if="cartItems.length > 0">
                <span class="fw-bold">Total</span>
                <span class="fw-bold">${{ cartTotal.toFixed(2) }}</span>
              </div>
              
              <button class="btn btn-primary w-100 py-2" 
                      :disabled="cartItems.length === 0"
                      @click="proceedToCheckout">
                Proceder al Pago
              </button>
              
              <div class="mt-3 text-center">
                <small class="text-muted">
                  <i class="fas fa-lock me-1"></i> Pago seguro con encriptación SSL
                </small>
              </div>
            </div>
          </div>
          
          <div class="card mt-4">
            <div class="card-body">
              <h6 class="mb-3">¿Necesitas ayuda?</h6>
              <div class="d-flex align-items-center mb-2">
                <i class="fas fa-phone-alt text-primary me-2"></i>
                <span>+56 9 1234 5678</span>
              </div>
              <div class="d-flex align-items-center">
                <i class="fas fa-envelope text-primary me-2"></i>
                <span>soporte@tiendatelefonos.cl</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'CartView',
  
  computed: {
    ...mapState('cart', ['items']),
    ...mapGetters('cart', ['cartItemCount', 'cartSubtotal', 'taxAmount', 'cartTotal']),
    
    cartItems() {
      return this.items || []
    }
  },
  
  methods: {
    ...mapActions('cart', ['updateQuantity', 'removeFromCart', 'clearCart']),
    
    handleImageError(event) {
      event.target.src = '/src/assets/images/placeholder.png'
    },
    
    proceedToCheckout() {
      if (this.cartItems.length === 0) return
      
      // Verificar si el usuario está autenticado
      if (!this.$store.getters['auth/isLoggedIn']) {
        this.$router.push({ 
          name: 'login',
          query: { redirect: '/checkout' }
        })
      } else {
        this.$router.push('/checkout')
      }
    },
    
    updateQuantity(index, newQuantity) {
      // Asegurarse de que la cantidad sea un número válido
      const quantity = Math.max(1, parseInt(newQuantity) || 1)
      this.$store.dispatch('cart/updateQuantity', { index, quantity })
    }
  }
}
</script>

<style scoped>
.cart-item {
  transition: all 0.2s ease;
}

.cart-item:hover {
  background-color: rgba(0, 0, 0, 0.02);
}

.input-group .btn {
  padding: 0.375rem 0.75rem;
}

.input-group .form-control {
  text-align: center;
  padding: 0.375rem 0.5rem;
}

.btn-link {
  padding: 0.25rem 0.5rem;
  color: #6c757d;
}

.btn-link:hover {
  color: #dc3545;
  text-decoration: none;
}

.text-muted {
  color: #6c757d !important;
}

.border-bottom {
  border-bottom: 1px solid #e9ecef !important;
}
</style>
