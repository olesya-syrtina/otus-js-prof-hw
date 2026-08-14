<script setup lang="ts">
import { useNews } from "../composables/useNews";
import { reactive, computed, watch } from "vue";
import NewsCard from "../components/NewsCard.vue";
import { RouterView } from "vue-router";

const { news } = useNews();

const filters = reactive({
  search: "",
});

const filteredNews = computed(() => {
  return news.value.filter((item) =>
    item.title.toLowerCase().includes(filters.search.toLowerCase())
  );
});

watch(
  () => filters.search,
  (newValue) => {
    console.log("Поиск:", newValue);
  }
);

const newsCount = computed(() => filteredNews.value.length);


</script>

<template>
  <div>
    <h1>Новости</h1>
    
    <input
      v-model="filters.search"
      type="text"
      placeholder="Поиск по заголовку..."
    />
    <p>Найдено новостей: {{ newsCount }}</p>
    
    <RouterView />

    <NewsCard
      v-for="item in filteredNews"
      :key="item.id"
      :news="item"
    />

    <hr />

  </div>
</template>