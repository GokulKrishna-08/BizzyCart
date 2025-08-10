import React, { useState } from 'react';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  const handleSignup = async () => {
    const res = await fetch('http://localhost:5000/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    alert(data.message || data.error);
  };

  return (
    <div className="p-4 max-w-sm mx-auto">
      <h2 className="text-lg font-bold mb-4">Signup</h2>
      <input className="border p-2 w-full mb-2" placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input className="border p-2 w-full mb-2" placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input className="border p-2 w-full mb-2" placeholder="Phone" onChange={e => setForm({ ...form, phone: e.target.value })} />
      <input type="password" className="border p-2 w-full mb-2" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={handleSignup}>
        Signup
      </button>
    </div>
  );
}
