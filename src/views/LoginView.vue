<template>
  <div class="login-page-container">
    <h2>Login</h2>
    <p>Please enter your email.</p>
    <div class="form-group">
      <input type="email" v-model="email" class="form-control" placeholder="Email" />
    </div>
    <p>Please enter your Password.</p>
    <div class="form-group">
      <input type="password" v-model="password" class="form-control" placeholder="Password" />
    </div>
    <button class="btn btn-block btn-success button" @click="submit">
      Login
    </button>
    <p v-if="loginError" class="error-message">{{ loginError }}</p>
  </div>
</template>

<script>
import { mapActions } from 'vuex';

export default {
  data() {
    return {
      email: '',
      password: '',
      loginError: ''
    }
  },
  methods: {
    ...mapActions(['login']),
    async submit() {
      try {
        await this.login({ email: this.email, password: this.password });
        this.loginError = '';
        this.$router.push('/');
      } catch (error) {
        if (error.code === 'auth/user-not-found') {
          this.loginError = 'Email does not exist';
        } else if (error.code === 'auth/wrong-password') {
          this.loginError = 'Incorrect password';
        } else {
          this.loginError = 'No found user: ' + error.message;
        }
        console.error('Error logging in', error);
      }
    }
  }
}
</script>

<style scoped>
.login-page-container {
  background-color: white;
  max-width: 500px;
  margin: 0 auto;
  border: 3px solid #000;
  margin-top: 94px;
  margin-bottom: 90px;
}

h2 {
  font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif
}

p {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.form-group {
  padding: 10px;
}

.button {
  margin-bottom: 20px;
}

.error-message {
  color: red;
}
</style>