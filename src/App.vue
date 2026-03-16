<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg body-tertiary">
      <div class="container-fluid">
        <div class="navbar-brand">
          <router-link to="/">
            <img style="height: 60px" src="@/assets/logo.png" />
            <span class="logo"> PROHOOPS</span>
          </router-link>
        </div>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <router-link class="nav-link" to="/products">
                <font-awesome-icon :icon="['fas', 'box-archive']" /> PRODUCTS
              </router-link>
            </li>
            <li class="nav-item" v-if="isLogin">
              <router-link class="nav-link" to="/feedback">
                <font-awesome-icon :icon="['fas', 'comments']" /> FEEDBACK
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/about">
                <font-awesome-icon :icon="['fas', 'circle-info']" /> ABOUT
              </router-link>
            </li>
            <li class="nav-item">
              <DropDownMenu />
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <router-view />
    <footer class="footer">
      <div class="container-fluid">
        <div class="row">
          <div class="col-md-6 mb-4 mb-md-0">
            <h3>Contact Us</h3>
            <ul class="list-unstyled">
              <li>
                <a href="https://www.facebook.com/profile.php?id=100032695005498" class="footer-link">
                  <font-awesome-icon icon="fa-brands fa-facebook-square" />
                  FACEBOOK
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/_.dthanhan/" class="footer-link">
                  <font-awesome-icon icon="fa-brands fa-instagram" />
                  INSTAGRAM
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@_.dthanhann?_t=8o0P217TOLo&_r=1" class="footer-link">
                  <font-awesome-icon icon="fa-brands fa-tiktok" />
                  TIKTOK
                </a>
              </li>
              <li>
                <a href="mailto:dothanhan204@gmail.com" class="footer-link">
                  <font-awesome-icon icon="fa-solid fa-envelope" />
                  EMAIL: dothanhan204@gmail.com
                </a>
              </li>
              <li>
                <p class="footer-link">
                  <font-awesome-icon icon="fa-solid fa-phone" />
                  Phone: 0859550246
                </p>
              </li>
            </ul>
          </div>
          <div class="col-md-6">
            <h3>Google Map</h3>
            <a href="https://shorturl.at/pxTVc" target="_blank" class="footer-link">
              <font-awesome-icon icon="fa-solid fa-map-marker-alt" />
              ADDRESS: So 9 Ha Hoi, Tran Hung Dao, Hoan Kiem, Ha Noi
            </a>
            <img src="@/assets/map.png" alt="map" class="footer-map" />
          </div>
        </div>
        <div class="footer-bottom text-center mt-4">
          <p>Copyright © 2024 Service</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import DropDownMenu from './components/DropDownMenu.vue';
import { auth } from './firebase';
import store from './store';
import { onAuthStateChanged } from "firebase/auth";
import { mapState } from 'vuex';

export default {
  components: {
    DropDownMenu,
  },
  computed: {
    ...mapState(['isLogin']),
  },
  created() {
    onAuthStateChanged(auth, user => {
      store.dispatch('setUser', user);
    });
  },
};
</script>

<style>
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #000000;
}

nav {
  padding: 30px;
  background-color: rgb(0, 0, 0);
}

.nav-link {
  color: #ffffff !important;
}

nav a {
  font-weight: bold;
  color: white;
  text-decoration: none;
  font-size: 25px;
}

input {
  border-radius: 5px;
}

.search-btn {
  border-radius: 5px;
  background-color: goldenrod;
  color: white;
  font-weight: bold;
  text-decoration: none;
}

.try-out-btn {
  border-style: outset;
  width: 100px;
  margin-bottom: 8px;
}

.logo {
  color: white;
  font-size: 19.2px;
}


.footer {
  background-color: rgb(0, 0, 0);
  padding: 20px;
}

.footer h3 {
  color: #fff;
  font-size: 25px;
}

.footer-link {
  color: #ffffff;
  text-decoration: none;
  font-size: 18px;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  margin-top: 10px;
}

.footer-link:hover {
  color: #b88975;
}

.footer-map {
  width: 50%;
  height: auto;
  position: static;
}

.footer-bottom p {
  color: #ffffff;
  font-size: 20px;
}
</style>