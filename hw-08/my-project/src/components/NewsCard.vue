<script setup lang="ts">
interface News {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const props = defineProps<{
  news: News;
  isSelected: boolean;
}>();

const emit = defineEmits<{
  (e: "show-details", news: News): void;
}>();

</script>

<template>
  <div class="news-card">
    <h3>{{ props.news.title }}</h3>

    <p>
      {{
        props.isSelected
          ? props.news.body
          : props.news.body.slice(0, 80) + "..."
      }}
    </p>

    <button @click="emit('show-details', props.news)">
      {{ props.isSelected ? "Скрыть" : "Подробнее" }}
    </button>

    <hr />
  </div>
</template>

<style scoped>

.news-card {
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 8px;
}

.news-card button {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.news-card button:hover {
  background-color: #45a049;
}
</style>