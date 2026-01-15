<template>
  <div class="container py-5">

    <!-- HEADER -->
    <div class="text-center mb-5">
      <h2 class="fw-bold">We’re here to help.</h2>
      <p class="text-muted">
        Questions about a product or order? Our tech experts reply within 24 hours.
      </p>
    </div>

    <div class="row">

      <!-- CONTACT FORM -->
      <div class="col-md-8 mb-4">
        <div class="p-4 shadow rounded bg-white">

          <h5 class="fw-bold mb-3">Send us a message</h5>

          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="fw-semibold">Full Name</label>
              <input v-model="name" class="form-control" placeholder="John Doe">
            </div>

            <div class="col-md-6 mb-3">
              <label class="fw-semibold">Email Address</label>
              <input v-model="email" type="email" class="form-control" placeholder="name@example.com">
            </div>
          </div>

          <div class="mb-3">
            <label class="fw-semibold">Topic</label>
            <select v-model="topic" class="form-select">
              <option>Select a topic</option>
              <option>Order Issue</option>
              <option>Product Question</option>
              <option>Warranty Support</option>
              <option>Other</option>
            </select>
          </div>

          <div class="mb-3">
            <label class="fw-semibold">Message</label>
            <textarea v-model="message" rows="5" class="form-control"
              placeholder="How can we help you?"></textarea>
          </div>

          <button class="btn btn-primary w-100 py-2"
            @click="sendMessage"
            :disabled="loading">
            <span v-if="loading">Sending...</span>
            <span v-else>Send Message</span>
          </button>

        </div>
      </div>

      <!-- SUPPORT INFO -->
      <div class="col-md-4">

        <div class="p-3 mb-3 rounded shadow-sm bg-white border-start border-primary border-3">
          <h6 class="fw-bold">📞 Phone Support</h6>
          <p class="mb-1 text-muted small">Mon–Fri, 9AM–7PM</p>
          <span class="fw-semibold">+1 (800) 123-4567</span>
        </div>

        <div class="p-3 mb-3 rounded shadow-sm bg-white">
          <h6 class="fw-bold">📧 Email Us</h6>
          <p class="text-muted small mb-1">Expect a reply within 24 hours</p>
          <span class="fw-semibold">support@electrostore.com</span>
        </div>

        <div class="p-3 mb-3 rounded shadow-sm bg-white">
          <h6 class="fw-bold">📍 Physical Store</h6>
          <p class="text-muted small mb-1">Visit our flagship showroom</p>
          <span class="fw-semibold">123 Tech Avenue, Silicon Valley, CA</span>
        </div>

        <div class="p-3 rounded shadow-sm bg-white">
          <h6 class="fw-bold">❓ Quick Help</h6>
          <p class="text-muted small mb-1">
            Find answers to common questions instantly.
          </p>
          <router-link to="/faq">Go to FAQ →</router-link>
        </div>

      </div>
    </div>

    <!-- MAP SECTION -->
    <div class="mt-5">
      <h5 class="fw-bold mb-3">Find our flagship store</h5>

      <div class="position-relative">
        <iframe
          src="https://www.openstreetmap.org/export/embed.html?bbox=-122.2,37.4,-122.0,37.5&layer=mapnik&marker=37.4419,-122.1430"
          class="img-fluid rounded shadow"
          style="width: 100%; height: 400px; border: 0;"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>

        <button class="btn btn-primary position-absolute"
          style="top: 20px; right: 20px;">
          Get Directions
        </button>
      </div>
    </div>

  </div>
  <Footer/>
</template>

<script setup>
import { ref } from "vue";
import Footer from "../components/Footer.vue";

const name = ref("");
const email = ref("");
const topic = ref("Select a topic");
const message = ref("");
const loading = ref(false);

const sendMessage = async () => {
  if (!name.value || !email.value || !message.value) {
    alert("Please fill in all required fields.");
    return;
  }

  loading.value = true;

  setTimeout(() => {
    loading.value = false;
    alert("Message sent successfully! Our team will respond soon.");

    name.value = "";
    email.value = "";
    topic.value = "Select a topic";
    message.value = "";
  }, 1200);
};
</script>
