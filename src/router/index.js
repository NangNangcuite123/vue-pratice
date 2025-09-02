import { createRouter, createWebHistory } from "vue-router";
import DefaultLayout from "@/layouts/DefaultLayout.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";

// Pages
import HomeAndLanding from "../views/LandingView.vue";
import Feature from "../views/FeatureView.vue";
import Home from "../views/HomeView.vue";
// import About from "@/pages/About.vue";
import Menu from "../views/MenuView.vue";
import Signin from "../views/auth/SigninView.vue";
import Signup from "../views/auth/SignupView.vue";
import ForgetPass from "../views/auth/ForgetPassView.vue";
import LoginLayout from "@/layouts/LoginLayout.vue";

const routes = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      { path: "/", name: "HomeAndLanding", component: HomeAndLanding },
      { path: "/menu", name: "Menu", component: Menu },
      { path: "/feature", name: "Feature", component: Feature },

    ],
  },

  {
    path:"/login",
    component: LoginLayout,
    children:[
      { path: "/home", name: "Home", component: Home },

    ],
  },

  {
    path: "/auth",
    component: AuthLayout,
    children: [
      { path: "/signin", name: "signin", component: Signin },
      { path: "/signup", name: "signup", component: Signup },
      { path: "/forgot-password", name: "forgotPassword", component: ForgetPass },
    ],
  },

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
