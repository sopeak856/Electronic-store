<template>
<div class="container mt-4">
<h2>Manage Orders</h2>

<table class="table">
    <thead>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Total</th>
            <th>Status</th>
        </tr>
    </thead>
    <tbody>
        <tr v-for="o in orders" :key="o.id">
            <td>{{ o.id }}</td>
            <td>{{ o.name }}</td>
            <td>${{ o.total }}</td>
            <td>
                <select v-model="o.status" @change="update(o)">
                    <option>Pending</option>
                    <option>Shipped</option>
                    <option>Completed</option>
                </select>
            </td>
        </tr>
    </tbody>
</table>
</div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useShopStore } from "../store/shop";

const orders = ref([]);
const store = useShopStore();

const load = async ()=> orders.value = await store.adminLoadOrders();
onMounted(load);

const update = async (o)=>{
 await store.adminUpdateOrder(o.id, o.status);
};
</script>
