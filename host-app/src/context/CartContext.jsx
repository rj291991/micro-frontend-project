
import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [count, setCount] = useState(0);

  const addToCart = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <CartContext.Provider value={{ count, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

// Benefits
// - No props drilling.
// - Centralized state management.
// - Multiple MFEs mein synchronized state.
// - Intermediate components ko unnecessary props pass nahi karne padte.
// - Authentication, theme, language aur cart state share karne mein useful.