<script setup>
import { computed, ref, watch } from "vue";
import { categoryImage } from "../lib/images.js";

const props = defineProps({ listing: { type: Object, required: true } });

// The listing's logo, or a category photo if it has none or it will not load
const failed = ref(false);
watch(() => props.listing.logo, () => (failed.value = false));
const useLogo = computed(() => Boolean(props.listing.logo) && !failed.value);
</script>

<template>
  <img
    :class="['listing-image', { logo: useLogo }]"
    :src="useLogo ? listing.logo : categoryImage(listing.category)"
    :alt="useLogo ? `${listing.name} logo` : ''"
    referrerpolicy="no-referrer"
    loading="lazy"
    @error="failed = true"
  />
</template>
