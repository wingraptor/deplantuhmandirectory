<script setup>
import { computed } from "vue";
import { useListings } from "../lib/useListings.js";
import { categoriesOf } from "../lib/listings.js";
import { GET_LISTED_URL } from "../lib/links.js";

const state = useListings();
const categories = computed(() => categoriesOf(state.listings));
</script>

<template>
  <div class="wrap narrow page">
    <h1>About</h1>
    <p>
      De Plantuh Man Directory started life as a simple spreadsheet of contacts in the agricultural and adjacent industries in
      Barbados which was set up for our personal use. We quickly realised that a lot of useful businesses, organisations and
      individuals who provide products and services already existed in Barbados, but a large number of people just simply didn't
      know that they existed. We suspected that this was due to these services not existing in one easily accessed location and
      thus, the idea of making our original spreadsheet available to all was born.
    </p>
    <p>
      Our goal with this directory is to link interested persons with appropriate businesses, organisations and individuals that
      are related to agriculture in some way. The idea is to keep everything as simple and user friendly as possible. Users can
      click contact cards to be directed to that contact's specific page where they can find more information about that contact.
    </p>
    <p>
      Business and organisation owners can quickly and easily have their business/organisation listed by simply filling out the
      <a :href="GET_LISTED_URL">"Get Listed" form</a>. This service is free to use and offers the advantage of being able to reach
      customers who already have an interest in agricultural products and services and are therefore more likely to use your
      service.
    </p>
    <h2>Categories</h2>
    <nav class="chips" aria-label="Categories">
      <RouterLink v-for="{ name, count } in categories" :key="name" :to="`/category/${encodeURIComponent(name)}`">
        {{ name }} <span>{{ count }}</span>
      </RouterLink>
    </nav>
  </div>
</template>
