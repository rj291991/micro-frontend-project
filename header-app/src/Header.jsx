import { useSelector, useDispatch } from "react-redux";
import { NavLink,useNavigate } from "react-router-dom";
import { logout } from "host/authSlice";
import styles from "./Header.module.css";

export default function Header() {
  const count = useSelector((state) => state.cart.count);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header>
      <h2>Header Application</h2>
      <nav style={{ display: "flex", gap: "20px" }}>
        {isAuthenticated ? (
          <>
            <span>Welcome, {user.name}</span>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Product</NavLink>
            <NavLink to="/cart">Cart Count: {count}</NavLink>
            <NavLink to="/checkout">Checkout</NavLink>
            <button className={styles.button} onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </nav>
    </header>
  );
}
