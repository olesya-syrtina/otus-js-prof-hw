import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { setSelectedUser } from "../slices/userSlice";
import { Link } from "react-router-dom";

const User = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    if (id) {
      dispatch(setSelectedUser(id));
    }
  }, [id, dispatch]);


  return (
    <div>
      <h1>Пользователь</h1>
      <p>Пользователь: {id}</p>

      <Link to="/">На главную</Link>
    </div>
  );
};

export default User;