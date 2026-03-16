<template>
  <div class="product-list">
    <h1>PRODUCT LISTS</h1>
    <div class="container">
      <div class="gallery">
        <span style="--i:1">
          <img src="../assets/gallery1.png">
        </span>
        <span style="--i:2">
          <img src="../assets/gallery2.png">
        </span>
        <span style="--i:3">
          <img src="../assets/gallery3.png">
        </span>
        <span style="--i:4">
          <img src="../assets/gallery4.png">
        </span>
        <span style="--i:5">
          <img src="../assets/gallery5.png">
        </span>
        <span style="--i:6">
          <img src="../assets/gallery6.png">
        </span>
        <span style="--i:7">
          <img src="../assets/gallery7.png">
        </span>
        <span style="--i:8">
          <img src="../assets/gallery8.png">
        </span>
      </div>
    </div>
    <div class="search-container">
      <input class="form-control" type="text" placeholder="SEARCH PRODUCTS...." v-model="searchQuery"
        @input="filterProducts" />
    </div>
    <div class="buttons-container">
      <router-link v-if="isLogin" to="/add-product">
        <button class="add-product-btn">Add Product <font-awesome-icon :icon="['fas', 'plus']" /></button>
      </router-link>
      <button v-if="isLogin && !isEditing" @click="startEditing" class="edit-product-btn">Edit <font-awesome-icon
          :icon="['fas', 'pen-to-square']" /></button>
      <button v-if="isLogin && isEditing" @click="cancelEditing" class="cancel-edit-btn">Cancel Edit</button>
    </div>
    <div class="products">
      <div v-for="product in filteredProducts " :key="product.id" class="product-item">
        <router-link :to="`/products/${product.id}`">
          <div class="product-card">
            <img :src="product.imageURL" alt="Product Image" class="product-image" />
            <h2 class="product-name">{{ product.name }}</h2>
            <p class="product-description">{{ product.description }}</p>
          </div>
        </router-link>
        <button v-if="isLogin && isEditing" @click="editProduct(product)" class="edit-btn">Edit </button>
        <button v-if="isLogin && isEditing" @click="showDeleteConfirmation(product.id, product.imageName)"
          class="delete-btn">Delete</button>
      </div>
    </div>
    <div v-if="showDeleteConfirmationModal" class="modal-overlay">
      <div class="modal-content">
        <h2>Are you sure you want to delete this product?</h2>
        <button @click="deleteProduct">Yes, Delete</button>
        <button @click="showDeleteConfirmationModal = false" type="button">Cancel</button>
      </div>
    </div>
    <div v-if="editingProduct" class="edit-product-form">
      <h2>Edit Product</h2>
      <form @submit.prevent="updateProduct">
        <label for="name">Name:</label>
        <input v-model="editingProduct.name" id="name" type="text" required />
        <label for="description">Description:</label>
        <textarea v-model="editingProduct.description" id="description" required></textarea>
        <button type="submit">Update Product</button>
        <button @click="cancelEdit" type="button">Cancel</button>
      </form>
    </div>
  </div>
</template>

<script>
import { firestore, storage, collection, getDocs, ref, getDownloadURL, deleteDoc, doc, deleteObject, updateDoc } from '../firebase';
import { mapState } from 'vuex';

