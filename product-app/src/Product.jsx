import { useCart } from "host/CartContext";

export default function Product() {
  const { addToCart } = useCart();
  return (
    <div>
      <h2>Laptop</h2>
      <button onClick={addToCart}>add to cart</button>
    </div>
  );
}
