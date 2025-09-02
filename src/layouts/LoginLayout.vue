<template>
    <NavbarLogin />
    <main>
      <RouterView />
    </main>
    <Footer />
</template>

<script setup>
import { RouterView } from "vue-router";
import NavbarLogin from "@/components/NavbarLogin.vue";
import Footer from "@/components/Footer.vue";
</script>
