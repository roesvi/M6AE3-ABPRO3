const state = {
  user: null,
  isAuthenticated: false
}

const mutations = {
  SET_USER(state, user) {
    state.user = user
    state.isAuthenticated = !!user
  },
  LOGOUT(state) {
    state.user = null
    state.isAuthenticated = false
  }
}

const actions = {
  login({ commit }, credentials) {
    // Simulación de autenticación
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.username === 'admin' && credentials.password === 'admin') {
          const user = { id: 1, username: credentials.username }
          localStorage.setItem('user', JSON.stringify(user))
          commit('SET_USER', user)
          resolve(user)
        } else {
          reject(new Error('Credenciales inválidas'))
        }
      }, 500)
    })
  },
  logout({ commit }) {
    localStorage.removeItem('user')
    commit('LOGOUT')
  },
  checkAuth({ commit }) {
    const user = localStorage.getItem('user')
    if (user) {
      commit('SET_USER', JSON.parse(user))
    }
  }
}

const getters = {
  isLoggedIn: state => state.isAuthenticated,
  currentUser: state => state.user
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
