<template>
  <div class="product-list">
    <!-- Grid View -->
    <div v-if="viewMode === 'grid'" class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      <div 
        v-for="product in products" 
        :key="product.id" 
        class="col"
      >
        <div class="card h-100 product-card">
          <div class="position-relative" style="height: 200px; overflow: hidden;">
            <img 
              :src="product.img || '/src/assets/images/placeholder.svg'" 
              :alt="product.name"
              class="card-img-top h-100 w-100 object-fit-cover"
              @error="handleImageError"
              loading="lazy"
            >
            <!-- Badges -->
            <div class="position-absolute top-0 end-0 p-2">
              <span v-if="product.discount" class="badge bg-danger me-1">
                -{{ product.discount }}% OFF
              </span>
              <span v-if="!product.inStock" class="badge bg-secondary">
                Agotado
              </span>
            </div>
          </div>
          
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <h5 class="card-title mb-1" :title="product.name">
                {{ product.name }}
              </h5>
            </div>
            
            <!-- Rating -->
            <div class="d-flex align-items-center mb-2">
              <div class="d-flex align-items-center text-warning">
                <i v-for="i in 5" :key="i" 
                  class="fas fa-star" 
                  :class="{ 'text-muted-light': i > Math.round(product.rating || 0) }"
                  :style="{ fontSize: '0.8rem' }"
                ></i>
                <span class="ms-2 text-muted small">({{ product.reviewCount?.toLocaleString() || 0 }})</span>
              </div>
            </div>
            
            <!-- Description -->
            <p class="card-text text-muted small flex-grow-1 mb-3" style="min-height: 40px;">
              {{ truncateDescription(product.description) || 'Sin descripción disponible' }}
            </p>
            
            <!-- Price and Add to Cart -->
            <div class="mt-auto">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <span class="h5 mb-0 text-primary">${{ product.price.toFixed(2) }}</span>
                  <span v-if="product.originalPrice" class="text-muted text-decoration-line-through ms-2 small">
                    ${{ product.originalPrice.toFixed(2) }}
                  </span>
                </div>
                
                <button 
                  class="btn btn-sm"
                  :class="product.inStock ? 'btn-primary' : 'btn-outline-secondary'"
                  @click="$emit('add-to-cart', product)"
                  :disabled="!isLoggedIn || !product.inStock"
                  :title="!isLoggedIn ? 'Inicia sesión para agregar al carrito' : !product.inStock ? 'Producto agotado' : 'Agregar al carrito'"
                >
                  <i class="fas fa-cart-plus me-1"></i>
                  <span class="d-none d-sm-inline">{{ product.inStock ? 'Agregar' : 'Agotado' }}</span>
                </button>
              </div>
              
              <!-- Stock Status -->
              <div v-if="product.inStock" class="text-success small">
                <i class="fas fa-check-circle me-1"></i> En stock
              </div>
              
              <!-- Login Prompt -->
              <div v-if="!isLoggedIn" class="mt-2">
                <small class="text-muted">
                  <i class="fas fa-info-circle me-1"></i>
                  <router-link to="/login" class="text-decoration-none">Inicia sesión</router-link> para comprar
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- List View -->
    <div v-else class="list-view">
      <div 
        v-for="product in products" 
        :key="'list-' + product.id"
        class="card mb-3 product-list-item"
      >
        <div class="row g-0">
          <div class="col-md-3">
            <div class="position-relative h-100" style="min-height: 180px;">
              <img 
                :src="product.img || '/src/assets/images/placeholder.svg'" 
                :alt="product.name"
                class="img-fluid rounded-start h-100 w-100 object-fit-cover"
                @error="handleImageError"
                loading="lazy"
              >
              <!-- Badges -->
              <div class="position-absolute top-0 end-0 p-2">
                <span v-if="product.discount" class="badge bg-danger me-1">
                  -{{ product.discount }}% OFF
                </span>
                <span v-if="!product.inStock" class="badge bg-secondary">
                  Agotado
                </span>
              </div>
            </div>
          </div>
          <div class="col-md-9">
            <div class="card-body h-100 d-flex flex-column">
              <div class="d-flex justify-content-between mb-2">
                <h5 class="card-title mb-1">{{ product.name }}</h5>
                <div class="d-flex align-items-center">
                  <span class="h5 mb-0 text-primary">${{ product.price.toFixed(2) }}</span>
                  <span v-if="product.originalPrice" class="text-muted text-decoration-line-through ms-2 small">
                    ${{ product.originalPrice.toFixed(2) }}
                  </span>
                </div>
              </div>
              
              <!-- Rating -->
              <div class="d-flex align-items-center mb-2">
                <div class="d-flex align-items-center text-warning">
                  <i v-for="i in 5" :key="i" 
                    class="fas fa-star" 
                    :class="{ 'text-muted-light': i > Math.round(product.rating || 0) }"
                  ></i>
                  <span class="ms-2 text-muted small">({{ product.reviewCount?.toLocaleString() || 0 }} reseñas)</span>
                </div>
              </div>
              
              <!-- Description -->
              <p class="card-text text-muted mb-3">
                {{ product.description || 'Sin descripción disponible' }}
              </p>
              
              <!-- Features -->
              <div v-if="product.colors || product.storage" class="mb-3">
                <div v-if="product.colors" class="d-flex align-items-center mb-2">
                  <span class="text-muted small me-2">Colores:</span>
                  <div class="d-flex flex-wrap gap-1">
                    <span 
                      v-for="(color, index) in product.colors.slice(0, 3)" 
                      :key="index"
                      class="badge bg-light text-dark border"
                    >
                      {{ color }}
                    </span>
                    <span 
                      v-if="product.colors.length > 3" 
                                      class="badge bg-light text-muted border"
                    >
                                      +{{ product.colors.length - 3 }} más
                                    </span>
                                  </div>
                                </div>
                                <div v-if="product.storage" class="d-flex align-items-center">
                                  <span class="text-muted small me-2">Almacenamiento:</span>
                                  <div class="d-flex flex-wrap gap-1">
                                    <span 
                                      v-for="(storage, index) in product.storage" 
                                      :key="index"
                                      class="badge bg-light text-dark border"
                                    >
                                      {{ storage }}
                                    </span>
                                  </div>
                                </div>
                              </div>
              
              <!-- Actions -->
              <div class="mt-auto d-flex justify-content-between align-items-center">
                <div>
                  <span v-if="product.inStock" class="text-success small">
                    <i class="fas fa-check-circle me-1"></i> En stock
                  </span>
                  <span v-else class="text-danger small">
                    <i class="fas fa-times-circle me-1"></i> Agotado
                  </span>
                  
                  <div v-if="!isLoggedIn" class="mt-1">
                    <small class="text-muted">
                      <i class="fas fa-info-circle me-1"></i>
                      <router-link to="/login" class="text-decoration-none">Inicia sesión</router-link> para comprar
                    </small>
                  </div>
                </div>
                
                <button 
                  class="btn"
                  :class="product.inStock ? 'btn-primary' : 'btn-outline-secondary'"
                  @click="$emit('add-to-cart', product)"
                  :disabled="!isLoggedIn || !product.inStock"
                  :title="!isLoggedIn ? 'Inicia sesión para agregar al carrito' : !product.inStock ? 'Producto agotado' : 'Agregar al carrito'"
                >
                  <i class="fas fa-cart-plus me-1"></i>
                  {{ product.inStock ? 'Agregar al carrito' : 'No disponible' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- No Products Message -->
    <div v-if="products.length === 0" class="text-center py-5">
      <div class="py-5">
        <i class="fas fa-box-open fa-3x text-muted mb-3"></i>
        <h4>No se encontraron productos</h4>
        <p class="text-muted">Intenta con otros filtros de búsqueda</p>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'ProductList',
  props: {
    products: {
      type: Array,
      required: true,
      default: () => []
    },
    viewMode: {
      type: String,
      default: 'grid', // 'grid' or 'list'
      validator: (value) => ['grid', 'list'].includes(value)
    }
  },
  computed: {
    ...mapGetters('auth', ['isLoggedIn'])
  },
  methods: {
    handleImageError(event) {
      event.target.src = '/src/assets/images/placeholder.svg'
    },
    
    truncateDescription(description, maxLength = 70) {
      if (!description) return ''
      return description.length > maxLength 
        ? description.substring(0, maxLength) + '...' 
        : description
    },
    
    formatPrice(price) {
      return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS'
      }).format(price)
    }
  }
}
</script>

