<script setup lang="ts">
interface News {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const { data: news } = await useAsyncData(
  "news-list",
  () =>
    $fetch<News[]>(
      "https://jsonplaceholder.typicode.com/posts"
    )
);
</script>

<template>
  <div>
    <h1>Новости</h1>

    <div
      v-for="item in news"
      :key="item.id"
      class="card"
    >
      <h3>{{ item.title }}</h3>

      <NuxtLink :to="`/news/${item.id}`">
        Подробнее
      </NuxtLink>
    </div>
  </div>
</template>