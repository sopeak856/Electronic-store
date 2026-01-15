import { createRouter, createWebHistory } from "vue-router";

import Home from "../pages/Home.vue";
import Products from "../pages/Products.vue";
import ProductDetail from "../pages/ProductDetail.vue";
import Cart from "../pages/Cart.vue";
import Checkout from "../pages/Checkout.vue";
import Login from "../pages/Login.vue";
import Register from "../pages/Register.vue";
import Orders from "../pages/Orders.vue";
import About from "../pages/About.vue";
import Contact from "../pages/Contact.vue";

import AdminDashboard from "../admin/AdminDashboard.vue";
import AdminDashboardOverview from "../admin/AdminDashboardOverview.vue";
import AdminProducts from "../admin/AdminProducts.vue";
import AdminOrders from "../admin/AdminOrders.vue";
import AdminUsers from "../admin/AdminUsers.vue";
import AdminAdmins from "../admin/AdminAdmins.vue";

const routes = [
 { path: "/", component: Home },
 { path: "/products", component: Products },
 { path: "/product/:id", component: ProductDetail },
 { path: "/cart", component: Cart },
 { path: "/checkout", component: Checkout },
 { path: "/login", component: Login },
 { path: "/register", component: Register },
 { path: "/orders", component: Orders },
 { path: "/about", component: About },
 { path: "/contact", component: Contact },

 // ADMIN
 { path: "/admin", component: AdminDashboard, children: [
   { path: "", component: AdminDashboardOverview },
   { path: "products", component: AdminProducts },
   { path: "orders", component: AdminOrders },
   { path: "users", component: AdminUsers },
   { path: "admins", component: AdminAdmins },
 ] },
];

// Protect admin routes by checking localStorage user
const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach((to, from, next) => {
  if (to.path.startsWith('/admin')) {
    try {
      const u = JSON.parse(localStorage.getItem('user'));
      if (!u || !u.isAdmin) return next('/login');
    } catch (e) { return next('/login'); }
  }
  next();
});

export default router;
