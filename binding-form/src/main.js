import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { 
  faShoppingCart, 
  faUser, 
  faSignInAlt, 
  faSignOutAlt, 
  faPlus, 
  faMinus, 
  faTrash, 
  faLock, 
  faSearch, 
  faChevronLeft, 
  faChevronRight, 
  faCreditCard, 
  faCartPlus 
} from '@fortawesome/free-solid-svg-icons'
import { createToaster } from '@meforma/vue-toaster'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './assets/main.css'

// Add Font Awesome icons to the library
library.add(
  faShoppingCart, 
  faUser, 
  faSignInAlt, 
  faSignOutAlt, 
  faPlus, 
  faMinus, 
  faTrash, 
  faLock, 
  faSearch,
  faChevronLeft,
  faChevronRight,
  faCreditCard,
  faCartPlus
)

// Create the app instance
const app = createApp(App)

// Use plugins
app.use(store)
app.use(router)

// Add global components
app.component('font-awesome-icon', FontAwesomeIcon)

// Add global properties
app.config.globalProperties.$toast = createToaster({
  position: 'top-right',
  duration: 3000,
  dismissible: true
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const isAuthenticated = store.getters['auth/isLoggedIn']
  
  if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {
    // Redirect to login if route requires auth and user is not authenticated
    next('/login')
  } else if (to.matched.some(record => record.meta.guest) && isAuthenticated) {
    // Redirect to home if user is authenticated and tries to access guest routes
    next('/')
  } else {
    // Continue to the requested route
    next()
  }
})

// Check authentication status when app starts
store.dispatch('auth/checkAuth')

// Mount the app
app.mount('#app')
