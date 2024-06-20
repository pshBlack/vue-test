import "./assests/index.css";
import { createApp } from "vue";
import App from "./App.vue";
import { autoAnimatePlugin } from "@formkit/auto-animate/vue";
import { createRouter, createWebHistory } from "vue-router";
import Home from "./pages/Home.vue";
import Favorites from "./pages/Favorites.vue";
import NotFound from "./pages/NotFound.vue";

const app = createApp(App);

const routes = [
  {
    path: "/",
    component: Home,
    name: "Home",
  },
  {
    path: "/favorites",
    component: Favorites,
    name: "Favorites",
  },
  {
    path: "/:pathMatch(.*)*",
    component: NotFound,
    name: "NotFound",
  },
];

const router = createRouter({ history: createWebHistory(), routes });

app.use(router);
app.use(autoAnimatePlugin);

app.mount("#app");
