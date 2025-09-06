<template>
  <div class="login-container">
    <div class="card">
      <div class="card-body">
        <h2 class="text-center mb-4">Iniciar Sesión</h2>
        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label for="username">Usuario</label>
            <input 
              type="text" 
              class="form-control" 
              id="username" 
              v-model="username"
              required
            >
          </div>
          <div class="form-group">
            <label for="password">Contraseña</label>
            <input 
              type="password" 
              class="form-control" 
              id="password" 
              v-model="password"
              required
            >
          </div>
          <div v-if="error" class="alert alert-danger">
            {{ error }}
          </div>
          <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            {{ loading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginView',
  data() {
    return {
      username: 'admin',
      password: 'admin',
      loading: false,
      error: ''
    }
  },
  methods: {
    async handleSubmit() {
      this.loading = true
      this.error = ''
      
      try {
        await this.$store.dispatch('auth/login', {
          username: this.username,
          password: this.password
        })
        this.$router.push('/')
      } catch (error) {
        this.error = 'Usuario o contraseña incorrectos'
      } finally {
        this.loading = false
      }
    }
  },
  created() {
    if (this.$store.getters['auth/isLoggedIn']) {
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 0 15px;
}

.card {
  border: none;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

.card-body {
  padding: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.btn-primary {
  padding: 0.5rem 1.5rem;
  width: 100%;
}

.alert {
  margin-top: 1rem;
  margin-bottom: 1.5rem;
}
</style>
