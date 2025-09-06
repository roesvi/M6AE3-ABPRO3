<template>
  <div class="home">
    <!-- Header with Cart Link -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="mb-0">Nuestros Productos</h1>
      <router-link to="/carrito" class="btn btn-primary position-relative">
        <i class="fas fa-shopping-cart me-2"></i>Carrito
        <span v-if="cartItemCount > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          {{ cartItemCount }}
          <span class="visually-hidden">productos en el carrito</span>
        </span>
      </router-link>
    </div>
    
    <!-- Search and Filter Bar -->
    <div class="card mb-4">
      <div class="card-body">
        <div class="row g-3">
          <!-- Search Input -->
          <div class="col-md-4">
            <div class="input-group">
              <span class="input-group-text"><i class="fas fa-search"></i></span>
              <input 
                type="text" 
                class="form-control" 
                placeholder="Buscar productos..."
                v-model="searchQuery"
                @input="onSearchInput"
              >
            </div>
          </div>
          
          <!-- Price Range -->
          <div class="col-md-4">
            <div class="d-flex align-items-center">
              <label class="form-label mb-0 me-2">Precio:</label>
              <input 
                type="range" 
                class="form-range flex-grow-1" 
                min="0" 
                :max="maxPrice" 
                step="10"
                v-model="priceRange"
                @input="filterProducts"
              >
              <span class="ms-2 text-nowrap">Hasta ${{ priceRange }}</span>
            </div>
          </div>
          
          <!-- Stock Filter -->
          <div class="col-md-2">
            <div class="form-check">
              <input 
                class="form-check-input" 
                type="checkbox" 
                id="inStockOnly"
                v-model="inStockOnly"
                @change="filterProducts"
              >
              <label class="form-check-label" for="inStockOnly">
                Solo en stock
              </label>
            </div>
          </div>
          
          <!-- Sale Items Filter -->
          <div class="col-md-2">
            <div class="form-check">
              <input 
                class="form-check-input" 
                type="checkbox" 
                id="onSaleOnly"
                v-model="onSaleOnly"
                @change="filterProducts"
              >
              <label class="form-check-label" for="onSaleOnly">
                En oferta
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Main Content -->
    <div class="row">
      <!-- Sidebar Filters -->
      <div class="col-lg-3 mb-4">
        <div class="card">
          <div class="card-header bg-light">
            <h5 class="mb-0">Filtros</h5>
          </div>
          <div class="card-body">
            <!-- Categories -->
            <div class="mb-4">
              <h6 class="fw-bold mb-3">Categorías</h6>
              <div class="list-group list-group-flush">
                <button 
                  v-for="category in categories" 
                  :key="category.id"
                  class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                  :class="{ 'active': selectedCategory === category.id }"
                  @click="selectCategory(category.id)"
                >
                  {{ category.name }}
                  <span class="badge bg-primary rounded-pill">{{ category.count }}</span>
                </button>
              </div>
            </div>
            
            <!-- Brands -->
            <div class="mb-4">
              <h6 class="fw-bold mb-3">Marcas</h6>
              <div class="form-check mb-2" v-for="brand in brands" :key="brand">
                <input 
                  class="form-check-input" 
                  type="checkbox" 
                  :id="'brand-' + brand"
                  :value="brand"
                  v-model="selectedBrands"
                  @change="filterProducts"
                >
                <label class="form-check-label" :for="'brand-' + brand">
                  {{ brand }}
                </label>
              </div>
            </div>
            
            <!-- Price Range -->
            <div class="mb-4">
              <h6 class="fw-bold mb-3">Rango de Precio</h6>
              <div class="d-flex justify-content-between mb-2">
                <span>Mín: $0</span>
                <span>Máx: ${{ maxPrice }}</span>
              </div>
              <div class="d-flex align-items-center">
                <input 
                  type="range" 
                  class="form-range" 
                  min="0" 
                  :max="maxPrice" 
                  step="10"
                  v-model="priceRange"
                  @input="filterProducts"
                >
              </div>
              <div class="d-flex justify-content-between mt-2">
                <span>$0</span>
                <span>${{ priceRange }}</span>
              </div>
            </div>
            
            <!-- Reset Filters -->
            <button 
              class="btn btn-outline-secondary w-100"
              @click="resetFilters"
            >
              <i class="fas fa-sync-alt me-2"></i>Restablecer filtros
            </button>
          </div>
        </div>
      </div>
      
      <!-- Products -->
      <div class="col-lg-9">
        <!-- Products Header -->
        <div class="d-flex justify-content-between align-items-center mb-4">
          <div class="d-flex align-items-center">
            <h5 class="mb-0 me-3">
              {{ filteredProducts.length }} productos encontrados
            </h5>
            <div v-if="isLoading" class="spinner-border spinner-border-sm text-primary ms-2" role="status">
              <span class="visually-hidden">Cargando...</span>
            </div>
          </div>
          
          <!-- Sort Dropdown -->
          <div class="d-flex align-items-center">
            <label class="me-2 mb-0">Ordenar por:</label>
            <select 
              class="form-select form-select-sm" 
              style="width: auto;"
              v-model="sortBy"
              @change="sortProducts"
            >
              <option value="featured">Destacados</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="rating">Mejor Valorados</option>
              <option value="discount">Mejores Descuentos</option>
            </select>
            
            <!-- View Toggle -->
            <div class="btn-group ms-3" role="group">
              <button 
                type="button" 
                class="btn btn-outline-secondary"
                :class="{ 'active': viewMode === 'grid' }"
                @click="viewMode = 'grid'"
                title="Vista de cuadrícula"
              >
                <i class="fas fa-th"></i>
              </button>
              <button 
                type="button" 
                class="btn btn-outline-secondary"
                :class="{ 'active': viewMode === 'list' }"
                @click="viewMode = 'list'"
                title="Vista de lista"
              >
                <i class="fas fa-list"></i>
              </button>
            </div>
          </div>
        </div>
        
        <!-- Product List -->
        <ProductList 
          :products="paginatedProducts"
          @add-to-cart="addToCartHandler"
          :view-mode="viewMode"
          :key="'product-list-' + viewMode + '-' + currentPage"
        />
        
        <!-- Pagination -->
        <nav v-if="totalPages > 1" class="mt-4">
          <ul class="pagination justify-content-center">
            <li class="page-item" :class="{ 'disabled': currentPage === 1 }">
              <button class="page-link" @click="changePage(currentPage - 1)" :disabled="currentPage === 1">
                <i class="fas fa-chevron-left"></i>
              </button>
            </li>
            
            <li v-for="page in visiblePages" :key="page" class="page-item" :class="{ 'active': page === currentPage }">
              <button class="page-link" @click="changePage(page)">
                {{ page }}
              </button>
            </li>
            
            <li class="page-item" :class="{ disabled: currentPage === totalPages }">
              <button 
                class="page-link" 
                @click="nextPage" 
                :disabled="currentPage === totalPages"
              >
                <i class="fas fa-chevron-right"></i>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters } from 'vuex'
