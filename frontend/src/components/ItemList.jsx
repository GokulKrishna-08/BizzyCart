import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../CartContext.jsx";

export default function ItemList() {
  const [items, setItems] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get("http://localhost:5000/items")
      .then((res) => setItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="item-list">
      <h2>Available Products</h2>
      <div className="items">
        {items.map((item) => (
          <div key={item.id} className="item-card">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
