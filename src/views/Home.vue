<script setup>
import { computed, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import ListingCard from "../components/ListingCard.vue";
import { useListings } from "../lib/useListings.js";
import { categoriesOf, paginate, searchListings } from "../lib/listings.js";
import hero from "../assets/card-images/kale.jpg";

const PER_PAGE = 9;
const route = useRoute();
const router = useRouter();
const state = useListings();

// The URL holds the category, search and page, so any view can be shared
const category = computed(() => route.params.category || "");
const query = computed(() => String(route.query.q ?? ""));
const categories = computed(() => categoriesOf(state.listings));
const results = computed(() => searchListings(state.listings, { category: category.value, query: query.value }));
const page = computed(() => paginate(results.value, route.query.page, PER_PAGE));

const withQuery = (path, number) => ({
  path,
  query: { ...(query.value && { q: query.value }), ...(number > 1 && { page: number }) },
});
const categoryPath = (name) => (name ? `/category/${encodeURIComponent(name)}` : "/");

function search(event) {
  const q = event.target.value;
  router.replace({ path: route.path, query: q ? { q } : {} });
}

async function goToPage(number) {
  await router.push(withQuery(route.path, number));
  await nextTick();
  document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
}
</script>

<template>
  <section class="hero" :style="{ backgroundImage: `linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 65%)), url(${hero})` }">
    <div class="wrap">
      <h1>De Plantuh Man Directory</h1>
      <p>Agricultural products, services and contacts in Barbados.</p>
      <form role="search" @submit.prevent>
        <label class="visually-hidden" for="search">Search listings</label>
        <input id="search" type="search" :value="query" placeholder="Search by name, category, service or parish" autocomplete="off" @input="search" />
      </form>
    </div>
  </section>

  <section id="results" class="wrap">
    <p v-if="state.loading" class="notice">Loading listings…</p>
    <template v-else>
      <p v-if="state.stale" class="notice">We could not load the latest listings, so these may be out of date.</p>

      <nav class="chips" aria-label="Categories">
        <RouterLink :to="withQuery('/')" :class="{ active: !category }">All <span>{{ state.listings.length }}</span></RouterLink>
        <RouterLink v-for="{ name, count } in categories" :key="name" :to="withQuery(categoryPath(name))" :class="{ active: name === category }">
          {{ name }} <span>{{ count }}</span>
        </RouterLink>
      </nav>

      <p class="count" aria-live="polite">
        {{ results.length }} {{ results.length === 1 ? "listing" : "listings" }}
        <template v-if="category"> in {{ category }}</template>
        <template v-if="query"> matching “{{ query }}”</template>
      </p>

      <div v-if="page.items.length" class="grid">
        <ListingCard v-for="listing in page.items" :key="listing.id" :listing="listing" />
      </div>
      <p v-else class="notice">Nothing matches yet. <RouterLink to="/">Show all listings</RouterLink></p>

      <nav v-if="page.pages > 1" class="pages" aria-label="Pages">
        <button v-for="number in page.pages" :key="number" type="button" :aria-current="number === page.current ? 'page' : undefined" @click="goToPage(number)">
          {{ number }}
        </button>
      </nav>
    </template>
  </section>
</template>
