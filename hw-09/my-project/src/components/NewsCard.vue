<script setup lang="ts">
import { useRouter } from "vue-router";

interface News {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const props = defineProps<{
  news: News;
}>();

const router = useRouter();

const showDetails = () => {
  console.log("Переход на новость:", props.news.id);

  router.push(`/news/${props.news.id}`);
};


</script>

<template>
  <div class="news-card">
    <h3>{{ props.news.title }}</h3>

    <p>
      {{ props.news.body.slice(0, 80) }}...
    </p>

    <button @click="showDetails">
      Подробнее
    </button>
  </div>
</template>