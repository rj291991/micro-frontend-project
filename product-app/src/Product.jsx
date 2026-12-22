import { useDispatch } from "react-redux";
import { addToCart, removeToCart } from "host/cartSlice";
import styles from "./Product.module.css";

export default function Product() {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Product Application</h2>
      <button className={styles.button} onClick={() => dispatch(addToCart())}>
        Add to Cart
      </button>

      <button onClick={() => dispatch(removeToCart())}>remove Cart</button>
    </div>
  );
}
