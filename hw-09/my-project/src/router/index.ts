import { createRouter, createWebHistory } from "vue-router";

import HomePage from "../pages/HomePage.vue";
import NewsPage from "../pages/NewsPage.vue";
import AboutPage from "../pages/AboutPage.vue";
import NewsDetailsPage from "../pages/NewsDetailsPage.vue";

const routes = [
    {
      path: "/",
      component: HomePage,
    },
    {
      path: "/news",
      component: NewsPage,
      children: [
        {
          path: ":id",
          name: "news-details",
          component: NewsDetailsPage,
          props: true,
        },
      ],
    },
    {
      path: "/about",
      component: AboutPage,
    },
  ];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;