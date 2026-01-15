<template>
<div class="container mt-4">
<h2>All Products</h2>

<input v-model="key" class="form-control mb-3" placeholder="Search...">

<div class="row">
 <ProductCard
  v-for="p in filtered"
  :key="p.id"
  :product="p"/>
</div>
<Footer />
</div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useShopStore } from "../store/shop";
import ProductCard from "../components/ProductCard.vue";
import Footer from "../components/Footer.vue";

const key = ref("");
const store = useShopStore();
store.loadProducts();

const filtered = computed(()=>
 store.products.filter(p=>p.name.toLowerCase().includes(key.value.toLowerCase()))
);
</script>
