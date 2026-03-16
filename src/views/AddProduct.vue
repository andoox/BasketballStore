<template>
  <div class="add-product">
    <h1>ADD PRODUCT</h1>
    <div class="form-container">
      <form @submit.prevent="addProduct">
        <label for="name">Name:</label>
        <input v-model="newProduct.name" id="name" type="text" required />

        <label for="description">Description:</label>
        <textarea v-model="newProduct.description" id="description" required></textarea>

        <label for="price">Price:</label>
        <input v-model="newProduct.price" id="price" type="number" step="0.01" min="0" required />

        <label for="image">Image:</label>
        <input type="file" @change="handleImageUpload" id="image" accept="image/*" />

        <button type="submit" :disabled="!imageUploadInProgress && !image">Add Product</button>
      </form>
    </div>
  </div>
</template>

<script>
import { firestore, storage } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default {
  data() {
    return {
      newProduct: {
        name: '',
        description: '',
        price: 0,
        imageName: '',
      },
      image: null,
      imageUploadInProgress: false,
    };
  },
  methods: {
    handleImageUpload(event) {
      this.image = event.target.files[0];
    },
    capitalizeFirstLetter(str) {
      return str.charAt(0).toUpperCase() + str.slice(1);
    },
    async addProduct() {
      const nameFirstLetter = this.newProduct.name.charAt(0);
      const descriptionFirstLetter = this.newProduct.description.charAt(0);

      if (nameFirstLetter !== nameFirstLetter.toUpperCase() || descriptionFirstLetter !== descriptionFirstLetter.toUpperCase()) {
        alert('The first letter of Name and Description must be uppercase.');
        return;
      }

      if (!this.image) {
        alert('Please select an image.');
        return;
      }

      this.imageUploadInProgress = true;

      try {
        const imageRef = ref(storage, `images/${this.image.name}`);
        await uploadBytes(imageRef, this.image);
        const imageURL = await getDownloadURL(imageRef);
        this.newProduct.imageName = this.image.name;
        await addDoc(collection(firestore, 'products'), {
          ...this.newProduct,
          imageURL,
        });

        this.$router.push('/products');
        alert("Add product success!!")
      } catch (error) {
        console.error('Add product error:', error);
      } finally {
        this.imageUploadInProgress = false;
      }
    },
  },
};
</script>

<style scoped>
h1 {
  font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
  margin-bottom: 20px;
}

.add-product {
  text-align: center;
}

.form-container {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 10px;
}

form {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

label {
  margin-top: 10px;
  font-weight: bold;
  align-self: flex-start;
}

input,
textarea {
  width: 100%;
  margin-top: 5px;
  padding: 10px;
  border-radius: 5px;
  border: 1px solid #ddd;
}

button {
  margin-top: 15px;
  background-color: goldenrod;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}

button:disabled {
  background-color: #aaa;
  cursor: not-allowed;
}

button:hover:not(:disabled) {
  background-color: goldenrod;
}
</style>
