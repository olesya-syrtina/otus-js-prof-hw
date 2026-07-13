import { Link } from "react-router-dom";
import type { RootState } from "../store";
import { useSelector } from "react-redux";

const Home = () => {
    const selectedUserId = useSelector(
    (state: RootState) => state.user.selectedUserId
  );

  return (
    <div>
      <h1>Главная</h1>

      <nav>
        <Link to="/">Главная</Link>
        <br />
        <Link to="/about">О нас</Link>
        <br />
        <p>Выбранный пользователь: {selectedUserId}</p>
      </nav>
    </div>
  );
};

export default Home;