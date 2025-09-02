<template>
  <!-- Popular Drinks -->
  <section class="mt-10">
    <div class="container bg-popular rounded-5 px-4 py-3 position-relative">
      <div class="row">
        <div class="col-lg-4" v-for="(item, index) in drinks" :key="index">
          <div class="card p-3 bg-white border-0 box-shadow">
            <img :src="item.image" class="rounded-5 object-fit-cover" alt="Drink image" />
              <img src="../assets/image/rating_product.png" alt="Product rating: 4 out of 5 stars" class="position-absolute rating-product" />
            <div class="card-body p-0">
              <div class="d-flex justify-content-between mt-2">
                <h5 class="card-title fs-4">{{ item.name }}</h5>
                <h5 class="card-title fs-4">{{ item.price }} K</h5>
              </div>
              <div class="d-flex justify-content-between align-items-center">
                <div class="mt-2">
                  <button class="btn border px-4 btn-hot">Hot</button>
                  <button class="btn border px-4 btn-cold ms-3">Cold</button>
                </div>
                <button
                  type="button"
                  class="rounded-circle btn-cart d-flex align-items-center justify-content-center"
                  @click="handleAddToCart(item)"
                  aria-label="Add {{ item.name }} to cart"
                >
                  <i class="bi bi-cart"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Delivery -->
  <div class="container mt-4">
    <h1 class="popular-now mb-5 display-6">
      How to use delivery <span class="border-bottom border-3 border-warning">service</span>
    </h1>
  </div>
  <section>
    <div class="container">
      <div class="row">
        <div class="col-lg-4" v-for="(service, index) in delivery" :key="index">
          <div class="card border-0">
            <div class="card-body">
              <img :src="service.image" :alt="service.name || 'Service image'" class="img-fluid m-auto d-block" />
              <h1 class="fs-3 text-center">{{ service.name }}</h1>
              <p class="fs-10 text-center">{{ service.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- About Us -->
  <section class="banner-aboutus position-relative w-100 mt-10 py-6">
    <div class="container">
      <div class="row">
        <div class="col-lg-3">
          <div class="card-img p-2 rounded-3 img-aboutus">
            <img src="../assets/image/unsplash_3n3mPoGko8g.png" alt="About us image" class="img-fluid m-auto d-block" />
          </div>
        </div>
        <div class="col-lg-9">
          <div class="banner-content-aboutus px-10 pt-10">
            <h1 class="popular-now mb-3">
              About <span class="border-bottom border-3 border-warning">Us</span>
            </h1>
            <p class="fs-3 fw-bold">
              We provide quality coffee, <br />
              and ready to deliver.
            </p>
            <span class="d-inline-block fs-5 text-secondary">
              We are a company that makes and distributes delicious drinks. our main product is
              made with a secret recipe and available in stores worldwide.
            </span>
            <div>
              <a
                href="#"
                class="text-decoration-none btn-get-coffee rounded-pill px-4 py-2 d-inline-block mt-4"
              >
                Get your coffee
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Special Menu -->
  <div class="container mt-4">
    <h1 class="popular-now mb-3">
      Special menu <span class="border-bottom border-3 border-warning">for you</span>
    </h1>
  </div>
  <section>
    <div class="container">
      <div class="row">
        <div class="col-lg-4" v-for="(special, index) in specialDrinks" :key="index">
          <div class="card p-3 bg-white border-0 box-shadow">
            <img :src="special.image" class="rounded-5 object-fit-cover" alt="Drink image" />
              <img src="../assets/image/rating_product.png" alt="Product rating: 4 out of 5 stars" class="position-absolute rating-product" />
            <div class="card-body p-0">
              <div class="d-flex justify-content-between mt-2">
                <h5 class="card-title fs-4">{{ special.name }}</h5>
                <h5 class="card-title fs-4">{{ special.price }} K</h5>
              </div>
              <div class="d-flex justify-content-between align-items-center">
                <div class="mt-2">
                  <p class="special-description">{{ special.des }}</p>
                </div>
                <button
                  type="button"
                  class="rounded-circle btn-cart d-flex align-items-center justify-content-center"
                  @click="handleAddToCart(special)"
                  aria-label="Add {{ special.name }} to cart"
                >
                  <i class="bi bi-cart"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import backgroundImg from "@/assets/image/Exclude.png";

// Import images
import latteImg from "@/assets/image/unsplash_RFHFV7lVQBY.png";
import espressoImg from "@/assets/image/espresso.png";
import hazelnutImg from "@/assets/image/hazelnut latte.png";

import chooseImg from "@/assets/image/image.png";
import truckImg from "@/assets/image/food-truck 1.png";
import cupImg from "@/assets/image/coffee-cup 2.png";

import sandwichImg from "@/assets/image/unsplash_SqYmTDQYMjo.png";
import milkImg from "@/assets/image/unsplash_SqYmTDQYMjo (1).png";
import iceCreamImg from "@/assets/image/unsplash_QXzdFy92CGY.png";

function handleAddToCart(product) {
  // TODO: Implement cart logic or emit event
  // Example: emit('add-to-cart', product)
  console.log('Add to cart:', product.name);
}

const drinks = ref([
  { name: "Vanilla Latte", price: 21, image: latteImg },
  { name: "Caramel Macchiato", price: 12, image: espressoImg },
  { name: "Mocha", price: 23, image: hazelnutImg },
  { name: "Coffee Ice Cream", price: 10, image: iceCreamImg, des: "Coffee with ice cream vanilla" }
]);

const delivery = ref([
  { name: "Choose your coffee", description: "there are 20+ coffees for you", image: chooseImg },
  { name: "We delivery it to you", description: "Choose delivery service", image: truckImg },
  { name: "Enjoy your coffee", description: "We delivered the best coffee for you", image: cupImg }
]);

const specialDrinks = ref([
  { name: "Sandwich", price: 12, image: sandwichImg, des: "bread with meat" },
  { name: "Hot Milk", price: 18, image: milkImg, des: "Hot Milk with less sugar" },
  { name: "Coffe Ice Cream", price: 10, image: iceCreamImg, des: "Coffe with ice cream vanilla" },
]);

onMounted(() => {
  const banner = document.querySelector('.banner-aboutus');
  if (banner) {
    banner.style.setProperty('--aboutus-bg', `url(${backgroundImg})`);
  }
});
</script>


<style scoped>
.card-title {
  color: #2f2105;
}
.btn-menu:hover {
  background-color: #2f2105;
  color: #ffff;
}
.box-shadow {
  box-shadow: #bebebe75 0px 3px 8px;
}
.bg-popular {
  background: #f9d9aa;
}
.btn-hot {
  color: #ff902b;
  border-color: #ff902b !important;
}
.btn-hot:hover {
  background-color: #ff902b;
  color: #ffffff;
}
.btn-cold {
  color: #ffd28f;
  border-color: #ffd28f !important;
}
.btn-cold:hover {
  background-color: #ffd28f;
  color: #ffffff;
}
.rating-product {
  width: 100px;
  left: 5%;
  top: 5%;
}
.btn-cart {
  width: 45px;
  height: 45px;
  font-size: 18px;
  color: #fff;
  background-color: #ff902b;
}
.display-6 {
  font-weight: 400;
}
img {
  object-fit: cover !important;
}
.banner-aboutus {
  background-color: #f6ebda !important;
  background-image: var(--aboutus-bg);
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
.img-aboutus {
  border: 5px solid #ffffffb0;
  box-shadow: #dadada96 0px 0px 0.25em, #dadada94 0px 0.25em 1em;
}
.btn-get-coffee {
  background-color: #4d3e20;
  color: #f4ae26;
  transition: 0.3s ease-in-out;
}
.special-description {
  color: #7e7d7a;
  font-size: 18px;
}
</style>
