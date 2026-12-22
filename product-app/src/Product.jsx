export default function Product({ onAddToCart }) {
  return (
    <div>
      <h2>Laptop</h2>
      <button onClick={() => onAddToCart?.()}>add to cart</button>
    </div>
  );
}