import ProductList from '@/components/products/ProductList.vue'

export default {
  name: 'HomeView',
  components: {
    ProductList
  },
  data() {
    return {
      searchQuery: '',
      sortBy: 'featured',
      currentPage: 1,
      itemsPerPage: 12,
      priceRange: 2000,
      inStockOnly: false,
      onSaleOnly: false,
      selectedCategory: null,
      selectedBrands: [],
      debounceTimer: null,
      viewMode: 'grid' // 'grid' or 'list'
    }
  },
  computed: {
    ...mapState({
      products: state => state.products.items,
      isLoading: state => state.products.isLoading,
      error: state => state.products.error
    }),
    ...mapGetters('cart', ['cartItemCount']),
    ...mapGetters('auth', ['isLoggedIn']),
    
    filteredProducts() {
      let filtered = [...this.products]
      
      // Apply search filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(product => 
          product.name.toLowerCase().includes(query) || 
          (product.description && product.description.toLowerCase().includes(query)) ||
          (product.brand && product.brand.toLowerCase().includes(query))
        )
      }
      
      // Apply price filter
      filtered = filtered.filter(product => product.price <= this.priceRange)
      
      // Apply in-stock filter
      if (this.inStockOnly) {
        filtered = filtered.filter(product => product.inStock)
      }
      
      // Apply on-sale filter
      if (this.onSaleOnly) {
        filtered = filtered.filter(product => product.discount > 0)
      }
      
      // Apply category filter
      if (this.selectedCategory) {
        filtered = filtered.filter(product => product.category === this.selectedCategory)
      }
      
      // Apply brand filter
      if (this.selectedBrands.length > 0) {
        filtered = filtered.filter(product => this.selectedBrands.includes(product.brand))
      }
      
      return filtered
    },
    
    sortedProducts() {
      const products = [...this.filteredProducts]
      
      switch (this.sortBy) {
        case 'price-asc':
          return products.sort((a, b) => a.price - b.price)
        case 'price-desc':
          return products.sort((a, b) => b.price - a.price)
        case 'rating':
          return products.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        case 'discount':
          return products.sort((a, b) => (b.discount || 0) - (a.discount || 0))
        case 'featured':
        default:
          // Sort by featured first, then by rating
          return [...products].sort((a, b) => {
            // Featured items first
            if (a.featured && !b.featured) return -1
            if (!a.featured && b.featured) return 1
            
            // Then by rating (higher first)
            const ratingA = a.rating || 0
            const ratingB = b.rating || 0
            if (ratingA > ratingB) return -1
            if (ratingA < ratingB) return 1
            
            // Finally by name (alphabetical)
            return a.name.localeCompare(b.name)
          })
      }
    },
    
    paginatedProducts() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.sortedProducts.slice(start, end)
    },
    
    totalPages() {
      return Math.ceil(this.filteredProducts.length / this.itemsPerPage)
    },
    
    visiblePages() {
      const pages = []
      const maxVisiblePages = 5
      let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2))
      let endPage = startPage + maxVisiblePages - 1
      
      if (endPage > this.totalPages) {
        endPage = this.totalPages
        startPage = Math.max(1, endPage - maxVisiblePages + 1)
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }
      
      return pages
    },
    
    maxPrice() {
      if (this.products.length === 0) return 1000
      return Math.max(...this.products.map(p => p.price), 1000)
    },
    
    categories() {
      // Group products by category and count
      const categoryCounts = {}
      this.products.forEach(product => {
        if (product.category) {
          categoryCounts[product.category] = (categoryCounts[product.category] || 0) + 1
        }
      })
      
      // Convert to array of {id, name, count}
      return Object.entries(categoryCounts).map(([id, count]) => ({
        id,
        name: this.formatCategoryName(id),
        count
      })).sort((a, b) => b.count - a.count)
    },
    
    brands() {
      // Extract unique brands from products
      const brands = new Set()
      this.products.forEach(product => {
        if (product.brand) {
          brands.add(product.brand)
        }
      })
      return Array.from(brands).sort()
    }
  },
  
  watch: {
    currentPage() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    viewMode() {
      // Reset to first page when changing view mode
      this.currentPage = 1
    },
    priceRange() {
      // Update the price range filter when max price changes
      this.filterProducts()
    }
  },
  
  created() {
    this.fetchProducts()
    // Set initial price range to max price
    this.$nextTick(() => {
      this.priceRange = this.maxPrice
    })
  },
  
  methods: {
    ...mapActions('products', ['fetchProducts']),
    ...mapActions('cart', ['addItemToCart']),
    
    formatCategoryName(id) {
      // Convert category ID to display name
      const names = {
        smartphones: 'Smartphones',
        laptops: 'Laptops',
        tablets: 'Tablets',
        accessories: 'Accesorios',
        audio: 'Audio',
        wearables: 'Wearables',
        gaming: 'Gaming',
        photography: 'Fotografía',
        tv: 'TV y Cine en Casa',
        smart_home: 'Hogar Inteligente'
      }
      return names[id] || id.split('_').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' ')
    },
    
    onSearchInput() {
      // Debounce search to avoid too many re-renders
      clearTimeout(this.debounceTimer)
      this.debounceTimer = setTimeout(() => {
        this.filterProducts()
      }, 300)
    },
    
    filterProducts() {
      // Reset to first page when filters change
      this.currentPage = 1
    },
    
    sortProducts() {
      // Just trigger a re-render
      this.$forceUpdate()
    },
    
    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page
      }
    },
    
    selectCategory(categoryId) {
      this.selectedCategory = this.selectedCategory === categoryId ? null : categoryId
      this.filterProducts()
    },
    
    resetFilters() {
      this.searchQuery = ''
      this.priceRange = this.maxPrice
      this.inStockOnly = false
      this.onSaleOnly = false
      this.selectedCategory = null
      this.selectedBrands = []
      this.sortBy = 'featured'
      this.currentPage = 1
    },
    
    async addToCartHandler(product) {
      if (!this.isLoggedIn) {
        this.$toast.info('Por favor inicia sesión para agregar productos al carrito');
        this.$router.push({ name: 'login', query: { redirect: this.$route.fullPath } });
        return;
      }
      
      if (!product.inStock) {
        this.$toast.warning('Este producto no está disponible en este momento');
        return;
      }
      
      try {
        await this.addItemToCart({ 
          id: product.id,
          name: product.name,
          price: product.price,
          img: product.img,
          quantity: 1,
          inStock: product.inStock
        });
        
        this.$toast.success('Producto agregado al carrito', {
          position: 'top-right',
          duration: 3000,
          action: {
            text: 'Ver carrito',
            onClick: () => this.$router.push('/carrito')
          }
        });
      } catch (error) {
        console.error('Error al agregar al carrito:', error);
        this.$toast.error('Error al agregar el producto al carrito');
      }
    }
  }
}
</script>

