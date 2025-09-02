<template>
  <div>
    <Navbar />
    <main>
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { RouterView } from "vue-router";
import Navbar from "@/components/Navbar.vue";
// import NavbarLogin from "@/components/NavbarLogin.vue";
import Footer from "@/components/Footer.vue";
</script>
