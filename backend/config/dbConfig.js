// config/dbConfig.js
const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",      // your PostgreSQL username
  host: "localhost",
  database: "online_business", // your database name
  password: "Sravanthi1234@",   // your PostgreSQL password
  port: 5432
});

module.exports = pool;
