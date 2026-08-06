import { ref, onMounted } from "vue";

interface News {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export function useNews() {
    const news = ref<News[]>([]);
    
    const fetchNews = async () => {

        const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
        );

        const data = await response.json();

        news.value = data;
    }

    onMounted(() => {
        fetchNews();
     });

    return {
        news,
    };

}