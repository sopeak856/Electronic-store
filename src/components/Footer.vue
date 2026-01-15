<template>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css">

  <footer class="footer-dark text-light py-5 mt-5">
    <div class="container">

      <div class="row gy-4">

        <!-- Brand -->
        <div class="col-md-4">
          <h4 class="fw-bold d-flex align-items-center">
            <span class="footer-logo me-2">L</span>
            TechPremium
          </h4>

          <p class=" mt-2">
            Defining the next generation of premium electronic retail. Quality meets
            technology in every product we curate.
          </p>

          <div class="d-flex mt-3">
            <a href="#" class="icon-btn me-2">
              <i class="bi bi-facebook"></i>
            </a>

            <a href="#" class="icon-btn">
              <i class="bi bi-instagram"></i>
            </a>
          </div>
        </div>

        <!-- Shopping -->
        <div class="col-md-3">
          <h6 class="fw-bold mb-3">Shopping</h6>
          <ul class="footer-links">
            <li><a href="#">Computers & Laptops</a></li>
            <li><a href="#">Mobile Devices</a></li>
            <li><a href="#">Audio & Sound</a></li>
            <li><a href="#">Gaming Gear</a></li>
          </ul>
        </div>

        <!-- Support -->
        <div class="col-md-2">
          <h6 class="fw-bold mb-3">Support</h6>
          <ul class="footer-links">
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">Returns & Refunds</a></li>
          </ul>
        </div>

        <!-- Company -->
        <div class="col-md-3">
          <h6 class="fw-bold mb-3">Company</h6>
          <ul class="footer-links">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Store Locator</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

      </div>

      <hr class="mt-4 text-white"/>

      <div class="d-flex flex-wrap justify-content-between mt-3 text-muted small">
        <span>© 2026 TechPremium Inc. All rights reserved.</span>

        <div>
          <a href="#" class="me-3 text-muted">Privacy Policy</a>
          <a href="#" class="me-3 text-muted">Terms of Use</a>
          <a href="#" class="text-muted">Cookies</a>
        </div>
      </div>

    </div>
  </footer>
</template>


<style scoped>
.footer-dark {
  background: #080f1f;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
}

.footer-logo {
  background: #2463ff;
  padding: 6px 10px;
  border-radius: 10px;
  font-weight: 800;
}

.footer-links {
  list-style: none;
  padding: 0;
}

.footer-links li {
  margin-bottom: 8px;
}

.footer-links a {
  text-decoration: none;
  color: #a9b3c9;
  transition: 0.3s;
}

.footer-links a:hover {
  color: white;
}

.icon-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #141d33;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-btn:hover {
  background: #2a3b67;
}
</style>
