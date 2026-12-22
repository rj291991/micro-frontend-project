import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { resetCart } from "host/cartSlice";

export default function Checkout() {
  const count = useSelector((state) => state.cart.count);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handlePlaceOrder = () => {
    if (count == 0) {
      return;
    }
    dispatch(resetCart());
    alert("Order placed successfully!");
    navigate("/products");
  };
  return (
    <div>
      <h2>Checkout Application</h2>
      <p>Total Items: {count}</p>

      <button onClick={handlePlaceOrder}>Place Order</button>
    </div>
  );
}
