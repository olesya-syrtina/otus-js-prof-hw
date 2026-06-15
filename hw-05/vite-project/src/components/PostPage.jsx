import { useFetch } from "../hooks/useFetch.jsx";

function PostPage () {

     const {data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');


    return (
        <div>
            <h1>Posts</h1>
            {loading && <p>Loading...</p>}
            {error && <p>Не удалось загрузить посты</p>}
            <ul>
                {posts.map((post) => (<li key={post.id}>{post.title}</li>))}
            </ul>

        </div>
    );
}; 

export default PostPage;