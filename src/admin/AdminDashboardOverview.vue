<template>
  <div>
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3 class="fw-bold mb-1">👋 Welcome back, Admin</h3>
        <small class="text-muted">Here’s what’s happening in your store today</small>
      </div>
      <router-link to="/admin/products" class="btn btn-primary rounded-pill">
        <i class="bi bi-plus-lg me-2"></i> Add New Product
      </router-link>
    </div>

    <!-- Summary Cards -->
    <div class="row g-4 mb-4">
      <!-- Products -->
      <div class="col-md-4">
        <div class="card dashboard-card product">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-primary-subtle text-primary">Inventory</span>
              <i class="bi bi-box-seam icon"></i>
            </div>
            <h2 class="fw-bold">{{ products.length }}</h2>
            <p class="mb-2 text-muted">Total Products</p>
            <div class="progress">
              <div class="progress-bar bg-primary" style="width: 70%"></div>
            </div>
            <small class="text-muted">70% stock filled</small>
          </div>
        </div>
      </div>
      <!-- Orders -->
      <div class="col-md-4">
        <div class="card dashboard-card order">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-success-subtle text-success">Sales</span>
              <i class="bi bi-cart-check icon"></i>
            </div>
            <h2 class="fw-bold">{{ orders.length }}</h2>
            <p class="mb-2 text-muted">Total Orders</p>
            <div class="progress">
              <div class="progress-bar bg-success" style="width: 45%"></div>
            </div>
            <small class="text-muted">45% monthly target</small>
          </div>
        </div>
      </div>

      <!-- Users -->
      <div class="col-md-4">
        <div class="card dashboard-card user">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-danger-subtle text-danger">Community</span>
              <i class="bi bi-people icon"></i>
            </div>
            <h2 class="fw-bold">{{ users.length }}</h2>
            <p class="mb-2 text-muted">Registered Users</p>
            <div class="progress">
              <div class="progress-bar bg-danger" style="width: 60%"></div>
            </div>
            <small class="text-muted">+12 new users today</small>
          </div>
        </div>
      </div>
    </div>

    <!-- Sales Chart -->
    <div class="row g-4 mb-4">
      <div class="col-12">
        <div class="card shadow-sm border-0 rounded-4">
          <div class="card-body">
            <h5 class="fw-bold mb-3">📈 Sales Overview</h5>
            <div class="chart-container">
              <div class="chart">
                <div class="bar" style="height: 60%; background: #007bff;" title="Jan: $12,000"></div>
                <div class="bar" style="height: 80%; background: #28a745;" title="Feb: $16,000"></div>
                <div class="bar" style="height: 70%; background: #dc3545;" title="Mar: $14,000"></div>
                <div class="bar" style="height: 90%; background: #ffc107;" title="Apr: $18,000"></div>
                <div class="bar" style="height: 100%; background: #6f42c1;" title="May: $20,000"></div>
              </div>
              <div class="chart-labels">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Activity & Actions -->
    <div class="row g-4">
      <!-- Recent Activity -->
      <div class="col-md-8">
        <div class="card shadow-sm border-0 rounded-4">
          <div class="card-body">
            <h5 class="fw-bold mb-3">🕒 Recent Activity</h5>
            <ul class="list-group list-group-flush">
              <li class="list-group-item">
                <i class="bi bi-plus-circle text-success"></i>
                New product added
                <small class="text-muted float-end">2 min ago</small>
              </li>
              <li class="list-group-item">
                <i class="bi bi-cart-check text-primary"></i>
                New order placed
                <small class="text-muted float-end">10 min ago</small>
              </li>
              <li class="list-group-item">
                <i class="bi bi-person-plus text-danger"></i>
                New user registered
                <small class="text-muted float-end">1 hour ago</small>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="col-md-4">
        <div class="card shadow-sm border-0 rounded-4">
          <div class="card-body">
            <h5 class="fw-bold mb-3">⚡ Quick Actions</h5>
            <button  class="btn btn-outline-primary w-100 mb-2">
              <i class="bi bi-box"></i> Manage Products
            </button>
            <button class="btn btn-outline-success w-100 mb-2">
              <i class="bi bi-cart"></i> View Orders
            </button>
            <button class="btn btn-outline-danger w-100">
              <i class="bi bi-people"></i> Manage Users
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useShopStore } from "../store/shop";

const store = useShopStore();

const products = ref([]);
const orders = ref([]);
const users = ref([]);

const load = async () => {
  products.value = await store.adminLoadProducts();
  orders.value = await store.adminLoadOrders();
  users.value = await store.adminLoadUsers();
};

onMounted(load);
</script>

<style scoped>
.dashboard-card {
  border: none;
  border-radius: 20px;
  transition: 0.3s;
}

.dashboard-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
}

.icon {
  font-size: 42px;
  opacity: 0.25;
}

.product {
  background: linear-gradient(135deg, #e3f2fd, #ffffff);
}

.order {
  background: linear-gradient(135deg, #e8f5e9, #ffffff);
}

.user {
  background: linear-gradient(135deg, #fce4ec, #ffffff);
}

.progress {
  height: 6px;
  border-radius: 10px;
}

.chart-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.chart {
  display: flex;
  align-items: end;
  justify-content: space-around;
  width: 100%;
  height: 200px;
  margin-bottom: 10px;
}

.bar {
  width: 40px;
  border-radius: 4px 4px 0 0;
  transition: 0.3s;
}

.bar:hover {
  opacity: 0.8;
}

.chart-labels {
  display: flex;
  justify-content: space-around;
  width: 100%;
  font-size: 14px;
  color: #6c757d;
}
</style>