<style scoped>
/* Shared Styles */
.product-card {
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid rgba(0, 0, 0, 0.08);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.1) !important;
}

.object-fit-cover {
  object-fit: cover;
  object-position: center;
}

.card-title {
  font-size: 1.05rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
  line-height: 1.3;
  display: -webkit-box;
  display: -ms-flexbox;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  -ms-flex-direction: column;
  flex-direction: column;
  overflow: hidden;
  text-overflow: ellipsis;
  min-height: 2.6em;
}

.text-muted-light {
  color: #e0e0e0 !important;
}

/* Badges */
.badge {
  font-weight: 500;
  padding: 0.35em 0.65em;
  border-radius: 0.5rem;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Buttons */
.btn {
  border-radius: 0.5rem;
  font-weight: 500;
  transition: all 0.2s;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
}

.btn-sm {
  padding: 0.35rem 0.75rem;
  font-size: 0.85rem;
}

.btn-primary {
  background-color: #0d6efd;
  border-color: #0d6efd;
}

.btn-primary:hover {
  background-color: #0b5ed7;
  border-color: #0a58ca;
  transform: translateY(-1px);
}

.btn-outline-secondary {
  border-color: #dee2e6;
}

.btn-outline-secondary:hover {
  background-color: #f8f9fa;
  border-color: #dee2e6;
  color: #0d6efd;
}

/* List View Styles */
.product-list-item {
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.product-list-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.1) !important;
}

.product-list-item .card-body {
  padding: 1.25rem;
}

.product-list-item .card-title {
  font-size: 1.15rem;
  margin-bottom: 0.5rem;
  -webkit-line-clamp: 1;
  line-clamp: 1;
}

/* Responsive Adjustments */
@media (max-width: 767.98px) {
  .product-card {
    margin-bottom: 1rem;
  }
  
  .product-list-item .row > [class*="col-"] {
    padding: 0;
  }
  
  .product-list-item .col-md-3 {
    height: 200px;
  }
  
  .product-list-item .col-md-9 {
    padding: 1rem;
  }
  
  .btn {
    width: 100%;
    margin-top: 0.5rem;
  }
}

/* Animation for view switching */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Custom scrollbar for list view */
.list-view {
  scrollbar-width: thin;
  scrollbar-color: #c1c1c1 #f1f1f1;
}

.list-view::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.list-view::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.list-view::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 10px;
}

.list-view::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* Loading skeleton */
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 0.5rem;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
