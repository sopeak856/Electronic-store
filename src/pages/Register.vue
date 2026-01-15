<template>
  <div class="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">

    <div class="row shadow-lg rounded overflow-hidden w-75">

      <!-- LEFT SIDE IMAGE -->
      <div class="col-md-6 p-0 d-none d-md-block position-relative">
        <img 
          src="https://images.unsplash.com/photo-1518770660439-4636190af475"
          class="img-fluid h-100 w-100 object-fit-cover"
        />

        <div class="text-white position-absolute p-4" style="bottom:20px;">
          <h3 class="fw-bold">Welcome to TechStore</h3>
          <p class="mb-0">
            Join thousands of tech lovers exploring the latest gadgets.
          </p>
        </div>
      </div>

      <!-- RIGHT REGISTER FORM -->
      <div class="col-md-6 bg-white p-5">
        
        <h3 class="fw-bold mb-2">Create Account</h3>
        <p class="text-muted mb-4">Register to start shopping.</p>

        <label class="fw-semibold">Full Name</label>
        <input v-model="name" class="form-control mb-3" placeholder="Your name">

        <label class="fw-semibold">Email Address</label>
        <input v-model="email" type="email" class="form-control mb-3" placeholder="name@example.com">

        <label class="fw-semibold">Password</label>
        <input v-model="password" type="password" class="form-control mb-3" placeholder="Create a password">

        <div v-if="error" class="alert alert-danger py-2">{{ error }}</div>

        <button class="btn btn-success w-100 py-2 mb-3" @click="register" :disabled="loading">
          <span v-if="loading">Registering...</span>
          <span v-else>Create Account</span>
        </button>

        <div class="text-center text-muted">
          Already have an account?
          <router-link to="/login">Login</router-link>
        </div>

        <p class="text-muted small mt-4">
          By registering, you agree to our Terms of Service and Privacy Policy.
        </p>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useShopStore } from "../store/shop";

const name = ref("");
const email = ref("");
const password = ref("");
const error = ref(null);
const loading = ref(false);

const router = useRouter();
const store = useShopStore();

// Email validation helper
const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

const register = async () => {
  error.value = null;

  // Validation
  if (!name.value || !email.value || !password.value) {
    error.value = "Please fill in all fields.";
    return;
  }

  if (!isValidEmail(email.value)) {
    error.value = "Please enter a valid email.";
    return;
  }

  if (password.value.length < 6) {
    error.value = "Password must be at least 6 characters.";
    return;
  }

  loading.value = true;

  try {
    const res = await store.register({
      name: name.value,
      email: email.value,
      password: password.value
    });

    loading.value = false;

    if (res && res.id) {
      // Auto login after register
      const loginRes = await store.login(email.value, password.value);

      if (loginRes && loginRes.id) {
        loginRes.isAdmin ? router.push("/admin") : router.push("/");
      } else {
        router.push("/login");
      }

    } else {
      error.value = res?.error || res?.message || "Registration failed";
    }

  } catch (e) {
    loading.value = false;
    error.value = "Something went wrong. Please try again.";
  }
};
</script>
