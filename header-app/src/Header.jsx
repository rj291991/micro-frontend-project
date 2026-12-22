import { useCart } from "host/CartContext";

export default function Header() {
  const { count } = useCart();

  return <>Header | Cart : {count}</>;
}
