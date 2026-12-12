<script setup>
import logo from "../assets/logo_transparent.png";
import { GET_LISTED_URL } from "../lib/links.js";
</script>

<template>
  <header class="site-header">
    <div class="wrap bar">
      <RouterLink to="/" class="brand">
        <span class="logo"><img :src="logo" alt="De Plantuh Man" /></span>
        Directory
      </RouterLink>
      <nav aria-label="Main">
        <RouterLink to="/about">About</RouterLink>
        <a class="button" :href="GET_LISTED_URL">Get listed</a>
      </nav>
    </div>
  </header>
</template>
