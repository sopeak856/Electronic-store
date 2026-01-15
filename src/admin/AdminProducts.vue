<template>
<div class="container mt-4">
<h2>Manage Products</h2>


<table class="table table-bordered">
  <thead class="table-light">
    <tr>
      <th>Name</th>
      <th>Price</th>
      <th>Brand</th>
      <th>Category</th>
      <th>RAM</th>
      <th>Storage</th>
      <th>CPU</th>
      <th>Description</th>
      <th>Image</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><input v-model="newProduct.name" class="form-control" placeholder="Name"></td>
      <td><input v-model="newProduct.price" type="number" class="form-control" placeholder="Price"></td>
      <td><input v-model="newProduct.brand" class="form-control" placeholder="Brand"></td>
      <td><input v-model="newProduct.category" class="form-control" placeholder="Category"></td>
      <td><input v-model="newProduct.ram" class="form-control" placeholder="RAM"></td>
      <td><input v-model="newProduct.storage" class="form-control" placeholder="Storage"></td>
      <td><input v-model="newProduct.cpu" class="form-control" placeholder="CPU"></td>
      <td><textarea v-model="newProduct.description" class="form-control" placeholder="Description" rows="2"></textarea></td>
      <td>
        <input v-model="newProduct.image" class="form-control" placeholder="Image URL">
        <div v-if="newProduct.image" class="mt-2">
          <img :src="newProduct.image" :alt="newProduct.name" style="width: 50px; height: 50px; object-fit: cover;">
        </div>
      </td>
      <td><button class="btn btn-success" @click="add">Add Product</button></td>
    </tr>
  </tbody>
</table>

<table class="table table-striped">
    <thead>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Brand</th>
            <th>Category</th>
            <th>RAM</th>
            <th>Storage</th>
            <th>CPU</th>
            <th>Description</th>
            <th>Image</th>
            <th>Action</th>
        </tr>
    </thead>
    <tbody>
        <tr v-for="p in products" :key="p.id">
            <td>{{ p.id }}</td>
            <td>{{ p.name }}</td>
            <td>${{ p.price }}</td>
            <td>{{ p.brand }}</td>
            <td>{{ p.category }}</td>
            <td>{{ p.ram }}</td>
            <td>{{ p.storage }}</td>
            <td>{{ p.cpu }}</td>
            <td>{{ p.description }}</td>
            <td><img v-if="p.image" :src="p.image" :alt="p.name" style="width: 50px; height: 50px; object-fit: cover;"></td>
            <td>
                <button class="btn btn-danger btn-sm" @click="remove(p.id)">Delete</button>
            </td>
        </tr>
    </tbody>
</table>
</div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useShopStore } from "../store/shop";

const products = ref([]);

const newProduct = ref({
  name: "",
  price: "",
  brand: "",
  category: "",
  ram: "",
  storage: "",
  cpu: "",
  description: "",
  image: ""
});

const store = useShopStore();

const load = async ()=>{
    products.value = await store.adminLoadProducts();
};

onMounted(load);

const add = async ()=>{
 await store.adminAddProduct({
  name: newProduct.value.name,
  price: newProduct.value.price,
  brand: newProduct.value.brand,
  category: newProduct.value.category,
  ram: newProduct.value.ram,
  storage: newProduct.value.storage,
  cpu: newProduct.value.cpu,
  description: newProduct.value.description,
  image: newProduct.value.image
 });
 newProduct.value = {
  name: "",
  price: "",
  brand: "",
  category: "",
  ram: "",
  storage: "",
  cpu: "",
  description: "",
  image: ""
 };
 await load();
};

const remove = async (id)=>{
 await store.adminDeleteProduct(id);
 await load();
};
</script>
