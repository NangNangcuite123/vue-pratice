<template>
  <header :class="{ 'scrolled': isScrolled }" class="w-100 transition">
    <nav class="navbar navbar-expand-lg py-3">
      <div class="container d-flex align-items-center">
        <!-- Brand -->
        <a class="navbar-brand p-0" href="#">
          <span class="cafe">Opia</span>
          <span class="street">Street</span>
        </a>

        <!-- Toggle -->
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

        <!-- Navbar links -->
        <div class="collapse navbar-collapse" id="navbarNavDropdown">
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
          </ul>

          <!-- Right side buttons -->
          <div class="ms-auto d-flex align-items-center">
            <!-- Modal Search Button -->
            <button
              class="btn outline-none button-nav border-0"
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#searchModal"
            >
              <i class="bi bi-search-heart icon"></i>
            </button>

            <!-- Cart -->
            <button class="btn outline-none button-nav border-0" type="button">
              <i class="bi bi-minecart icon"></i>
            </button>

            <!-- Profile -->
            <router-link to="/profile">
              <img
                src="../assets/image/photo_2024-01-02_13-18-54.jpg"
                alt="User profile avatar"
                width="45"
                height="45"
                class="rounded-circle object-fit-cover"
              />
            </router-link>
          </div>
        </div>
      </div>
    </nav>
  </header>

  <!-- Search Modal Component -->
  <SearchModal />
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import SearchModal from "@/components/SearchModal.vue";

const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 100;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped lang="scss">
.icon {
  font-size: 20px;
}
.button-nav:focus {
  outline: none;
}
.btn-outline-secondary {
  border: 1px solid #6d4c41;
  color: #6d4c41;
  border-radius: 0.75rem;
  padding: 0.4rem 0.8rem;
  cursor: pointer;
  font-size: 1rem;
}
.btn-outline-secondary:hover {
  background-color: #6d4c41;
  color: #fff;
}
// .nav-link.active {
//   text-decoration: underline;
//   text-underline-offset: 100%;
//   text-decoration-thickness: 2px;
// }
</style>
