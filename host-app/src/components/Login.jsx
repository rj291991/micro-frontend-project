import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { login as loginAction } from "../store/authslice";

export default function login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = () => {
    dispatch(
      loginAction({
        id: 1,
        name: "Ravi",
        role: "customer",
      }),
    );

    navigate(location.state?.from || "/products", { replace: true });
  };

  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
