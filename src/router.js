import { createRouter, createWebHistory, START_LOCATION } from "vue-router";
import Home from "./views/Home.vue";
import About from "./views/About.vue";
import Listing from "./views/Listing.vue";
import NotFound from "./views/NotFound.vue";

const SITE = "De Plantuh Man Directory";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: Home, meta: { list: true } },
    { path: "/category/:category?", component: Home, meta: { list: true } },
    { path: "/about", component: About, meta: { title: "About" } },
    { path: "/contact/:id", component: Listing },
    { path: "/:pathMatch(.*)*", component: NotFound, meta: { title: "Page not found" } },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    // Filtering and paging keep your place
    if (to.meta.list && from.meta.list) return false;
    return { top: 0 };
  },
});

router.afterEach((to, from) => {
  document.title = to.meta.title ? `${to.meta.title} | ${SITE}` : SITE;
  // The analytics script counts the first page itself
  if (from !== START_LOCATION && to.path !== from.path) {
    window.goatcounter?.count?.({ path: to.path });
  }
});

export default router;
