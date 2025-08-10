import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Checkout from "./components/Checkout.jsx";
import CustomerUpdate from "./components/CustomerUpdate.jsx";
import { CartProvider } from "./CartContext.jsx";

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/update-customer" element={<CustomerUpdate />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </CartProvider>
  );
}
