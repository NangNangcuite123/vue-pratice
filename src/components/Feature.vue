<template>
  <section>
    <div class="container">
      <h1 class="title-feature py-3 text-center">Fall. Starts. Now.</h1>
      <div class="row">
        <div class="col-lg-12">
          <div class="row gy-4">
            <div class="col-lg-6" v-for="(item, index) in brown" :key="index">
              <div class="card rounded-0">
                <img :src="item.img" :alt="item.title" />
                <div class="card-body bg-brown">
                  <h4 class="text-center text-white fs-3">{{ item.title }}</h4>
                  <p class="text-center text-white card-text py-3">
                    {{ item.desc }}
                  </p>
                  <div class="d-flex justify-content-center">
                    <a href="#"
                      class="btn border-1 border-black rounded-5 p-0 py-1 px-3 border-white fw-bold text-white">
                      {{ item.btn }}
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-6" v-for="(item, index) in green" :key="index">
              <div class="card rounded-0">
                <img :src="item.img" :alt="item.title" />
                <div class="card-body bg-brown green ">
                  <h4 class="text-center text-white fs-3">{{ item.title }}</h4>
                  <p class="text-center text-white card-text py-3">
                    {{ item.desc }}
                  </p>
                  <div class="d-flex justify-content-center">
                    <a href="#"
                      class="btn border-1 border-black rounded-5 p-0 py-1 px-3 border-white fw-bold text-white">
                      {{ item.btn }}
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="d-flex">
              <div class="col-lg-6">
                <div class="card rounded-0 border-0">
                  <div class="card-body bg-brown green d-flex justify-content-center flex-column" style="height:562.5px !important;">
                    <h1 class="text-center text-white display-4 fw-bold">Favorite fall treats</h1>
                    <p class="text-white fs-3 card-text py-3 text-center">
                      Sweeten up your coffee routine this fall with a seasonal treat. Like a gently spiced Pumpkin & Pepita Loaf, Baked Apple Croissant with warm apple filling or salty and sweet Pumpkin Cream Cheese Muffin.
                    </p>
                    <div class="d-flex justify-content-center">
                      <a href="#"
                        class="btn border-1 border-black rounded-5 p-0 py-1 px-3 border-white fw-bold text-white">
                        Start an order
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-lg-6">
                <div class="card rounded-0 border-0">
                  <img src="../assets/image/feature/137-100148.webp" alt="Photo of Pumpkin Cream Cheese Muffin" class="img-fluid">
                </div>
              </div>
            </div>
            <div class="d-flex">
              <div class="col-lg-6">
                <img src="../assets/image/feature/137-100050.webp" alt="Photo of Pumpkin & Pepita Loaf" class="img-fluid">
              </div>
              <div class="col-lg-6">
                <div class="card rounded-0 border-0">
                  <div class="card-body bg-brown d-flex justify-content-center flex-column" style="height:562.5px !important;">
                    <h1 class="text-center text-white display-4 fw-bold">New Italian Sausage Egg Bites</h1>
                    <p class="text-white fs-3 card-text py-3 text-center">
                      Cage-free eggs, crumbled Italian sausage, sun-dried tomato pesto, basil and Monterey Jack cheese. 15 grams of protein. For a limited time.
                    </p>
                    <div class="d-flex justify-content-center">
                      <a href="#"
                        class="btn border-1 border-black rounded-5 p-0 py-1 px-3 border-white fw-bold text-white">
                        Add to order now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const brown = ref([
  {
    title: "Pumpkin Spice Latte",
    img: "../assets/image/feature/137-100055.webp",
    desc: "Classic fall favorite. Handcrafted with Opia signature espresso. Real pumpkin, cinnamon and nutmeg. Topped with whipped cream and real pumpkin-pie spice. Enjoy while it’s in season.",
    btn: 'Order now',
  },
  {
    title: "Iced Pumpkin Spice Latte",
    img: "../assets/image/feature/137-100056.webp",
    desc: "Classic fall favorite. Handcrafted with Opia signature espresso. Real pumpkin, cinnamon and nutmeg. Topped with whipped cream and real pumpkin-pie spice. Enjoy while it’s in season.",
    btn: "Start an order",
  },
  {
    title: "NEW Pecan Oatmilk Cortado",
    img: "../assets/image/feature/137-100060.webp",
    desc: "A fall take on a café classic. Rich pecan flavors. Three ristretto shots of Opia Blonde Espresso Roast. Perfectly steamed oatmilk. A bold and creamy pick-me-up. Try for a limited time.",
    btn: "Add to order",
  },
  {
    title: "Iced Pecan Crunch Oatmilk Latte",
    img: "../assets/image/feature/137-100061.webp",
    desc: "A fall take on a café classic. Rich pecan flavors. Three ristretto shots of Opia Blonde Espresso Roast. Perfectly steamed oatmilk. A bold and creamy pick-me-up. Try for a limited time.",
    btn: "Order now",
  },
]);
const green = ref([
  {
    title: 'Iced Pumpkin Cream Chai',
    img: '../assets/image/feature/137-100113.webp',
    desc: 'A coffee-free fall treat. Our Chai Tea Latte layered with real pumpkin cream cold foam and a dusting of pumpkin spice. Limited-time seasonal favorite.',
    btn: 'Order now',
  },
  {
    title: 'Pumpkin Cream Cold Brew',
    img: '../assets/image/feature/137-100114.jpg',
    desc: 'Fall’s cold coffee go-to. Slow-steeped Starbucks® cold brew accented with vanilla, topped with real pumpkin cream cold foam and a dusting of pumpkin spice. Enjoy for a limited time.',
    btn: 'Start an order',
  }
]);

</script>

<style lang="scss" scoped>
.container {
  .title-feature {
    font-size: 3rem;
    font-weight: bold;
    color: #2f2105;
  }

  .bg-brown {
    background: #61381c !important;

    .card-text {
      font-size: 20px;
      font-weight: 400;
    }

    a:hover {
      background-color: #00000034 !important;
    }
  }

  .green {
    background: #32462F !important;
  }
}
</style>
