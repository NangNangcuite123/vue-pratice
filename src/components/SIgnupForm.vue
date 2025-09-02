<template>
  <section class="section-form d-flex align-items-center justify-content-center">
    <div class="container">
      <div class="signup-card text-center m-auto">
        <h3 class="mb-3">Join Our Café</h3>
        <p class="text-muted">Create your account to enjoy our coffee club</p>
        <img
          src="../assets/image/Inner Cupcake Container.png"
          alt=""
          class="w-25 object-fit-cover mb-3"
        />
        <form @submit.prevent="handleSignup">
          <!-- Full Name -->
          <div class="mb-3">
            <input
              v-model="fullName"
              type="text"
              class="form-control"
              placeholder="Full Name"
              required
            />
          </div>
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
          <!-- Confirm Password -->
          <div class="mb-3">
            <input
              v-model="confirmPassword"
              type="password"
              class="form-control"
              placeholder="Confirm Password"
              required
            />
          </div>
          <!-- Terms -->
          <div class="form-check text-start mb-3">
            <input
              v-model="acceptedTerms"
              class="form-check-input"
              type="checkbox"
              id="terms"
              required
            />
            <label class="form-check-label" for="terms">
              I agree to the <a href="#">Terms & Conditions</a>
            </label>
          </div>
          <!-- Signup Button -->
          <button type="submit" class="btn btn-coffee w-100 text-decoration-none">Sign Up</button>
        </form>
        <p class="mt-3">
          Already have an account?
          <RouterLink to="/signin">Login</RouterLink>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const fullName = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const acceptedTerms = ref(false);
const errorMsg = ref("");

async function handleSignup() {
  errorMsg.value = "";
  if (!fullName.value || !email.value || !password.value || !confirmPassword.value) {
    errorMsg.value = "Please fill in all required fields.";
    return;
  }
  if (password.value !== confirmPassword.value) {
    errorMsg.value = "Passwords do not match!";
    return;
  }
  if (!acceptedTerms.value) {
    errorMsg.value = "You must accept the terms and conditions.";
    return;
  }
  // Simulate async signup
  await new Promise(resolve => setTimeout(resolve, 500));
  // Replace with actual signup logic
  console.log("Signup data:", {
    fullName: fullName.value,
    email: email.value,
    password: password.value,
    acceptedTerms: acceptedTerms.value,
  });
  // Optionally redirect or show success
}
</script>

<style lang="scss" scoped>
.section-form {
  height: 100vh !important;
}
.signup-card {
  background: #f8f5f0; /* light coffee cream */
  border: none;
  border-radius: 1.5rem;
  box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.3);
  padding: 2rem;
  max-width: 400px;
  width: 100%;
}
.signup-card h3 {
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
