<template>
    <NavMenu />
    <section class="mt-4">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="d-flex align-items-start gap-10">
                        <div class="nav flex-column nav-pills" id="v-pills-tab" role="tablist"
                            aria-orientation="vertical">
                            <button class="nav-link active" id="v-pills-menu-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-menu" type="button" role="tab" aria-controls="v-pills-menu"
                                aria-selected="true"><h5 class="text-black">Menu</h5></button>
                            <h5 class="my-3">Drinks</h5>
                            <button class="nav-link " id="v-pills-home-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-home" type="button" role="tab" aria-controls="v-pills-home"
                                aria-selected="true">Hot Coffee</button>
                            <button class="nav-link" id="v-pills-profile-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-profile" type="button" role="tab"
                                aria-controls="v-pills-profile" aria-selected="false">Cold Coffee</button>
                            <button class="nav-link" id="v-pills-disabled-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-disabled" type="button" role="tab"
                                aria-controls="v-pills-disabled" aria-selected="false">Hot Tea</button>
                            <button class="nav-link" id="v-pills-messages-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-messages" type="button" role="tab"
                                aria-controls="v-pills-messages" aria-selected="false">Cold Tea</button>
                            <button class="nav-link" id="v-pills-settings-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-settings" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">Refreshers</button>
                            <button class="nav-link" id="v-pills-frappuccino-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-frappuccino" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">Frappuccino® <br> Blended Beverage</button>
                            <button class="nav-link" id="v-pills-hot-chocolate-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-hot-chocolate" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">Hot Chocolate, <br> Lemonade & More</button>
                            <h5 class="my-3">Food</h5>
                            <button class="nav-link" id="v-pills-breakfast-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-breakfast" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">Breakfast</button>
                            <button class="nav-link" id="v-pills-bakery-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-bakery" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">Bakery</button>
                            <button class="nav-link" id="v-pills-treats-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-treats" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">Treats</button>
                            <button class="nav-link" id="v-pills-lunch-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-lunch" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">Lunch</button>
                            <button class="nav-link" id="v-pills-snacks-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-snacks" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">Snacks</button>
                            <h5 class="my-3">At Home Coffee</h5>                            <button class="nav-link" id="v-pills-bean-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-bean" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">Whole Bean</button>
                            <button class="nav-link" id="v-pills-via-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-via" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">VIA® Instant</button>
                            <button class="nav-link" id="v-pills-shopping-tab" data-bs-toggle="pill"
                                data-bs-target="#v-pills-shopping" type="button" role="tab"
                                aria-controls="v-pills-settings" aria-selected="false">Shopping Bag</button>
                        </div>
                        <div class="tab-content w-100" id="v-pills-tabContent">
                            <div class="tab-pane fade show active" id="v-pills-menu" role="tabpanel"
                                aria-labelledby="v-pills-menu-tab" tabindex="0">
                                <div class="border-bottom border-1 hr-title-menu pb-3 mb-4">
                                    <h4 class="fw-bold">Drinks</h4>
                                </div>
                                <div class="row gy-5">
                                    <div class="col-lg-6" v-for="(item, index) in drinks" :key="index">
                                        <div class="card border-0">
                                            <div class="card-body p-0 d-flex align-items-center">
                                                <div class="card-img rounded-circle" :style="{ width: '120px', height: '120px',background:'#99582a',backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center',}">
                                                    
                                                </div> 
                                                <h1 class="fs-4 ms-4">{{ item.name }}</h1>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="border-bottom border-1 hr-title-menu pb-3 mb-4 mt-5">
                                    <h4 class="fw-bold">Food</h4>
                                </div>
                                <div class="row gy-5">
                                    <div class="col-lg-6" v-for="(item, index) in foods" :key="index">
                                        <div class="card border-0">
                                            <div class="card-body p-0 d-flex align-items-center">
                                                <div class="card-img rounded-circle" :style="{ width: '120px', height: '120px',background:'#99582a',backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center',}">
                                                </div> 
                                                <h1 class="fs-4 ms-4">{{ item.name }}</h1>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="border-bottom border-1 hr-title-menu pb-3 mb-4 mt-5">
                                    <h4 class="fw-bold">At Home Coffee</h4>
                                </div>
                                <div class="row gy-5">
                                    <div class="col-lg-6" v-for="(item, index) in homeCoffee" :key="index">
                                        <div class="card border-0">
                                            <div class="card-body p-0 d-flex align-items-center">
                                                <div class="card-img rounded-circle" :style="{ width: '120px', height: '120px',background:'#99582a',backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center',}">
                                                </div> 
                                                <h1 class="fs-4 ms-4">{{ item.name }}</h1>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="tab-pane fade" id="v-pills-home" role="tabpanel"
                                aria-labelledby="v-pills-home-tab" tabindex="0">
                                    <div>
                                        <span class="text-secondary">Menu</span>
                                        /
                                        <span class="text-secondary fw-bold">Hot Coffee</span>
                                        <h3 class="mt-4 fw-bold">Hot Coffee</h3>
                                    </div>
                                    <div class="border-bottom border-1 hr-title-menu pb-3 mb-4">
                                        <h4 class="fw-bold mt-5">Brewed Coffee</h4>
                                    </div>
                                    <div class="row gy-5">
                                        <div class="col-lg-3" v-for="(item, index) in brewedCoffee" :key="index">
                                            <div class="card border-0">
                                                <div class="card-body p-0 d-flex justify-content-center align-items-center flex-column">
                                                    <div class="card-img rounded-circle" :style="{ width: '120px !important', height: '120px',background:'#99582a',backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center',}">
                                                        
                                                    </div> 
                                                    <h1 class="fs-5 text-center mt-2">{{ item.name }}</h1>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="border-bottom border-1 hr-title-menu pb-3 mb-4">
                                        <h4 class="fw-bold mt-5">Americano</h4>
                                    </div>
                                    <div class="row gy-5">
                                        <div class="col-lg-3" v-for="(item, index) in americano" :key="index">
                                            <div class="card border-0">
                                                <div class="card-body p-0 d-flex justify-content-center align-items-center flex-column">
                                                    <div class="card-img rounded-circle" :style="{ width: '120px !important', height: '120px',background:'#99582a',backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center',}">
                                                        
                                                    </div> 
                                                    <h1 class="fs-5 text-center mt-2">{{ item.name }}</h1>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="border-bottom border-1 hr-title-menu pb-3 mb-4">
                                        <h4 class="fw-bold mt-5">Latte</h4>
                                    </div>
                                    <div class="row gy-5">
                                        <div class="col-lg-3" v-for="(item, index) in latte" :key="index">
                                            <div class="card border-0">
                                                <div class="card-body p-0 d-flex justify-content-center align-items-center flex-column">
                                                    <div class="card-img rounded-circle" :style="{ width: '120px !important', height: '120px',background:'#99582a',backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center',}">
                                                        
                                                    </div> 
                                                    <h1 class="fs-5 text-center mt-2">{{ item.name }}</h1>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            <div class="tab-pane fade" id="v-pills-profile" role="tabpanel"
                                aria-labelledby="v-pills-profile-tab" tabindex="0">...2</div>
                            <div class="tab-pane fade" id="v-pills-disabled" role="tabpanel"
                                aria-labelledby="v-pills-disabled-tab" tabindex="0">..3</div>
                            <div class="tab-pane fade" id="v-pills-messages" role="tabpanel"
                                aria-labelledby="v-pills-messages-tab" tabindex="0">...4</div>
                            <div class="tab-pane fade" id="v-pills-settings" role="tabpanel"
                                aria-labelledby="v-pills-settings-tab" tabindex="0">...5</div>
                            <div class="tab-pane fade" id="v-pills-frappuccino" role="tabpanel"
                                aria-labelledby="v-pills-frappuccino-tab" tabindex="0">...6</div>
                            <div class="tab-pane fade" id="v-pills-hot-chocolate" role="tabpanel"
                                aria-labelledby="v-pills-hot-chocolate-tab" tabindex="0">...7</div>
                            <div class="tab-pane fade" id="v-pills-breakfast" role="tabpanel"
                                aria-labelledby="v-pills-breakfast-tab" tabindex="0">...8</div>
                            <div class="tab-pane fade" id="v-pills-bakery" role="tabpanel"
                                aria-labelledby="v-pills-bakery-tab" tabindex="0">...9</div>
                            <div class="tab-pane fade" id="v-pills-treats" role="tabpanel"
                                aria-labelledby="v-pills-treats-tab" tabindex="0">...10</div>
                            <div class="tab-pane fade" id="v-pills-lunch" role="tabpanel"
                                aria-labelledby="v-pills-lunch-tab" tabindex="0">...11</div>
                            <div class="tab-pane fade" id="v-pills-snacks" role="tabpanel"
                                aria-labelledby="v-pills-snacks-tab" tabindex="0">...12</div>
                            <div class="tab-pane fade" id="v-pills-bean" role="tabpanel"
                                aria-labelledby="v-pills-bean-tab" tabindex="0">...13</div>
                            <div class="tab-pane fade" id="v-pills-via" role="tabpanel"
                                aria-labelledby="v-pills-via-tab" tabindex="0">...14</div>
                            <div class="tab-pane fade" id="v-pills-shopping" role="tabpanel"
                                aria-labelledby="v-pills-shopping-tab" tabindex="0">...15</div>
                        </div>
                        
                    </div>
                    
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import NavMenu from '../components/NavMenu.vue';
import { ref } from 'vue'

