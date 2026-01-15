<template>
  <nav class="navbar navbar-dark bg-dark navbar-expand-lg px-3">
    <router-link class="navbar-brand fw-bold" to="/">
          <h4 class="fw-bold d-flex align-items-center">
            <span class="footer-logo me-2">L</span>
            TechPremium
          </h4>
    </router-link>

    <!-- Mobile Toggle -->
    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarMenu"
    >
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarMenu">
      <!-- Left Menu -->
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <router-link class="nav-link" to="/">Home</router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to="/about">About Us</router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to="/contact">Contact</router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to="/products">Products</router-link>
        </li>

        <li class="nav-item">
          <router-link class="nav-link position-relative" to="/cart">
            Cart
            <span class="badge bg-success ms-1">
              {{ store.cart.length }}
            </span>
          </router-link>
        </li>

        <li v-if="store.user && store.user.isAdmin" class="nav-item">
          <router-link class="nav-link text-warning fw-bold" to="/admin">
            Admin Panel
          </router-link>
        </li>
      </ul>

      <!-- Right Menu -->
      <div class="d-flex">
        <template v-if="!store.user">
          <router-link class="btn btn-success me-2" to="/login">Login</router-link>
          <router-link class="btn btn-outline-success" to="/register">Register</router-link>
        </template>

        <template v-else>
          <span class="text-light me-3">
            Welcome, {{ store.user.name }}
          </span>

          <button class="btn btn-danger" @click="store.logout()">
            Logout
          </button>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useShopStore } from "../store/shop";
const store = useShopStore();
</script>

<style scoped>
.footer-logo {
  background: #2463ff;
  padding: 6px 10px;
  border-radius: 10px;
  font-weight: 800;
}
.nav-link {
  font-size: 16px;
}
.nav-link:hover {
  color: #0d6efd !important;
}
</style>
