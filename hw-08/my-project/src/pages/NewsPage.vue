<script setup lang="ts">
import { ref } from "vue";
import { useNews } from "../composables/useNews";
import { reactive, computed, watch } from "vue";
import NewsCard from "../components/NewsCard.vue";
import NewsDetails from "../components/NewsDetails.vue";

interface News {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const { news } = useNews();

const selectedNews = ref<News | null>(null);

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

const showDetails = (news: News) => {
  if (selectedNews.value?.id === news.id) {
    selectedNews.value = null;
  } else {
    selectedNews.value = news;
  }
};

const closeDetails = () => {
  selectedNews.value = null;
};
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

    <NewsCard
      v-for="item in filteredNews"
      :key="item.id"
      :news="item"
      @show-details="showDetails"
      :is-selected="selectedNews?.id === item.id"
    />

    <hr />

    <NewsDetails
      v-if="selectedNews"
      :news="selectedNews"
      @close-details="closeDetails"
    />
  </div>
</template>