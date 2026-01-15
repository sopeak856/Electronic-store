<template>
  <div class="col-md-3 mb-4">
    <div class="product-card">
      <div class="image-wrapper">
        <div v-if="product.isHot" class="hot-badge">HOT DEAL</div>
        <button class="wishlist-icon" aria-label="Add to wishlist">
          <i class="bi bi-suit-heart-fill"></i>
        </button>
        <img :src="product.image" :alt="product.name" class="product-img" />
      </div>

      <div class="card-details">
        <div class="meta-row">
          <span class="brand-name">{{ product.brand || 'TECHPRO' }}</span>
          <div class="rating-box">
            <span class="star-icon">★</span>
            <span class="score">{{ product.rating || '4.8' }}</span>
            <span class="count">({{ product.reviews || '24' }})</span>
          </div>
        </div>

        <h5 class="product-title">{{ product.name }}</h5>
        <p class="product-specs">{{ product.description}}</p>

        <div class="action-row">
          <div class="price-stack">
            <span class="price-main">${{ product.price }}</span>
            <span v-if="product.oldPrice" class="price-old">${{ product.oldPrice }}</span>
          </div>

          <router-link :to="'/product/' + product.id" class="add-button">
            <i class="fas fa-plus mr-1"></i> View
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(["product"]);
</script>

<style scoped>
/* Main Container */
.product-card {
  background: #111827; /* Dark navy card background */
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
}

/* Image Styling */
.image-wrapper {
  position: relative;
  background: #1f2937;
  aspect-ratio: 16 / 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.hot-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #fefefe;
  color: white;
  font-size: 10px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 4px;
  z-index: 2;
}

.wishlist-icon {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(17, 24, 39, 0.6);
  border: none;
  color: white;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
  cursor: pointer;
  z-index: 2;
}

/* Content Layout */
.card-details {
  padding: 16px;
}

.meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.brand-name {
  color: #3b82f6;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
}

.rating-box {
  font-size: 11px;
  display: flex;
  align-items: center;
  gap: 3px;
}

.star-icon { color: #fbbf24; }
.score { color: white; font-weight: 600; }
.count { color: #6b7280; }

.product-title {
  color: white;
  font-size: 15px;
  font-weight: 600;
  margin: 0;
  line-height: 1.4;
}

.product-specs {
  color: #9ca3af;
  font-size: 12px;
  margin: 4px 0 16px 0;
}

/* Footer Section */
.action-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.price-stack {
  display: flex;
  flex-direction: column;
}

.price-main {
  color: white;
  font-size: 18px;
  font-weight: 700;
}

.price-old {
  color: #6b7280;
  font-size: 11px;
  text-decoration: line-through;
}

.add-button {
  background: #2563eb;
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  transition: background 0.2s;
}

.add-button:hover {
  background: #1d4ed8;
  color: white;
}
</style>