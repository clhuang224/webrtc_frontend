import Vue from "vue";
import VueRouter from "vue-router";
import Home from "../views/Home.vue";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import RxSetting from "../views/RxSetting.vue";
import TxSetting from "../views/TxSetting.vue";
import RxRoom from "../views/RxRoom.vue";
import TxRoom from "../views/TxRoom.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: { requiresAuth: true }
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
    meta: { requiresAuth: false }
  },
  {
    path: "/register",
    name: "Register",
    component: Register,
    meta: { requiresAuth: false }
  },
  {
    path: "/rxSetting",
    name: "RxSetting",
    component: RxSetting,
    meta: { requiresAuth: true }
  },
  {
    path: "/txSetting",
    name: "TxSetting",
    component: TxSetting,
    meta: { requiresAuth: true }
  },
  {
    path: "/rxRoom",
    name: "RxRoom",
    component: RxRoom,
    meta: { requiresAuth: true }
  },
  {
    path: "/txRoom",
    name: "TxRoom",
    component: TxRoom,
    meta: { requiresAuth: true }
  },
  {
    path: "/*",
    redirect: "/login"
  }
];

const router = new VueRouter({
  routes
});

export default router;
