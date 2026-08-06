<script setup lang="ts">
interface News {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const route = useRoute();

const { data: news, error } = await useAsyncData(
  `news-${route.params.id}`,
  () =>
    $fetch<News>(
      `https://jsonplaceholder.typicode.com/posts/${route.params.id}`
    )
);
</script>

<template>
  <div v-if="news">
    <NuxtLink to="/news">
      ← Назад к списку
    </NuxtLink>

    <h1>{{ news.title }}</h1>

    <p>{{ news.body }}</p>
  </div>

  <p v-else-if="error">
    Не удалось загрузить новость.
  </p>

  <p v-else>
    Загрузка...
  </p>
</template>