const TAX_RATE = 0.15 // 15% de impuestos

const state = {
  items: JSON.parse(localStorage.getItem('cart')) || []
}

const mutations = {
  ADD_TO_CART(state, product) {
    const existingItem = state.items.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += product.quantity
    } else {
      state.items.push({ ...product })
    }
    
    localStorage.setItem('cart', JSON.stringify(state.items))
  },
  UPDATE_QUANTITY(state, { index, quantity }) {
    if (quantity >= 1) {
      state.items[index].quantity = quantity
      localStorage.setItem('cart', JSON.stringify(state.items))
    }
  },
  REMOVE_FROM_CART(state, index) {
    state.items.splice(index, 1)
    localStorage.setItem('cart', JSON.stringify(state.items))
  },
  CLEAR_CART(state) {
    state.items = []
    localStorage.removeItem('cart')
  }
}

const getters = {
  cartItems: state => state.items,
  cartItemCount: state => state.items.reduce((total, item) => total + item.quantity, 0),
  cartSubtotal: state => state.items.reduce((total, item) => total + (item.price * item.quantity), 0),
  taxAmount: (state, getters) => getters.cartSubtotal * TAX_RATE,
  cartTotal: (state, getters) => getters.cartSubtotal + getters.taxAmount
}

const actions = {
  addToCart({ commit }, product) {
    commit('ADD_TO_CART', product)
  },
  updateQuantity({ commit }, payload) {
    commit('UPDATE_QUANTITY', payload)
  },
  removeFromCart({ commit }, index) {
    commit('REMOVE_FROM_CART', index)
  },
  clearCart({ commit }) {
    commit('CLEAR_CART')
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
