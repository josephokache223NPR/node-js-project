const express = require("express");
const router = express.Router();

let orders = [];
let orderId = 1;

// GET /api/orders — Get all orders
router.get("/", (req, res) => {
  res.json({ success: true, count: orders.length, orders });
});

// GET /api/orders/:id — Get one order
router.get("/:id", (req, res) => {
  const order = orders.find((o) => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }
  res.json({ success: true, order });
});

// POST /api/orders — Place a new order
// Body: { customerName, customerEmail, items: [{ productId, name, price, quantity }] }
router.post("/", (req, res) => {
  const { customerName, customerEmail, items } = req.body;

  if (!customerName || !customerEmail || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Please provide customerName, customerEmail, and a non-empty items array",
    });
  }

  for (const item of items) {
    if (!item.productId || !item.name || !item.price || !item.quantity) {
      return res.status(400).json({
        success: false,
        message: "Each item must have productId, name, price, and quantity",
      });
    }
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const newOrder = {
    id: orderId++,
    customerName,
    customerEmail,
    items,
    total: parseFloat(total.toFixed(2)),
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);
  res.status(201).json({ success: true, message: "Order placed successfully", order: newOrder });
});

// PUT /api/orders/:id/status — Update order status
router.put("/:id/status", (req, res) => {
  const order = orders.find((o) => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }

  const validStatuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
  const { status } = req.body;

  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Status must be one of: ${validStatuses.join(", ")}`,
    });
  }

  order.status = status;
  res.json({ success: true, message: "Order status updated", order });
});

// DELETE /api/orders/:id — Delete an order
router.delete("/:id", (req, res) => {
  const index = orders.findIndex((o) => o.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }
  const deleted = orders.splice(index, 1)[0];
  res.json({ success: true, message: "Order deleted", order: deleted });
});

module.exports = router;
