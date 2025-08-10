import React from "react";
import { useCart } from "../CartContext.jsx";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, clearCart } = useCart();

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ₹{item.price}
              </li>
            ))}
          </ul>
          <h3>
            Total: ₹{cart.reduce((sum, item) => sum + item.price, 0)}
          </h3>
          <button onClick={clearCart}>Clear Cart</button>
          <Link to="/checkout">
            <button>Proceed to Checkout</button>
          </Link>
        </>
      )}
    </div>
  );
}
