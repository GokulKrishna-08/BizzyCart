import React from "react";
import { useCart } from "../CartContext.jsx";

export default function Checkout() {
  const { cart, removeFromCart, clearCart, getTotal } = useCart();

  const handleCheckout = () => {
    alert("Thank you for your purchase!");
    clearCart();
  };

  if (cart.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Your cart is empty</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>
      <ul>
        {cart.map((item) => (
          <li key={item.id} style={{ marginBottom: "10px" }}>
            <strong>{item.name}</strong> - ₹{item.price} x {item.quantity}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <h3>Total: ₹{getTotal()}</h3>
      <button onClick={handleCheckout}>Place Order</button>
    </div>
  );
}
