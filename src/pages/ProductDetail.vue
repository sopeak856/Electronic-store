<template>
  <div class="product-page" v-if="product">
    <div class="container py-5">

      <div class="row">
        <div class="col-lg-7">
          <div class="main-image-card">
            <img :src="product.image" :alt="product.name" class="img-fluid main-img" />
          </div>
          <div class="thumbnail-row mt-3">
            <div v-for="i in 4" :key="i" class="thumb-card" :class="{ active: i === 1 }">
              <img :src="product.image" class="img-fluid" />
            </div>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="purchase-info">
            <span class="badge-new">NEW ARRIVAL</span>
            <h1 class="product-title">{{ product.name }}</h1>

           

            <div class="price-section mb-4">
              <h2 class="current-price">${{ product.price }}</h2>

            </div>
              <div class="description-section mb-4">
              <p class="current-description">{{ product.description }}</p>

            </div>

            <div class="option-group mb-4">
              <label>CHOOSE STORAGE</label>
              <div class="option-chips">
                <button class="chip active">128GB</button>
                <button class="chip">256GB</button>
              </div>
            </div>

            <div class="cta-row d-flex gap-2">
              <button class="btn btn-primary flex-grow-1 py-3 buy-btn" @click="store.addToCart(product)">
                <i class="bi bi-cart me-2"></i> Add to Cart
              </button>
              <button class="btn btn-outline-light wishlist-btn">
                <i class="bi bi-heart"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-5">
        <div class="col-md-4 mb-3" v-for="feature in features" :key="feature.title">
          <div class="feature-card">
            <div class="icon-box"><i :class="feature.icon"></i></div>
            <h4>{{ feature.title }}</h4>
            <p>{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { useShopStore } from "../store/shop";
import Footer from "../components/Footer.vue";


const store = useShopStore();
const route = useRoute();
const product = store.products.find(p => p.id == route.params.id);
</script>
<style scoped>
.product-page {
  background-color: #0b0f19; /* Deep dark background */
  color: #ffffff;
  min-height: 100vh;
}

/* Image Styles */
.main-image-card {
  background: #f8f9fa; /* Slightly lighter for the product to pop */
  border-radius: 20px;
  padding: 40px;
  display: flex;
  justify-content: center;
}
.main-img { max-height: 300px; object-fit: contain; width: 300px; }
.thumbnail-row {
  display: flex;
  gap: 15px;
}
.thumb-card {
  width: 80px;
  height: 80px;
  background: #1f2937;
  border-radius: 10px;
  padding: 10px;
  cursor: pointer;
  border: 2px solid transparent;

}
.thumb-card.active { border-color: #3b82f6; }

/* Purchase Info */
.badge-new {
  color: #3b82f6;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1px;
}
.product-title { font-size: 2.5rem; font-weight: 700; margin: 10px 0; }
.rating-text { color: #9ca3af; margin-left: 10px; font-size: 14px; }
.stars { color: #fbbf24; }

.price-section { display: flex; align-items: baseline; gap: 15px; }
.current-description { font-size: 16px; line-height: 1.6; color: #9f9c9c;}
.current-price { font-size: 2rem; color: #3b82f6; font-weight: 800; }
.old-price { text-decoration: line-through; color: #6b7280; }
.save-tag { color: #10b981; font-weight: bold; font-size: 14px; }

/* Options & Buttons */
.option-group label {
  display: block;
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 10px;
  font-weight: 700;
}
.option-chips { display: flex; gap: 12px; }
.chip {
  background: #111827;
  border: 1px solid #374151;
  color: white;
  padding: 10px 25px;
  border-radius: 8px;
  flex: 1;
}
.chip.active { border-color: #3b82f6; background: rgba(59, 130, 246, 0.1); }

.buy-btn { background-color: #2563eb; border: none; font-weight: 700; }
.wishlist-btn { border-color: #374151; width: 60px; }

/* Feature Cards */
.feature-card {
  background: #111827;
  padding: 30px;
  border-radius: 16px;
  height: 100%;
}
.icon-box {
  background: #1f2937;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fbfbfb;
  margin-bottom: 15px;
}
.feature-card h4 { font-size: 18px; margin-bottom: 10px; }
.feature-card p { color: #9ca3af; font-size: 14px; line-height: 1.6; }
</style>