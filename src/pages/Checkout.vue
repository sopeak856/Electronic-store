<template>
<div class="container mt-4">
<h2>Checkout</h2>

<input v-model="name" class="form-control mb-2" placeholder="Name">
<input v-model="address" class="form-control mb-2" placeholder="Address">

<select v-model="payment" class="form-control mb-2">
 <option>Cash on Delivery</option>
 <option>Bank Transfer</option>
 <option>ABA Pay</option>
</select>

<button class="btn btn-success" @click="place">Confirm Order</button>
</div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useShopStore } from "../store/shop";

const store = useShopStore();
const name = ref("");
const address = ref("");
const payment = ref("Cash on Delivery");

const total = computed(()=> 
 store.cart.reduce((s,i)=>s + i.price*i.qty,0)
);

const place = async ()=>{
 await store.placeOrder({
  user_id: store.user?.id || null,
  name: name.value,
  address: address.value,
  payment: payment.value,
  total: total.value,
  items: store.cart
 });

 alert("Order Placed Successfully");
};
</script>
