<template>
<div class="container mt-4">
<h2>Your Cart</h2>

<div class="table-responsive">
  <table class="table table-striped table-hover align-middle text-center">
    <thead class="table-dark">
      <tr>
        <th>Image</th>
        <th>Product</th>
        <th>Quantity</th>
        <th>Price</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="c in store.cart" :key="c.id">
        <!-- Product Image -->
        <td>
          <img :src="c.image" alt="Product Image" class="img-thumbnail" style="width: 60px; height: 60px; object-fit: cover;">
        </td>

        <!-- Product Name -->
        <td>{{ c.name }}</td>

        <!-- Quantity with + / − buttons -->
        <td>
          <div class="d-flex justify-content-center align-items-center">
            <button class="btn btn-sm btn-outline-secondary me-2" @click="store.decreaseQty(c.id)">−</button>
            <span>{{ c.qty }}</span>
            <button class="btn btn-sm btn-outline-secondary ms-2" @click="store.increaseQty(c.id)">+</button>
          </div>
        </td>

        <!-- Price -->
        <td>$ {{ (c.price * c.qty).toFixed(2) }}</td>

        <!-- Action -->
        <td>
          <button class="btn btn-danger btn-sm" @click="store.removeItem(c.id)">
            <i class="bi bi-trash"></i> Remove
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</div>



<h3>Total: $ {{ total }}</h3>

<router-link class="btn btn-dark" to="/checkout">Checkout</router-link>
</div>
</template>

<script setup>
import { useShopStore } from "../store/shop";
import { computed } from "vue";

const store = useShopStore();

const total = computed(()=> 
 store.cart.reduce((s,i)=>s + i.price*i.qty,0)
);
</script>
