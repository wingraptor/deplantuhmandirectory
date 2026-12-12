<script setup>
import ListingImage from "./ListingImage.vue";
import { phoneHref } from "../lib/listings.js";

defineProps({ listing: { type: Object, required: true } });
</script>

<template>
  <article class="card">
    <ListingImage :listing="listing" />
    <div class="card-body">
      <p class="tag">{{ listing.category }}</p>
      <h3>
        <!-- The stretched link makes the whole card clickable -->
        <RouterLink :to="`/contact/${encodeURIComponent(listing.id)}`" class="card-link">{{ listing.name }}</RouterLink>
      </h3>
      <p v-if="listing.description" class="summary">{{ listing.description }}</p>
    </div>
    <ul class="actions">
      <li v-if="listing.phones.length"><a :href="phoneHref(listing.phones[0])" :aria-label="`Call ${listing.name}`">Call</a></li>
      <li v-if="listing.email"><a :href="`mailto:${listing.email}`" :aria-label="`Email ${listing.name}`">Email</a></li>
      <li v-if="listing.website"><a :href="listing.website" target="_blank" rel="noopener" :aria-label="`${listing.name} website`">Website</a></li>
      <li v-if="listing.facebook"><a :href="listing.facebook" target="_blank" rel="noopener" :aria-label="`${listing.name} on Facebook`">Facebook</a></li>
    </ul>
  </article>
</template>
