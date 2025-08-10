import React from "react";
import { useCart } from "../CartContext";

export default function ProductList({ items }) {
  const { addToCart } = useCart();

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Products</h2>
      {items.map((p) => (
        <div key={p.id} style={{ marginBottom: "1rem" }}>
          {p.name} - ₹{p.price}
          <button onClick={() => addToCart(p.id)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
