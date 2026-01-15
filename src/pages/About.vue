<template>
  <div class="container mt-5">

    <!-- MISSION -->
    <section class="row align-items-center mb-5 p-4 shadow rounded bg-white">
      <div class="col-md-6">
        <img
          src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
          class="img-fluid rounded"
        >
      </div>

      <div class="col-md-6">
        <small class="text-primary fw-bold">OUR MISSION</small>
        <h2 class="fw-bold mt-2">Bringing Innovation Home Since 2010</h2>
        <p class="text-muted">
          We’ve spent more than a decade bringing the best tech closer to every home.
          Join us and explore a future where electronics are reliable and unforgettable.
        </p>
        <router-link to="/products" class="btn btn-primary me-2">Shop Now</router-link><!-- Optional secondary action -->
        <router-link to="/contact" class="btn btn-outline-primary">
          Contact Us
        </router-link>
      </div>
    </section>

    <!-- STORY -->
    <section class="mb-5">
      <small class="text-primary fw-bold">THE JOURNEY</small>
      <h3 class="fw-bold mt-2">How ElectroStore Began</h3>

      <div class="row mt-4">
        <div class="col-md-8">
          <p class="text-muted">
            Started as a small shop with big passion for technology,
            ElectroStore was founded with one mission — to bring quality tech closer to everyone.
          </p>

          <p class="text-muted">
            Today we serve thousands of customers and continue to lead with innovation,
            trust and dedication to outstanding service.
          </p>
        </div>

        <div class="col-md-4">
          <div class="p-4 bg-light rounded shadow-sm">
            <p class="fst-italic mb-1">
              "Technology is best when it brings people together."
            </p>
            <span class="fw-bold">— ElectroStore Team</span>
          </div>
        </div>
      </div>
    </section>

    <!-- WHY TRUST US -->
    <section class="text-center mb-5">
      <small class="text-primary fw-bold">THE DIFFERENCE</small>
      <h3 class="fw-bold mt-2">Why People Trust Us</h3>

      <div class="row mt-4">
        <div class="col-md-4">
          <div class="p-4 rounded shadow-sm bg-white">
            <h5 class="fw-bold">Certified Quality</h5>
            <p class="text-muted">Only trusted and verified tech products.</p>
          </div>
        </div>

        <div class="col-md-4">
          <div class="p-4 rounded shadow-sm bg-white">
            <h5 class="fw-bold">Human Support</h5>
            <p class="text-muted">Real humans. Real help. Always.</p>
          </div>
        </div>

        <div class="col-md-4">
          <div class="p-4 rounded shadow-sm bg-white">
            <h5 class="fw-bold">Swift Delivery</h5>
            <p class="text-muted">Fast delivery with secure packaging.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- TEAM -->
    <section class="mb-5">
      <small class="text-primary fw-bold">OUR PEOPLE</small>
      <h3 class="fw-bold mt-2">Meet the Enthusiasts</h3>

      <div class="row mt-4 text-center">

        <div class="col-md-3">
          <img src="https://i.pravatar.cc/180?img=32" class="team-img mb-2">
          <h6 class="fw-bold">Alex Rivers</h6>
          <p class="text-muted small">Founder & CEO</p>
        </div>

        <div class="col-md-3">
          <img src="https://i.pravatar.cc/180?img=45" class="team-img mb-2">
          <h6 class="fw-bold">Sarah Chen</h6>
          <p class="text-muted small">COO</p>
        </div>

        <div class="col-md-3">
          <img src="https://i.pravatar.cc/180?img=12" class="team-img mb-2">
          <h6 class="fw-bold">Marcus Thorne</h6>
          <p class="text-muted small">Tech Specialist</p>
        </div>

        <div class="col-md-3">
          <img src="https://i.pravatar.cc/180?img=21" class="team-img mb-2">
          <h6 class="fw-bold">Diana Voss</h6>
          <p class="text-muted small">Customer Manager</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="p-5 text-center text-white rounded mb-5"
      style="background: linear-gradient(135deg,#0057ff,#6f9dff)">
      <h3 class="fw-bold">Ready to upgrade your life?</h3>
      <p class="mb-4">
        Join thousands already enjoying the future of tech from ElectroStore.
      </p>

      <router-link to="/products" class="btn btn-light me-2">Browse Store</router-link>
      <router-link to="/register" class="btn btn-outline-light">
        Create Account
      </router-link>
    </section>

  </div>

  <Footer />
</template>

<script setup>
import Footer from '../components/Footer.vue';
</script>

<style scoped>
.team-img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}
</style>