export default {
  data() {
    return {
      products: [],
      filteredProducts: [],
      showDeleteConfirmationModal: false,
      productToDelete: null,
      imageNameToDelete: null,
      isEditing: false,
      editingProduct: null,
      searchQuery: '',
    };
  },
  computed: {
    ...mapState(['isLogin'])
  },
  async created() {
    await this.fetchProducts();
  },
  methods: {
    async fetchProducts() {
      try {
        const productsCollection = collection(firestore, 'products');
        const querySnapshot = await getDocs(productsCollection);
        const productsPromises = querySnapshot.docs.map(async (doc) => {
          const product = doc.data();
          let imageURL = '/loading/image.png';
          if (product.imageName) {
            try {
              const imageRef = ref(storage, `images/${product.imageName}`);
              imageURL = await getDownloadURL(imageRef);
            } catch (imageError) {
              console.error(`Error fetching image for ${product.imageName}:`, imageError);
            }
          }
          return { ...product, imageURL, id: doc.id };
        });

        this.products = await Promise.all(productsPromises);
        this.filteredProducts = this.products;
      } catch (error) {
        console.error('Fetch products error:', error);
      }
    },
    filterProducts() {
      const query = this.searchQuery.toLowerCase();
      this.filteredProducts = this.products.filter(product =>
        product.name.toLowerCase().includes(query)
      );
    },
    startEditing() {
      this.isEditing = true;
    },
    cancelEditing() {
      this.isEditing = false;
      this.editingProduct = null;
    },
    showDeleteConfirmation(productId, imageName) {
      this.productToDelete = productId;
      this.imageNameToDelete = imageName;
      this.showDeleteConfirmationModal = true;
    },
    async deleteProduct() {
      try {
        const productDoc = doc(firestore, 'products', this.productToDelete);
        await deleteDoc(productDoc);
        const imageRef = ref(storage, `images/${this.imageNameToDelete}`);
        await deleteObject(imageRef);
        this.showDeleteConfirmationModal = false;
        this.productToDelete = null;
        this.imageNameToDelete = null;
        await this.fetchProducts();
        this.isEditing = false;
      } catch (error) {
        console.error('Delete product error:', error);
      }
    },
    editProduct(product) {
      this.editingProduct = { ...product };
    },
    async updateProduct() {
      try {
        const productDoc = doc(firestore, 'products', this.editingProduct.id);
        await updateDoc(productDoc, {
          name: this.editingProduct.name,
          description: this.editingProduct.description,
        });

        this.editingProduct = null;
        this.isEditing = false;
        await this.fetchProducts();
      } catch (error) {
        console.error('Update product error:', error);
      }
    },
    cancelEdit() {
      this.editingProduct = null;
      this.isEditing = false;
    },
  },
};
</script>

<style scoped>
h1 {
  font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
}

.product-list {
  text-align: center;
  padding: 20px;
}

.buttons-container {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-bottom: 20px;
  padding-right: 20px;
}

.add-product-btn,
.edit-product-btn,
.cancel-edit-btn {
  background-color: grey;
  color: white;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
}

.add-product-btn:hover,
.edit-product-btn:hover,
.cancel-edit-btn:hover {
  background-color: goldenrod;
}

.edit-product-btn {
  display: inline-block;
}

.cancel-edit-btn {
  background-color: #ed5464;
}

.cancel-edit-btn:hover {
  background-color: #c82333;
}

.products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  justify-content: center;
  max-height: 80vh;
  overflow-y: auto;
}

.product-item {
  border: 1px solid #ddd;
  border-radius: 10px;
  margin: 10px;
  padding: 10px;
  width: 100%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  position: relative;
}

.product-card {
  position: relative;
  width: 100%;
  height: 100%;
  border: 2px solid #000000;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;
}

.product-item:hover .product-card {
  transform: scale(1.05);
}

.product-image {
  width: 100%;
  height: auto;
  border-radius: 10px;
}

.product-name {
  font-size: 20px;
  margin: 10px 0;
}

.product-description {
  font-size: 16px;
  color: #555;
}

.delete-btn,
.edit-btn {
  background-color: #ed5464;
  color: white;
  border: none;
  padding: 5px 10px;
  margin-top: 10px;
  cursor: pointer;
  position: absolute;
  bottom: 10px;
  right: 10px;
}

.delete-btn:hover,
.edit-btn:hover {
  background-color: #c82333;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.modal-content:hover {
  background-color: goldenrod;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
  transform: scale(1.0);
}

.modal-content button {
  margin: 10px;
  padding: 10px 20px;
  border: none;
  cursor: pointer;
}

.modal-content button:hover {
  opacity: 0.8;
}

a {
  text-decoration: none;
  color: inherit;
}

/* gallery */
.container {
  display: flex;
  margin-top: 100px;
  margin-bottom: 60px;
}

.gallery {
  position: relative;
  width: 300px;
  height: 168px;
  transform-style: preserve-3d;
  animation: rotate 35s linear infinite;
  margin-left: 26%;

}

@keyframes rotate {
  from {
    transform: perspective(1200px) rotateY(0deg);
  }

  to {
    transform: perspective(1200px) rotateY(360deg);
  }
}

.gallery span {
  position: absolute;
  width: 100%;
  height: 100%;
  transform-origin: center;
  transform-style: preserve-3d;
  transform: rotateY(calc(var(--i) * 45deg)) translateZ(380px);
}

.gallery img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.search-container {
  display: flex;
  justify-content: center;
  /* Căn giữa theo chiều ngang */
  margin: 20px auto;
  margin-top: 150px;
}

.search-container input {
  border: 2px solid #000;
  width: 50%;
  /* Hoặc bất kỳ kích thước nào bạn muốn */
  padding: 10px;
  font-size: 16px;
  text-align: center;
  /* Để nội dung trong ô tìm kiếm căn giữa */
  background-color: #858585;
}
</style>
