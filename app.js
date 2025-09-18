// src/App.jsx
import React from "react";
import ProductCard from "./ProductCard";

function App() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px" }}>
      <ProductCard name="Laptop" price={55000} inStock={true} />
      <ProductCard name="Headphones" price={2500} inStock={false} />
      <ProductCard name="Smartphone" price={30000} inStock={true} />
      <ProductCard name="Keyboard" price={1200} inStock={false} />
    </div>
  );
}

export default App;
