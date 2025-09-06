<template>
  <div class="cart">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h3 class="mb-0">Carrito de Compras</h3>
        <span class="badge bg-primary">{{ cartItemCount }} items</span>
      </div>
      <div class="card-body">
        <div v-if="cart.length === 0" class="empty-cart text-center py-4">
          <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
          <p class="mb-0">Tu carrito está vacío</p>
          <p class="text-muted small">Agrega productos para comenzar</p>
        </div>
        <div v-else>
          <div v-for="(item, index) in cart" :key="index" class="cart-item">
            <div class="item-image">
              <img :src="item.img" :alt="item.name" class="img-fluid">
            </div>
            <div class="item-details">
              <h4>{{ item.name }}</h4>
              <div class="item-price">${{ item.price.toFixed(2) }} c/u</div>
              <div class="item-quantity">
                <button 
                  class="btn btn-sm btn-outline-secondary"
                  @click="updateQuantity({ index, quantity: item.quantity - 1 })"
                  :disabled="item.quantity <= 1"
                >
                  <i class="fas fa-minus"></i>
                </button>
                <input 
                  type="number" 
                  min="1" 
                  class="form-control form-control-sm quantity-input"
                  :value="item.quantity"
                  @input="updateQuantity({ index, quantity: $event.target.valueAsNumber })"
                >
                <button 
                  class="btn btn-sm btn-outline-secondary"
                  @click="updateQuantity({ index, quantity: item.quantity + 1 })"
                >
                  <i class="fas fa-plus"></i>
                </button>
              </div>
            </div>
            <div class="item-actions">
              <div class="item-total">${{ (item.price * item.quantity).toFixed(2) }}</div>
              <button 
                class="btn btn-sm btn-outline-danger" 
                @click="removeFromCart(index)"
                title="Eliminar del carrito"
              >
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>

          <div class="cart-summary mt-4">
            <div class="summary-row">
              <span>Subtotal ({{ cartItemCount }} items):</span>
              <span>${{ cartSubtotal.toFixed(2) }}</span>
            </div>
            <div class="summary-row">
              <span>Impuestos (15%):</span>
              <span>${{ taxAmount.toFixed(2) }}</span>
            </div>
            <div class="summary-row summary-total">
              <span>Total:</span>
              <span>${{ cartTotal.toFixed(2) }}</span>
            </div>
            <button 
              class="btn btn-primary btn-block mt-3"
              @click="proceedToCheckout"
              :disabled="cart.length === 0"
            >
              <i class="fas fa-credit-card me-2"></i>Proceder al pago
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'

export default {
  name: 'Cart',
  computed: {
    ...mapGetters('cart', [
      'cart',
      'cartItemCount',
      'cartSubtotal',
      'taxAmount',
      'cartTotal'
    ])
  },
  methods: {
    ...mapActions('cart', [
      'updateQuantity',
      'removeFromCart'
    ]),
    
    proceedToCheckout() {
      if (this.cart.length > 0) {
        this.$router.push('/checkout')
      }
    }
  }
}
</script>

<style scoped>
.cart {
  position: sticky;
  top: 20px;
}

.card {
  border: none;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.card-header {
  background-color: #f8f9fa;
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
}

.cart-item {
  display: flex;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
  align-items: center;
}

.item-image {
  width: 60px;
  height: 60px;
  margin-right: 15px;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.item-details {
  flex-grow: 1;
}

.item-details h4 {
  font-size: 16px;
  margin: 0 0 5px 0;
}

.item-price {
  font-size: 14px;
  color: #6c757d;
  margin-bottom: 5px;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 5px;
}

.quantity-input {
  width: 50px;
  text-align: center;
  display: inline-block;
}

.item-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin-left: 15px;
}

.item-total {
  font-weight: bold;
  margin-bottom: 5px;
}

.cart-summary {
  padding: 15px 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.summary-total {
  font-size: 1.1em;
  font-weight: bold;
  border-top: 1px solid #eee;
  padding-top: 10px;
  margin-top: 10px;
}

.empty-cart {
  text-align: center;
  padding: 20px 0;
  color: #6c757d;
}

.btn-sm {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
}
</style>
