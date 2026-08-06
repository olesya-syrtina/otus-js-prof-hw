<script setup lang="ts">

interface News {
  userId: number;
  id: number;
  title: string;
  body: string;
}

defineProps<{
  news: News;
}>();

</script>

<template>
  <div class="news-details">
    <h2>{{ news.title }}</h2>

    <p>{{ news.body }}</p>

  </div>
</template>

<style scoped>
.news-details {
  padding: 20px;
  margin: 20px 0;
  color: #1d1f2e;
  background-color: #fff;
  border: 1px solid #2eb4c0;
}

.news-details h2 {
  margin-bottom: 15px;
  color: #0929c9;
}

.news-details p {
  line-height: 1.6;
  color: #000;
}

.news-details .meta {
  margin-top: 15px;
  font-size: 14px;
  color: #555;
}
</style>