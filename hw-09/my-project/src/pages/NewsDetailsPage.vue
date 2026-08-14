<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useNews } from "../composables/useNews";
import NewsDetails from "../components/NewsDetails.vue";

const route = useRoute();

const { news, fetchNews } = useNews();

onMounted(() => {
  fetchNews();
});

const currentNews = computed(() =>
  news.value.find(
    item => item.id === Number(route.params.id)
  )
);
</script>

<template>
  <div class="new-page">
    <h1>Страница новости</h1>

    <NewsDetails
      v-if="currentNews"
      :news="currentNews"
    />

    <p v-else>
      Новость не найдена
    </p>
  </div>
</template>

<style scoped>

.new-page h1 {
  color: #2f8ed7;
}

</style>