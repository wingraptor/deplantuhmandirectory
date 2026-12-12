<script setup>
import { GET_LISTED_URL } from "../lib/links.js";
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <ul>
        <li><a href="https://www.deplantuhman.com/">Blog</a></li>
        <li><RouterLink to="/about">About</RouterLink></li>
        <li><a href="https://anchor.fm/thegreenroombarbados">Podcast</a></li>
        <li><a :href="GET_LISTED_URL">Get listed</a></li>
      </ul>
      <ul>
        <li><a href="https://www.facebook.com/De-Plantuh-Man-103612707835899">Facebook</a></li>
        <li><a href="https://twitter.com/deplantuhman">Twitter</a></li>
        <li><a href="https://www.instagram.com/deplantuhman246">Instagram</a></li>
      </ul>
      <p>Made by <a href="https://akonobrathwaite.com/">Akono</a></p>
    </div>
  </footer>
</template>
