<template>
  <div class="container mt-5">
    <h2 class="mb-4">Users Management</h2>

    <table class="table table-striped table-hover align-middle">
      <thead class="table-dark">
        <tr>
          
          <th scope="col-4" class="text-center">Name</th>
          <th scope="col-4" class="text-center">Email</th>
          <th scope="col-4" class="text-center">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in users" :key="u.id">
          <td class="text-center">
            <div v-if="!u.editing">{{ u.name }}</div>
            <input v-else v-model="u.name" class="form-control form-control-sm" placeholder="Name">
          </td>
          <td class="text-center">
            <div v-if="!u.editing">{{ u.email }}</div>
            <input v-else v-model="u.email" class="form-control form-control-sm" placeholder="Email">
          </td>
          <td class="text-center">
              <button class="btn btn-danger btn-sm" @click="store.adminDeleteUser(u.id).then(load)">
                Delete
              </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useShopStore } from "../store/shop";

const users = ref([]);
const store = useShopStore();

const load = async () => {
  users.value = await store.adminLoadUsers();
};
onMounted(load);
</script>

<style scoped>
.table th, .table td {
  vertical-align: middle;
}

input.form-control-sm {
  max-width: 200px;
}

button {
  min-width: 70px;
}

h2 {
  font-weight: 600;
}
</style>
