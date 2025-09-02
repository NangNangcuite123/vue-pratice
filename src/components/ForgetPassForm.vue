<template>
  <section style="height:100vh;" class="d-flex justify-content-center align-items-center">
    <div class="container">
      <div class="reset-card text-center m-auto">
        <h3 class="mb-3">Forgot Password?</h3>
        <p class="text-muted">Enter your email and we’ll send you a reset link</p>

        <form @submit.prevent="handleReset">
          <!-- Email -->
          <div class="mb-3">
            <input
              v-model="email"
              type="email"
              class="form-control"
              placeholder="Email Address"
              required
            />
          </div>

          <!-- Reset Button -->
          <button type="submit" class="btn btn-coffee w-100" :disabled="loading">
            <span v-if="loading">Sending...</span>
            <span v-else>Send Reset Link</span>
          </button>
          <div v-if="message" class="mt-3 text-success">{{ message }}</div>
        </form>

        <p class="mt-3">
          Remembered your password?
          <RouterLink to="/signin">Login</RouterLink>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
const email = ref("");
const loading = ref(false);
const message = ref("");

async function handleReset() {
  message.value = "";
  loading.value = true;
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Always show generic message
    message.value = "If an account exists, you will receive an email with reset instructions.";
  } catch (e) {
    message.value = "An error occurred. Please try again later.";
  } finally {
    loading.value = false;
  }
}
</script>

<style lang="scss" scoped>
.reset-card {
  background: #f8f5f0; /* light coffee cream */
  border: none;
  border-radius: 1.5rem;
  box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.3);
  padding: 2rem;
  max-width: 400px;
  width: 100%;
}

.reset-card h3 {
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
  border-radius: 0.75rem;
  padding: 0.6rem;
  font-weight: bold;
}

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
