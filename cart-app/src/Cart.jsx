import { useSelector } from "react-redux";

export default function Cart() {
  const count = useSelector((state) => {
    return state.cart.count;
  });

  return (
    <div>
      <h2>Cart Application</h2>
      <p>Total Items: {count}</p>

      {count === 0 && <p>Your cart is empty</p>}
    </div>
  );
}
