<template>
  <header :class="{ 'scrolled': isScrolled }" class="w-100 transition">
    <nav class="navbar navbar-expand-lg py-3">
      <div class="container d-flex align-items-center">        <a class="navbar-brand p-0" href="#">
          <span class="cafe">Opia</span>
          <span class="street">Street</span>
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNavDropdown">
          <ul class="navbar-nav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <router-link to="/" class="nav-link">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/menu" class="nav-link">Menu</router-link>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">Reward</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">Gift</a>
            </li>
          </ul>            <router-link
              to="/signup"
              class="link-login text-decoration-none px-3 py-2 rounded-1 text-light text-center d-block"
            >
              Login
            </router-link>
            </ul>
          </div>
        </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 100;
};
onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>