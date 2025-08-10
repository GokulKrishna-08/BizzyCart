import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../CartContext.jsx';
import { BASE_URL } from '../config.js';

export default function HotDeals() {
  const { addToCart } = useCart();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchItems = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/items`);
        if (mounted) setItems(res.data || []);
      } catch (err) {
        console.error('Error fetching items, using fallback:', err);
        if (mounted) {
          setItems([
            { id: 1, name: 'Demo Mug', price: 199 },
            { id: 2, name: 'Demo T-Shirt', price: 499 }
          ]);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchItems();
    return () => (mounted = false);
  }, []);

  if (loading) return <p>Loading hot deals...</p>;

  return (
    <section>
      <h2>🔥 Hot Deals</h2>
      <div className="grid">
        {items.length === 0 ? (
          <p>No deals available.</p>
        ) : (
          items.map((item) => (
            <article className="card" key={item.id}>
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <button onClick={() => addToCart(item.id)}>Add to Cart</button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}