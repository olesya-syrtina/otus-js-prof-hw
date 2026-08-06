import { createRouter, createWebHistory } from "vue-router";

import HomePage from "../pages/HomePage.vue";
import NewsPage from "../pages/NewsPage.vue";
import AboutPage from "../pages/AboutPage.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: HomePage,
    },
    {
      path: "/news",
      component: NewsPage,
    },
    {
      path: "/about",
      component: AboutPage,
    },
  ],
});

export default router;