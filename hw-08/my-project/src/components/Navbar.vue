<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <nav class="navbar">
    <RouterLink to="/">Главная</RouterLink>

    <RouterLink to="/news">Новости</RouterLink>

    <RouterLink to="/about">О нас</RouterLink>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 20px;
}

.navbar a {
  text-decoration: none;
  font-size: 18px;
}
</style>