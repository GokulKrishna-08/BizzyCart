import React, { useState } from "react";
import axios from "axios";

export default function CustomerUpdate() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    axios.put("http://localhost:5000/customers/1", form)
      .then(() => alert("Customer updated successfully!"))
      .catch((err) => console.error(err));
  };

  return (
    <div className="customer-update">
      <h2>Update Customer Info</h2>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Phone"
      />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
