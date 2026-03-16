<template>
  <div class="dropdown">
    <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown"
      aria-expanded="false">
      <font-awesome-icon :icon="['fas', 'user']" /> ACCOUNT
    </a>
    <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
      <li v-if="isLogin">
        <router-link class="dropdown-item" to="/profile">
          <font-awesome-icon :icon="['fas', 'user']" /> Profile
        </router-link>
      </li>
      <li v-if="isLogin">
        <button @click="handleLogout" class="dropdown-item">
          <font-awesome-icon :icon="['fas', 'sign-out-alt']" /> Logout
        </button>
      </li>
      <li v-if="!isLogin">
        <router-link class="dropdown-item" to="/signup">
          Sign Up
        </router-link>
      </li>
      <li v-if="!isLogin">
        <router-link class="dropdown-item" to="/login">
          Login
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';

export default {
  name: 'DropDownMenu',
  computed: {
    ...mapState(['isLogin']),
    username() {
      return this.user ? this.user.displayName || this.user.email : '';
    }
  },
  methods: {
    ...mapActions(['logout']),
    async handleLogout() {
      try {
        await this.logout();
        this.$router.push('/');
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
  },
};
</script>

<style scoped>
.dropdown {
  display: inline-block;
}

.nav-link {
  display: flex;
  align-items: center;
}

.dropdown-menu {
  background-color: rgb(255, 255, 255) !important;
}

.dropdown-item {
  color: #000000 !important;
  font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif !important;
}

.dropdown-item:hover {
  background-color: goldenrod !important;
}
</style>
