<template>
  <div class="product-detail">
    <h1>{{ product.name }}</h1>
    <div class="product-info">
      <div class="product-image">
        <img :src="product.imageURL" alt="Product Image" />
      </div>
      <div class="product-description">
        <p>{{ product.description }}</p>
        <p class="product-price">Price: {{ product.price }}$</p>
        <div class="product-likes" v-if="isLogin">
          <button @click="toggleLike">
            <font-awesome-icon :icon="[liked ? 'fas' : 'far', 'heart']" :class="liked ? 'liked-heart' : 'unliked-heart'" />
          </button>
          <span>{{ product.likes }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { firestore, storage } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { ref, getDownloadURL } from 'firebase/storage';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faHeart as fasHeart } from '@fortawesome/free-solid-svg-icons';
import { faHeart as farHeart } from '@fortawesome/free-regular-svg-icons';
import { mapState } from 'vuex';

library.add(fasHeart, farHeart);

export default {
  components: {
    FontAwesomeIcon,
  },
  data() {
    return {
      product: {},
      liked: false,
    };
  },
  computed: {
    ...mapState(['isLogin']),
  },
  async created() {
    await this.fetchProduct();
  },
  methods: {
    async fetchProduct() {
      try {
        const productId = this.$route.params.id;
        const productDoc = doc(firestore, 'products', productId);
        const docSnapshot = await getDoc(productDoc);
        if (docSnapshot.exists()) {
          const product = docSnapshot.data();
          const imageRef = ref(storage, `images/${product.imageName}`);
          const imageURL = await getDownloadURL(imageRef);
          this.product = { ...product, imageURL };
          this.liked = localStorage.getItem(`liked-${productId}`) === 'true';
        } else {
          console.error('No such document!');
        }
      } catch (error) {
        console.error('Fetch product error:', error);
      }
    },
    async toggleLike() {
      try {
        const productId = this.$route.params.id;
        const productDoc = doc(firestore, 'products', productId);
        if (this.liked) {
          await updateDoc(productDoc, {
            likes: this.product.likes - 1,
          });
          this.product.likes--;
          localStorage.setItem(`liked-${productId}`, 'false');
        } else {
          await updateDoc(productDoc, {
            likes: this.product.likes + 1,
          });
          this.product.likes++;
          localStorage.setItem(`liked-${productId}`, 'true');
        }
        this.liked = !this.liked;
      } catch (error) {
        console.error('Toggle like error:', error);
      }
    },
  },
};
</script>

<style scoped>
.product-detail {
  text-align: center;
  padding: 20px;
}

.product-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.product-image {
  width: 100%;
  max-width: 600px;
  height: auto;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
}

.product-image img {
  width: 100%;
  height: auto;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-image img:hover {
  transform: scale(1.1);
}

.product-description {
  width: 100%;
  max-width: 800px;
  margin-top: 20px;
  text-align: left;
}

h1 {
  font-size: 36px;
  margin-bottom: 10px;
  color: #333;
}

p {
  font-size: 18px;
  line-height: 1.6;
  color: #666;
}

.product-price {
  font-size: 24px;
  font-weight: bold;
  color: #ed5464;
  margin-top: 10px;
}

.product-likes {
  display: flex;
  align-items: center;
  margin-top: 20px;
}

.product-likes button {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 24px;
}

.product-likes span {
  margin-left: 10px;
  font-size: 18px;
  color: #333;
}

.liked-heart {
  color: red;
}

.unliked-heart {
  color: grey;
}

@media screen and (min-width: 768px) {
  .product-info {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }

  .product-description {
    margin-top: 0;
    margin-left: 40px;
    text-align: justify;
  }

  .product-detail {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}

@media screen and (max-width: 1024px) {
  .product-detail {
    margin-top: 4%;
    margin-bottom: 4%;
  }

  .product-info {
    flex-direction: column;
  }

  .product-description {
    margin-left: 0;
    text-align: center;
  }
}
</style>
