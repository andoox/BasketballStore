import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomeView.vue'
import ProductsPage from '../views/ProductsView.vue'
import SignUpPage from '../views/SignUpView.vue'
import LoginPage from '../views/LoginView.vue'
import ProductDetail from '@/components/ProductDetail.vue'
import AddProduct from '../views/AddProduct.vue'
import ProfilePage from '../views/ProfileView.vue'
import FeedbackPage from '../views/FeedbackView.vue'

const routes = [
  {
    path: '/',
    name: 'HomPage',
    component: HomePage
  },
  {
    path: '/about',
    name: 'AboutPage',
    component: () =>
      import("../views/AboutView.vue"),
  },
  {
    path: '/products',
    name: 'ProductsPage',
    component: ProductsPage
  },
  {
    path: '/products/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    props: true,
  },
  {
    path: '/add-product',
    name: 'AddProduct',
    component: AddProduct,
  },
  {
    path: '/signup',
    name: 'SignUpPage',
    component: SignUpPage
  },
  {
    path: '/login',
    name: 'LoginPage',
    component: LoginPage
  },
  {
    path: '/profile',
    name: 'ProfilePage',
    component: ProfilePage,
  },
  {
    path: '/feedback',
    name: 'FeedbackPage',
    component: FeedbackPage,
  },
  
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
