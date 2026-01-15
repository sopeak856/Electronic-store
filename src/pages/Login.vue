<template>
  <div class="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">
    
    <div class="row shadow-lg rounded overflow-hidden w-75">

      <!-- LEFT SIDE IMAGE -->
      <div class="col-md-6 p-0 d-none d-md-block">
        <img 
          src="https://images.unsplash.com/photo-1518770660439-4636190af475"
          class="img-fluid h-100 w-100 object-fit-cover"
        />
        <div class="text-white position-absolute p-4" style="bottom:20px;">
          <h3 class="fw-bold">Experience the Future of Tech.</h3>
          <p class="mb-0">Join thousands discovering the latest gadgets every day.</p>
        </div>
      </div>

      <!-- RIGHT SIDE LOGIN -->
      <div class="col-md-6 bg-white p-5">
        <h3 class="fw-bold mb-2">Welcome back</h3>
        <p class="text-muted mb-4">Enter your details to continue.</p>

        <label class="fw-semibold">Email Address</label>
        <input v-model="email" type="email" class="form-control mb-3" placeholder="name@example.com">

        <label class="fw-semibold d-flex justify-content-between">
          Password
          <a href="#" class="text-decoration-none small">Forgot Password?</a>
        </label>
        <input v-model="password" type="password" class="form-control mb-3" placeholder="Enter your password">

        <div v-if="error" class="alert alert-danger py-2">{{ error }}</div>

        <button class="btn btn-primary w-100 py-2 mb-3" @click="login" :disabled="loading">
          <span v-if="loading">Signing in...</span>
          <span v-else>Secure Login</span>
        </button>

        <div class="text-center text-muted">Or continue with</div>

        <div class="d-flex gap-2 mt-3">
          <button class="btn btn-outline-secondary w-50">
            <img src="https://img.icons8.com/color/20/google-logo.png"/> Google
          </button>
          <button class="btn btn-outline-dark w-50">
            <i class="bi bi-apple"></i> Apple
          </button>
        </div>

        <p class="text-muted small mt-4">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>

    </div>
  </div>
</template>
<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useShopStore } from "../store/shop";

const email = ref("");
const password = ref("");
const error = ref(null);
const loading = ref(false);

const router = useRouter();
const store = useShopStore();

const login = async () => {
  error.value = null;

  // Simple validation
  if (!email.value || !password.value) {
    error.value = "Please enter email and password.";
    return;
  }

  loading.value = true;

  try {
    const res = await store.login(email.value, password.value);
    loading.value = false;

    if (res && res.id) {
      if (res.isAdmin) router.push("/admin");
      else router.push("/");
    } else {
      error.value = res?.error || res?.message || "Login failed";
    }

  } catch (e) {
    loading.value = false;
    error.value = "Something went wrong. Please try again.";
  }
};
</script>
