const pool = require("../config/dbConfig");

// Get all items
const getItems = async () => {
  const result = await pool.query("SELECT * FROM items");
  return result.rows;
};

// Get all customers
const getCustomers = async () => {
  const result = await pool.query("SELECT * FROM customers");
  return result.rows;
};

// Add new customer
const addCustomer = async (name, email, phone, password) => {
  const result = await pool.query(
    "INSERT INTO customers (name, email, phone, password) VALUES ($1, $2, $3, $4) RETURNING *",
    [name, email, phone, password]
  );
  return result.rows[0];
};

// Update customer by ID
const updateCustomer = async (id, name, email, phone) => {
  const result = await pool.query(
    "UPDATE customers SET name=$1, email=$2, phone=$3 WHERE id=$4 RETURNING *",
    [name, email, phone, id]
  );
  return result.rows[0];
};

module.exports = {
  getItems,
  getCustomers,
  addCustomer,
  updateCustomer
};
