<template>
  <section class="d-flex justify-content-center align-items-center h-100vh">
    <div class="container">
      <div class="login-card text-center m-auto">
        <h3 class="mb-3">Welcome Back</h3>
        <p class="text-muted">Login to your Café account</p>

        <form @submit.prevent="handleLogin">
-          <router-link to="/home" class="btn btn-coffee w-100">
-            Login
-          </router-link>
          <button type="submit" class="btn btn-coffee w-100">
            Login
          </button>
        <!-- …other form fields… -->          <!-- Email -->
          <div class="mb-3">
            <input
              v-model="email"
              type="email"
              class="form-control"
              placeholder="Email Address"
              required
            />
          </div>

          <!-- Password -->
          <div class="mb-3">
            <input
              v-model="password"
              type="password"
              class="form-control"
              placeholder="Password"
              required
            />
          </div>

          <!-- Remember Me -->
          <div class="form-check text-start mb-3">
            <input
              v-model="rememberMe"
              class="form-check-input"
              type="checkbox"
              id="remember"
            />
            <label class="form-check-label" for="remember">
              Remember Me
            </label>
          </div>

          <!-- Login Button -->
          <router-link to="/home" class="btn btn-coffee w-100">
            Login
          </router-link>
        </form>

        <p class="mt-3">
          Don't have an account?
          <RouterLink to="/signup">Sign Up</RouterLink><br />
          <RouterLink to="/forgot-password">Forgot Password?</RouterLink>        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";

const email = ref("");
const password = ref("");
const rememberMe = ref(false);

function handleLogin() {
  console.log("Login data:", {
    email: email.value,
    password: password.value,
    rememberMe: rememberMe.value,
  });

  // 👉 Here you would call your API for login
}
</script>

<style lang="scss" scoped>
.h-100vh {
  height: 100vh !important;
}

.login-card {
  background: #f8f5f0; /* light coffee cream */
  border: none;
  border-radius: 1.5rem;
  box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.3);
  padding: 2rem;
  max-width: 400px;
  width: 100%;
}

.login-card h3 {
  color: #4e342e; /* dark coffee brown */
  font-weight: bold;
}

.form-control {
  border-radius: 0.75rem;
  border: 1px solid #d7ccc8;
}

.btn-coffee {
  background-color: #6d4c41;
  border: none;
  color: #fff;
.btn-coffee:hover {
  background-color: #5d4037;
}

.btn-coffee:focus {
  background-color: #5d4037;
  outline: 2px solid #4e342e;
  outline-offset: 2px;
}

.btn-coffee:disabled {
  background-color: #bcaaa4;
  cursor: not-allowed;
}}

.btn-coffee:hover {
  background-color: #5d4037;
}

a {
  color: #6d4c41;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
