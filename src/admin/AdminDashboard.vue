<template>
  <div class="d-flex dashboard">
    <!-- Sidebar -->
    <aside class="sidebar p-3">
      <h5 class="text-primary fw-bold mb-4">
        <i class="bi bi-cpu"></i> TechAdmin
      </h5>
      <nav>
        <ul class="nav flex-column">
          <li class="nav-item">
            <router-link class="nav-link" to="/admin">
              <i class="bi bi-speedometer2"></i> Dashboard
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/admin/products">
              <i class="bi bi-box-seam"></i> Manage Products
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/admin/orders">
              <i class="bi bi-cart-check"></i> Manage Orders
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/admin/users">
              <i class="bi bi-people"></i> Manage Users
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/admin/admins">
              <i class="bi bi-shield-lock"></i> Manage Admins
            </router-link>
          </li>
        </ul>
      </nav>
    </aside>
    <!-- Main Content -->
    <main class="content flex-fill p-4">
      <router-view />
    </main>
  </div>
</template>

<script setup>
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f4f6f9;
}

/* Sidebar */
.sidebar {
  width: 230px;
  background: #ffffff;
  border-right: 1px solid #eee;
}

.sidebar .nav-link {
  color: #555;
  padding: 10px 12px;
  border-radius: 8px;
  transition: 0.2s;
}

.sidebar .nav-link i {
  margin-right: 8px;
}

.sidebar .nav-link:hover {
  background: #f1f3f5;
}

.sidebar .nav-link.active {
  background: #0d6efd;
  color: #fff;
}

/* Main Content */
.content {
  overflow-x: hidden;
}

.card h3 {
  font-weight: bold;
}
</style>
