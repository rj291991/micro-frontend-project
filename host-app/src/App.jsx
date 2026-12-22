import React, { Suspense, useState } from "react";

const Header = React.lazy(() => import("header/Header"));
const Product = React.lazy(() => import("product/Product"));

function App() {
  const [count, setCount] = useState(0);

  const handleAddToCart = () => {
    setCount((prev) => prev + 1);
  };
  return (
    <>
      <Suspense fallback={<h3>Loading Header...</h3>}>
        <Header count={count} />
      </Suspense>

      <Suspense fallback={<h3>Loading Product...</h3>}>
        <Product onAddToCart={handleAddToCart} />
      </Suspense>

      <main style={{ padding: "30px" }}>
        <h1>Welcome to E-commerce</h1>
      </main>
    </>
  );
}

export default App;
