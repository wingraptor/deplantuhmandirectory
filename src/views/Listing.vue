<script setup>
import { computed, watchEffect } from "vue";
import { useRoute } from "vue-router";
import { useListings } from "../lib/useListings.js";
import { formatPhone, phoneHref } from "../lib/listings.js";
import ListingImage from "../components/ListingImage.vue";

const route = useRoute();
const state = useListings();
const listing = computed(() => state.listings.find((item) => item.id === route.params.id));
const socials = computed(() =>
  ["facebook", "instagram", "twitter"].filter((name) => listing.value?.[name])
);

watchEffect(() => {
  if (listing.value) document.title = `${listing.value.name} | De Plantuh Man Directory`;
});
</script>

<template>
  <div class="wrap narrow page">
    <p v-if="state.loading" class="notice">Loading…</p>
    <article v-else-if="listing">
      <p><RouterLink to="/">← All listings</RouterLink></p>
      <ListingImage :key="listing.id" :listing="listing" class="banner" />
      <p class="tag">
        <RouterLink :to="`/category/${encodeURIComponent(listing.category)}`">{{ listing.category }}</RouterLink>
      </p>
      <h1>{{ listing.name }}</h1>
      <p v-if="listing.details" class="multiline">{{ listing.details }}</p>

      <h2>Contact</h2>
      <dl>
        <template v-if="listing.address">
          <dt>Address</dt>
          <dd class="multiline">{{ listing.address }}</dd>
        </template>
        <template v-if="listing.phones.length">
          <dt>Telephone</dt>
          <dd v-for="phone in listing.phones" :key="phone"><a :href="phoneHref(phone)">{{ formatPhone(phone) }}</a></dd>
        </template>
        <template v-if="listing.email">
          <dt>Email</dt>
          <dd><a :href="`mailto:${listing.email}`">{{ listing.email }}</a></dd>
        </template>
        <template v-if="listing.website">
          <dt>Website</dt>
          <dd><a :href="listing.website" target="_blank" rel="noopener">{{ listing.website }}</a></dd>
        </template>
        <template v-if="socials.length">
          <dt>Social</dt>
          <dd class="socials">
            <a v-for="name in socials" :key="name" :href="listing[name]" target="_blank" rel="noopener">{{ name }}</a>
          </dd>
        </template>
      </dl>
    </article>
    <p v-else class="notice">That listing was not found. <RouterLink to="/">See all listings</RouterLink></p>
  </div>
</template>
