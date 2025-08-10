// backend/server.js
const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const customerRoutes = require('./routes/customer');
const itemRoutes = require('./routes/items');
const cartRoutes = require('./routes/cart');

app.use(customerRoutes);
app.use(itemRoutes);
app.use(cartRoutes);

// Root route for testing
app.get('/', (req, res) => {
  res.send(`
    ✅ Backend API is running!<br>
    Available Endpoints:<br>
    GET /items - Get all items<br>
    GET /hot-deals - Get top 5 cheapest items<br>
    POST /cart - Add item to cart<br>
    GET /cart - View cart<br>
    DELETE /cart/:id - Remove item from cart<br>
    POST /signup - Customer signup<br>
    POST /login - Customer login<br>
    PUT /customer/:id - Update customer<br>
    POST /order - Place order
  `);
});

// Orders endpoint
app.post('/order', async (req, res) => {
  const { customerId, cart } = req.body;

  if (!cart || cart.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  try {
    const orderResult = await pool.query(
      `INSERT INTO orders (customer_id, order_date) VALUES ($1, NOW()) RETURNING id`,
      [customerId]
    );
    const orderId = orderResult.rows[0].id;

    for (const item of cart) {
      await pool.query(
        `INSERT INTO order_items (order_id, item_id, quantity) VALUES ($1, $2, $3)`,
        [orderId, item.id, item.quantity || 1]
      );
    }

    res.json({ message: 'Order placed successfully', orderId });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Order failed' });
  }
});

// Start server
app.listen(5000, () => {
  console.log('✅ Backend running at http://localhost:5000');
});
