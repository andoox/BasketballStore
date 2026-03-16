<template>
  <div class="product-view">
    <ProductList />
  </div>
</template>

<script>
import ProductList from '../components/ProductList.vue';

export default {
  components: {
    ProductList,
  },
};
</script>

<style>
.product-view {
  padding: 20px;
}
</style>