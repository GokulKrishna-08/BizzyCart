import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext.jsx";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <h1>BizzyCart</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/checkout">Checkout ({cart.length})</Link></li>
        <li><Link to="/update-customer">Update Profile</Link></li>
      </ul>
    </nav>
  );
}
