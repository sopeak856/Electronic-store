<template>
  <div class="container mt-5">
    <h2 class="mb-4">Admins Management</h2>

    <table class="table table-striped table-hover align-middle">
      <thead class="table-dark">
        <tr>
          <th scope="col">ID</th>
          <th scope="col">Name</th>
          <th scope="col">Email</th>
          <th scope="col" class="text-center">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="a in admins" :key="a.id">
          <td>{{ a.id }}</td>
          <td>
            <div v-if="!a.editing">{{ a.name }}</div>
            <input v-else v-model="a.name" class="form-control form-control-sm" placeholder="Name">
          </td>
          <td>
            <div v-if="!a.editing">{{ a.email }}</div>
            <input v-else v-model="a.email" class="form-control form-control-sm" placeholder="Email">
          </td>
          <td class="text-center">
            <div v-if="!a.editing">
              <button class="btn btn-primary btn-sm me-2" @click="a.editing = true">
                Edit
              </button>
              <button class="btn btn-danger btn-sm" @click="store.adminDeleteAdmin(a.id).then(load)">
                Delete
              </button>
            </div>
            <div v-else class="d-flex justify-content-center gap-2">
              <button class="btn btn-success btn-sm"
                      @click="store.adminUpdateAdmin(a).then(()=> a.editing = false)">
                Save
              </button>
              <button class="btn btn-secondary btn-sm" @click="a.editing = false">
                Cancel
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useShopStore } from "../store/shop";

const admins = ref([]);
const store = useShopStore();
const newAdmin = ref({ name: '', email: '', password: '' });

const load = async () => {
  admins.value = await store.adminLoadAdmins();
};

const addAdmin = async () => {
  await store.adminAddAdmin(newAdmin.value);
  newAdmin.value = { name: '', email: '', password: '' };
  load();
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
