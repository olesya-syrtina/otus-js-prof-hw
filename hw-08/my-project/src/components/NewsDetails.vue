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

const emit = defineEmits<{
  (e: 'close-details'): void;
}>();

const closeDetails = () => {
  emit('close-details');
};

</script>

<template>
  <div class="news-details">
    <h2>{{ news.title }}</h2>
    <p>{{ news.body }}</p>
    <p class="meta">Автор: {{ news.userId }}</p>
    <button @click="closeDetails">Закрыть</button>
  </div>
</template>