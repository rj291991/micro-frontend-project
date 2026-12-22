import React, { Suspense, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
const Header = React.lazy(() => import("header/Header"));
const Product = React.lazy(() => import("product/Product"));
const Cart = React.lazy(() => import("cart/Cart"));
const Checkout = React.lazy(() => import("checkout/Checkout"));

function App() {
  const [count, setCount] = useState(0);

  const handleAddToCart = () => {
    setCount((prev) => prev + 1);
  };
  return (
    <>
      <Suspense fallback={<h3>Loading Header...</h3>}>
        <Header />
      </Suspense>
      <Suspense fallback={<p>Loading Page...</p>}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/products" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute allowedRoles={["customer"]}>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;

//Lifting State Up is a React pattern where shared state is moved to the closest common parent component and passed down to child components through props.
