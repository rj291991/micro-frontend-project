import React, { Suspense, useState } from "react";

const Header = React.lazy(() => import("header/Header"));
const Product = React.lazy(() => import("product/Product"));
const Cart = React.lazy(() => import("cart/Cart"));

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

      <Suspense fallback={<h3>Loading Product...</h3>}>
        <Product />
      </Suspense>
      <Suspense fallback={<h3>Loading Cart...</h3>}>
        <Cart />
      </Suspense>

      <main style={{ padding: "30px" }}>
        <h1>Welcome to E-commerce</h1>
      </main>
    </>
  );
}

export default App;

//Lifting State Up is a React pattern where shared state is moved to the closest common parent component and passed down to child components through props.
