import { ref, onMounted } from "vue";

interface News {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const news = ref<News[]>([]);
const isLoaded = ref(false);

export function useNews() {
  const fetchNews = async () => {
    if (isLoaded.value) return;

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      if (!response.ok) {
        throw new Error("Ошибка загрузки новостей");
      }

      news.value = await response.json();
      isLoaded.value = true;
    } catch (error) {
      console.error(error);
    }
  };

  onMounted(() => {
    fetchNews();
  });

  return {
    news,
    fetchNews,
  };
}