<style scoped>
  /* updated styles */
  .home {
    padding: 2rem 0 4rem;
    background-color: #f8f9fa;
    min-height: calc(100vh - 72px);
  }

  /* Card styles */
  .card {
    border: 1px solid rgba(0, 0, 0, 0.1);
    box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    border-radius: 0.75rem;
    overflow: hidden;
  }

  .card:hover {
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }

  /* Filter sidebar */
  .list-group-item {
    border: none;
    border-radius: 0.375rem !important;
    margin-bottom: 0.25rem;
    padding: 0.5rem 1rem;
    transition: all 0.2s ease;
  }

  .list-group-item:hover, 
  .list-group-item.active {
    background-color: #f8f9fa;
    color: #0d6efd;
    font-weight: 500;
  }

  .list-group-item.active {
    background-color: #e9ecef;
    border-left: 3px solid #0d6efd;
  }

  /* Form controls */
  .form-range::-webkit-slider-thumb {
    background: #0d6efd;
  }

  .form-range:focus::-webkit-slider-thumb {
    box-shadow: 0 0 0 1px #fff, 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
  }

  /* View toggle buttons */
  .btn-group .btn {
    padding: 0.25rem 0.75rem;
  }

  .btn-group .btn i {
    font-size: 1rem;
  }

  .btn-group .btn.active {
    background-color: #e9ecef;
    border-color: #dee2e6;
    color: #0d6efd;
  }

  /* Pagination */
  .pagination {
    margin: 1.5rem 0;
  }

  .page-link {
    color: #0d6efd;
    border: 1px solid #dee2e6;
    margin: 0 0.25rem;
    border-radius: 0.375rem !important;
    min-width: 2.5rem;
    text-align: center;
  }

  .page-item.active .page-link {
    background-color: #0d6efd;
    border-color: #0d6efd;
    color: white;
  }

  .page-item.disabled .page-link {
    color: #6c757d;
    pointer-events: none;
    background-color: #fff;
    border-color: #dee2e6;
  }

  /* Loading state */
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  .loading {
    animation: pulse 1.5s ease-in-out infinite;
  }

  /* Price range slider */
  .range-slider {
    width: 100%;
    margin: 1rem 0;
  }

  .range-slider__range {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 8px;
    border-radius: 4px;
    background: #e9ecef;
    outline: none;
    padding: 0;
    margin: 10px 0;
  }

  .range-slider__range::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #0d6efd;
    cursor: pointer;
    transition: all 0.15s ease-in-out;
  }

  .range-slider__range::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #0d6efd;
    cursor: pointer;
    transition: all 0.15s ease-in-out;
    border: none;
  }

  .range-slider__range::-webkit-slider-thumb:hover,
  .range-slider__range::-moz-range-thumb:hover {
    transform: scale(1.2);
    box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
  }

  .range-slider__value {
    display: inline-block;
    position: relative;
    width: 60px;
    color: #fff;
    line-height: 20px;
    text-align: center;
    border-radius: 3px;
    background: #0d6efd;
    padding: 5px 10px;
    margin-left: 8px;
    font-size: 0.875rem;
  }

  .range-slider__value:after {
    position: absolute;
    top: 8px;
    left: -7px;
    width: 0;
    height: 0;
    border-top: 7px solid transparent;
    border-right: 7px solid #0d6efd;
    border-bottom: 7px solid transparent;
    content: '';
  }

  /* Custom scrollbar for filters */
  .filter-scroll {
    max-height: 200px;
    overflow-y: auto;
    padding-right: 0.5rem;
    margin-bottom: 1rem;
    scrollbar-width: thin;
    scrollbar-color: #c1c1c1 #f1f1f1;
  }

  .filter-scroll::-webkit-scrollbar {
    width: 6px;
  }

  .filter-scroll::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
  }

  .filter-scroll::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 10px;
  }

  .filter-scroll::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }

  /* Empty state */
  .empty-state {
    text-align: center;
    padding: 3rem 1rem;
    color: #6c757d;
  }

  .empty-state i {
    font-size: 3rem;
    margin-bottom: 1rem;
    opacity: 0.5;
    color: #6c757d;
  }

  .empty-state p {
    font-size: 1.1rem;
    margin-bottom: 1.5rem;
  }

  /* Badge styles */
  .badge {
    font-weight: 500;
    padding: 0.35em 0.65em;
    border-radius: 0.5rem;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .badge.bg-success {
    background-color: #198754 !important;
  }

  .badge.bg-danger {
    background-color: #dc3545 !important;
  }

  .badge.bg-warning {
    color: #000;
    background-color: #ffc107 !important;
  }

  /* Animation for view switching */
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s ease;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }

  /* Product grid and list view */
  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .products-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  /* Filter section */
  .filter-section {
    background: #fff;
    border-radius: 0.75rem;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.05);
  }

  .filter-section h5 {
    font-weight: 600;
    margin-bottom: 1rem;
    color: #2c3e50;
    font-size: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  /* Price range filter */
  .price-range {
    padding: 1rem 0;
  }

  .price-range-labels {
    display: flex;
    justify-content: space-between;
    margin-top: 0.5rem;
    color: #6c757d;
    font-size: 0.875rem;
  }

  /* Responsive adjustments */
  @media (max-width: 991.98px) {
    .col-lg-3 {
      margin-bottom: 1.5rem;
    }
    
    .btn-group {
      margin-top: 1rem;
    }
  }

  @media (max-width: 767.98px) {
    .d-flex.justify-content-between.align-items-center {
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }
    
    .d-flex.align-items-center {
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    
    .form-select {
      width: 100% !important;
    }
    
    .header-actions {
      flex-direction: column;
      align-items: stretch;
    }
    
    .sort-options {
      width: 100%;
    }
    
    .view-toggle {
      align-self: flex-end;
    }
  }

  /* Product card hover effect */
  .product-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.08);
  }

  /* Product list item */
  .product-list-item {
    background: white;
    border-radius: 0.75rem;
    overflow: hidden;
    transition: all 0.2s ease;
    border: 1px solid rgba(0, 0, 0, 0.1);
  }

  .product-list-item:hover {
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
  }

  /* Responsive images */
  .product-img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  .product-img-container {
    overflow: hidden;
  }

  .product-img-container:hover .product-img {
    transform: scale(1.05);
  }

  /* Product info */
  .product-title {
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 0.5rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    min-height: 3em;
    line-clamp: 2;
    max-height: 3em;
  }

  .product-description {
    color: #6c757d;
    font-size: 0.9rem;
    margin-bottom: 0.75rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    min-height: 4.5em;
    line-clamp: 3;
    max-height: 4.5em;
  }

  .product-price {
    font-weight: 700;
    font-size: 1.25rem;
    color: #2c3e50;
    margin-bottom: 0.5rem;
  }

  .product-original-price {
    text-decoration: line-through;
    color: #6c757d;
    font-size: 0.9rem;
    margin-right: 0.5rem;
  }

  .product-discount {
    color: #198754;
    font-weight: 600;
    font-size: 0.9rem;
  }

  /* Rating */
  .rating {
    color: #ffc107;
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  .rating-count {
    color: #6c757d;
    font-size: 0.85rem;
    margin-left: 0.5rem;
  }

  /* Stock status */
  .stock-status {
    font-size: 0.85rem;
    font-weight: 500;
    margin-bottom: 0.75rem;
  }

  .stock-status.in-stock {
    color: #198754;
  }

  .stock-status.low-stock {
    color: #fd7e14;
  }

  .stock-status.out-of-stock {
    color: #dc3545;
  }

  /* Action buttons */
  .action-buttons {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
  }

  /* Responsive adjustments for product list view */
  @media (min-width: 992px) {
    .product-list-item {
      display: flex;
      align-items: center;
      padding: 1rem;
    }
    
    .product-list-item .product-img-container {
      flex: 0 0 200px;
      height: 200px;
      margin-right: 1.5rem;
    }
    
    .product-list-item .product-info {
      flex: 1;
    }
    
    .product-list-item .product-actions {
      flex: 0 0 200px;
      text-align: right;
      padding-left: 1.5rem;
      border-left: 1px solid #eee;
      margin-left: 1.5rem;
    }
  }

  /* Responsive adjustments for mobile */
  @media (max-width: 991.98px) {
    .product-list-item {
      padding: 1rem;
    }
    
    .product-list-item .product-img-container {
      margin-bottom: 1rem;
    }
    
    .action-buttons {
      justify-content: space-between;
    }
  }

  /* Custom scrollbar for webkit browsers */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }

  /* Print styles */
  @media print {
    .no-print {
      display: none !important;
    }
    
    body {
      background: none;
      padding: 0;
    }
    
    .container {
      max-width: 100%;
      padding: 0;
    }
    
    .card {
      border: 1px solid #dee2e6;
      box-shadow: none;
    }
  }
</style>