const drinks = ref ([
    {
        name:"Hot Coffee",
        image:"src/assets/image/menu/Veranda_Blend_Hot.png",
    },
    {
        name:"Cold Coffee",
        image:"src/assets/image/menu/VanillaSweetCreamColdBrew.png",
    },
    {
        name:"Hot Tea",
        image:"src/assets/image/menu/HoneyCitrusMintTea.png",
    },
    {
        name:"Cold Tea",
        image:"src/assets/image/menu/SBX20181127_IcedMatchaGreenTeaLatte.png",
    },
    {
        name:"Refreshers",
        image:"src/assets/image/menu/SBX20211210_StrawberryAcaiLemonadeRefreshers.png",
    },
    {
        name:"Frappuccino Blended Beverage",
        image:"src/assets/image/menu/CaramelRibbonCrunchCremeFrappuccino.png",
    },
    {
        name:"Hot Chocolate, Lemonade & More",
        image:"src/assets/image/menu/HotChocolate.png",
    },
    {
        name:"Bottled Beverage",
        image:"src/assets/image/menu/EvolutionFreshOrganicDefenseUp-.png",
    }
]);
const foods = ref ([
    {
        name: "Breakfast",
        image:"src/assets/image/menu/EggPestoMozzarellaSandwich.png",
    },
    {
        name: "Bakery",
        image: "src/assets/image/menu/SBX20210915_Croissant-onGreen.png",
    },
    {
        name: "Treats",
        image: "src/assets/image/menu/SBX20181129_BirthdayCakePop.png",
    },
    {
        name: "Lunch",
        image: "src/assets/image/menu/SBX20220207_GrilledCheeseOnSourdough_US.png",
    },
    {
        name: "Snacks",
        image: "src/assets/image/menu/Madeleines.png",
    }
])
const homeCoffee = ref ([
    {
        name: "Whole Bean",
        image: "src/assets/image/menu/PikePlaceRoast2022.png",
    },
    {
        name: "VIA Instant",
        image: "src/assets/image/menu/1736482-847__1.png",
    },
    {
        name:"Shopping Bag",
        image: "src/assets/image/menu/image-removebg-preview.png",
    }
]);
const brewedCoffee = ref ([
    {
        name: "Blonde Roast - Sunera",
        image: "src/assets/image/menu/Veranda_Blend_Hot.png",
    },
    {
        name: "Medium Roast - Pike Place Roast",
        image: "src/assets/image/menu/Veranda_Blend_Hot.png",
    },
    {
        name: "Dark Roast - Sumatra",
        image: "src/assets/image/menu/Veranda_Blend_Hot.png",
    },
    {
        name: "Dark Roast - Caffe Verona",
        image: "src/assets/image/menu/Veranda_Blend_Hot.png",
    },
    {
        name: "Decaf Roast - Pike Place Roast",
        image: "src/assets/image/menu/Veranda_Blend_Hot.png",
    },
    {
        name: "Caffe Misto",
        image: "src/assets/image/menu/CaffeLatte-removebg-preview.png",
    }
]);
const americano = ref ([
    {
        name: "Caffe Americano",
        image: "src/assets/image/menu/Veranda_Blend_Hot.png",
    },

]);
const latte = ref ([
    {
        name: "Caffe Latte",
        image: "src/assets/image/menu/CaffeLatte-removebg-preview.png",
    },
    {
        name: "Pumpkin Spice Latte",
        image: "src/assets/image/hot-coffee/PumpkinSpiceLatte.png",
    },
    {
        name: "Pecan Crunch Oatmilk Latte",
        image: "src/assets/image/hot-coffee/PecanCrunchOatmilkLatte.png",
    },
    {
        name: "Cinnamon Dolce Latte",
        image: "src/assets/image/hot-coffee/CinnamonDolceLatte.png",
    },
    {
        name: "Opia Blonde Vanilla Latte",
        image: "src/assets/image/menu/CaffeLatte-removebg-preview.png",
    },

]);
</script>

<style lang="scss" scoped>
    .nav-link{
        text-align: start;
        padding: 6px 0px !important;
        background-color: transparent !important;
        color: #9c9c9bc0;
        font-weight: 500;
    }
    .nav-link:hover{
        color: #9c9c9bc0 !important;
        // color: transparent !important;
    }
    .hr-title-menu{
        width:100% !important;
        border-color: gray;
    }
    
</style>