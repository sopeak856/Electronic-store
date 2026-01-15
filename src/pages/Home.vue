<template>
  <div class="home-page">

    <!-- HERO SECTION -->
    <section class="hero container py-5">
      <div class="row align-items-center">
        <div class="col-lg-7">
          <span class="badge bg-primary mb-3 px-3 py-2">NEW ARRIVAL 2026</span>

          <h1 class="hero-title">
            The Future of Performance:
            <span class="text-primary">ZenBook Pro</span>
          </h1>

          <p class="hero-text">
            Experience unmatched power, ultra-thin design, and a stunning 4K OLED display. Elevate your creative workflow.
          </p>

          <div class="mt-4">
            <router-link to="/products" class="btn btn-primary btn-lg me-2">
              Shop Now
            </router-link>

            <button class="btn btn-outline-light btn-lg">
              Learn More
            </button>
          </div>
        </div>

        <div class="col-lg-5 text-center mt-4 mt-lg-0">
          <img src="https://img.freepik.com/free-vector/screens-isometric-electronic-devices_23-2147647441.jpg?semt=ais_hybrid&w=740&q=80"
               class="img-fluid rounded shadow-lg hero-img" />
        </div>
      </div>
    </section>


    <!-- CATEGORIES -->
    <section class="container mt-5">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4 class="text-light">Browse Categories</h4>
        <router-link to="/products" class="text-primary">
          View All Categories
        </router-link>
      </div>

      <div class="row text-center">
        <div v-for="c in categories" :key="c.label" class="col-6 col-md-3 mb-3">
          <div class="category-box p-4 rounded">
            <i :class="c.icon"></i>
            <h6 class="mt-2">{{ c.label }}</h6>
          </div>
        </div>
      </div>
    </section>


    <!-- FEATURED PRODUCTS -->
    <section class="container mt-5">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4 class="text-light">Featured Products</h4>
      </div>

      <div class="row">
        <ProductCard
          v-for="p in store.products"
          :key="p.id"
          :product="p"
          class="col-md-3 mb-4"
        />
      </div>
    </section>


    <!-- NEWSLETTER -->
<section class="newsletter-section py-5">
  <div class="container bg-newsletter p-4 rounded-4 newsletter">
    <div class="p-5 rounded-4 text-white newsletter-box">
      <div class="row align-items-center">
        
        <div class="col-lg-8 mb-3 mb-lg-0">
          <h2 class="fw-bold">Subscribe to the Elite Tech Newsletter</h2>
          <p class="mb-0">
            Be the first to hear about new launches, exclusive pre-orders, and tech reviews.
          </p>
        </div>

        <div class="col-lg-4">
          <form class="d-flex gap-2">
            <input type="email" class="form-control form-control-lg rounded-3"
              placeholder="Your email address">
            <button class="btn btn-light  px-4 rounded-3 fw-semibold">
              Join Now
            </button>
          </form>

          <small class="text-light opacity-75">
            By subscribing, you agree to our <a href="#" class="text-white">Terms of Service</a>
            and <a href="#" class="text-white">Privacy Policy</a>.
          </small>
        </div>

      </div>
    </div>
  </div>
</section>



    <!-- FOOTER -->
    <Footer />

  </div>
</template>



<script setup>
import { useShopStore } from "../store/shop";
import ProductCard from "../components/ProductCard.vue";
import Footer from "../components/Footer.vue";

const store = useShopStore();
store.loadProducts();

const categories = [
  { label: "Smartphones", icon: "bi bi-phone fs-1" },
  { label: "Laptops", icon: "bi bi-laptop fs-1" },
  { label: "Audio", icon: "bi bi-headphones fs-1" },
  { label: "Gaming", icon: "bi bi-controller fs-1" },
];
</script>



<style scoped>
.home-page {
  background: #0b1220;
  color: white;
  min-height: 100vh;
}

/* HERO */
.hero-title {
  font-size: 44px;
  font-weight: 800;
}

.hero-text {
  font-size: 18px;
  color: #c9c9c9;
}

.hero-img {
  border-radius: 18px;
}

/* CATEGORY BOX */
.category-box {
  background: #111a2d;
  border: 1px solid #1f2b44;
  transition: 0.3s;
}

.category-box:hover {
  background: #1a2640;
  transform: translateY(-4px);
}

/* NEWSLETTER */
.newsletter {
  background: linear-gradient(135deg, #1f3cfa, #4c7cff);
}

/* FOOTER */
.footer {
  background: #0a0f1d;
}
</style>
