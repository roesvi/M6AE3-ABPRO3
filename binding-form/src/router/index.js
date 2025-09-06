import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import CartView from '../views/CartView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { 
      title: 'Inicio - Tienda de Teléfonos',
      requiresAuth: true 
    }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { 
      title: 'Iniciar Sesión - Tienda de Teléfonos',
      guest: true 
    }
  },
  {
    path: '/carrito',
    name: 'cart',
    component: CartView,
    meta: { 
      title: 'Carrito de Compras - Tienda de Teléfonos',
      requiresAuth: true 
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// Actualizar el título de la página según la ruta actual
router.beforeEach((to, from, next) => {
  document.title = to.meta?.title || 'Tienda de Teléfonos'
  next()
})

export default router
