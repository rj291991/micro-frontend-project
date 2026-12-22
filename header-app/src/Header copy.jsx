// import React, { useState, useEffect } from "react";

// function Header() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("Listener Registered");
//     const handleAddToCart = (event) => {
//       console.count("Event Received");
//       console.log(event.detail);
//       setCount((prev) => prev + 1);
//     };

//     window.addEventListener("cart:add", handleAddToCart);

//     return () => {
//       console.log("Listener Removed");
//       window.removeEventListener("cart:add", handleAddToCart);
//     };
//   }, []);
//   return <h1>Header | Cart: {count}</h1>;
// }

// export default Header;

export default function Header({count = 0}) {
  return (
    <>
      <h1>Header</h1>count:{count}
    </>
  );
}
