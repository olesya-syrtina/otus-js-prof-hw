import PostPage from "./components/PostPage";
import Users from "./components/Users";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {

  const [showPosts, setShowPosts] = useLocalStorage('showPosts', false);

  return (
    <>
    <Users />
    <hr />
    <button onClick={() => setShowPosts(prev => !prev)}>
      {showPosts ? 'Hide Posts' : 'Show Posts'}
    </button>
    {showPosts && <PostPage/>}
    </>
  )

}

export default App;
