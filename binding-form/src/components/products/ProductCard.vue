<template>
  <div class="product-card h-100">
    <div class="product-image-container">
      <img :src="product.img" :alt="product.name" class="product-image" @error="setDefaultImage">
      <div v-if="!isLoggedIn" class="login-required-overlay">
        <i class="fas fa-lock me-2"></i>Inicia sesión para comprar
      </div>
    </div>
    <div class="product-info p-3 d-flex flex-column h-100">
      <h3 class="product-title h5 mb-2">{{ product.name }}</h3>
      <div class="product-price mb-3">${{ product.price.toFixed(2) }}</div>
      
      <div class="mt-auto">
        <div class="input-group mb-2">
          <button 
            class="btn btn-outline-secondary" 
            type="button"
            @click="decreaseQuantity"
            :disabled="quantity <= 1"
          >
            <i class="fas fa-minus"></i>
          </button>
          <input 
            type="number" 
            min="1" 
            class="form-control text-center" 
            v-model.number="quantity"
            @change="validateQuantity"
            :disabled="!isLoggedIn"
          >
          <button 
            class="btn btn-outline-secondary" 
            type="button"
            @click="increaseQuantity"
            :disabled="!isLoggedIn"
          >
            <i class="fas fa-plus"></i>
          </button>
        </div>
        
        <button 
          class="btn btn-success w-100" 
          @click="addToCart"
          :disabled="!isLoggedIn || quantity < 1"
          :class="{ 'disabled': !isLoggedIn }"
        >
          <i class="fas fa-cart-plus me-2"></i>
          {{ isLoggedIn ? 'Añadir al carrito' : 'Inicia sesión' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    },
    isLoggedIn: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      quantity: 1,
      defaultImage: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmMWYxZjEiLz48dGV4dCB4PSI1MCIgeT0iNTUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzc3NyI+SW1hZ2VuIG5vIGRpc3BvbmlibGU8L3RleHQ+PC9zdmc+'
    }
  },
  methods: {
    ...mapActions('cart', ['addToCart']),
    
    setDefaultImage(event) {
      event.target.src = this.defaultImage
    },
    
    increaseQuantity() {
      this.quantity++
    },
    
    decreaseQuantity() {
      if (this.quantity > 1) {
        this.quantity--
      }
    },
    
    validateQuantity() {
      if (this.quantity < 1 || isNaN(this.quantity)) {
        this.quantity = 1
      }
    },
    
    addToCart() {
      if (this.quantity > 0 && this.isLoggedIn) {
        this.addToCart({
          ...this.product,
          quantity: this.quantity
        })
        
        // Mostrar notificación
        this.$toast.success(`${this.quantity} ${this.product.name} agregado al carrito`, {
          position: 'top-right',
          duration: 3000
        })
        
        // Resetear cantidad
        this.quantity = 1
      } else if (!this.isLoggedIn) {
        this.$router.push('/login')
      }
    }
  }
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

.product-image-container {
  position: relative;
  background-color: #f8f9fa;
  height: 200px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.product-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.login-required-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .login-required-overlay {
  opacity: 1;
}

.product-info {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-title {
  font-size: 1rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  line-height: 1.3;
  display: -webkit-box;
  display: -ms-flexbox;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  -ms-flex-direction: column;
  flex-direction: column;
  overflow: hidden;
  min-height: 2.6em;
}

.product-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #28a745;
  margin-bottom: 1rem;
}

.quantity-input {
  text-align: center;
  -moz-appearance: textfield;
  appearance: textfield;
}

.quantity-input::-webkit-outer-spin-button,
.quantity-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.btn-outline-secondary {
  border-color: #dee2e6;
}

.btn-outline-secondary:not(:disabled):hover {
  background-color: #f8f9fa;
  border-color: #dee2e6;
  color: #6c757d;
}

.btn-success {
  font-weight: 500;
  transition: all 0.2s;
}

.btn-success:hover {
  transform: translateY(-1px);
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.1);
}

.btn-success:active {
  transform: translateY(0);
}

.btn-success.disabled,
.btn-success:disabled {
  background-color: #6c757d;
  border-color: #6c757d;
  cursor: not-allowed;
}

.input-group-text {
  background-color: #f8f9fa;
}
</style>
