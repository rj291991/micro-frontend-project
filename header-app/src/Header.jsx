import { useSelector } from "react-redux";

export default function Header() {
  const count = useSelector((state) => {
    console.log("state.cart", state);
    return state.cart.count;
  });
  return (
    <header>
      <h2>Header Application</h2>
      <p>Cart Count: {count}</p>
    </header>
  );
}
