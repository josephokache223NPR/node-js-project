const express = require("express");
const router = express.Router();

let cart = [];
let cartItemId = 1;

// GET /api/cart — View cart
router.get("/", (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.json({
    success: true,
    itemCount: cart.length,
    total: parseFloat(total.toFixed(2)),
    cart,
  });
});

// POST /api/cart — Add item to cart
// Body: { productId, name, price, quantity }
router.post("/", (req, res) => {
  const { productId, name, price, quantity } = req.body;

  if (!productId || !name || !price || !quantity) {
    return res.status(400).json({
      success: false,
      message: "Please provide productId, name, price, and quantity",
    });
  }

  const qty = parseInt(quantity);
  if (qty < 1) {
    return res.status(400).json({ success: false, message: "Quantity must be at least 1" });
  }

  const existingItem = cart.find((item) => item.productId === parseInt(productId));
  if (existingItem) {
    existingItem.quantity += qty;
    return res.json({ success: true, message: "Cart item quantity updated", item: existingItem });
  }

  const newItem = {
    cartItemId: cartItemId++,
    productId: parseInt(productId),
    name,
    price: parseFloat(price),
    quantity: qty,
  };

  cart.push(newItem);
  res.status(201).json({ success: true, message: "Item added to cart", item: newItem });
});

// PUT /api/cart/:cartItemId — Update quantity
router.put("/:cartItemId", (req, res) => {
  const item = cart.find((i) => i.cartItemId === parseInt(req.params.cartItemId));
  if (!item) {
    return res.status(404).json({ success: false, message: "Cart item not found" });
  }
  const qty = parseInt(req.body.quantity);
  if (!qty || qty < 1) {
    return res.status(400).json({ success: false, message: "Quantity must be at least 1" });
  }
  item.quantity = qty;
  res.json({ success: true, message: "Cart item updated", item });
});

// DELETE /api/cart/:cartItemId — Remove one item
router.delete("/:cartItemId", (req, res) => {
  const index = cart.findIndex((i) => i.cartItemId === parseInt(req.params.cartItemId));
  if (index === -1) {
    return res.status(404).json({ success: false, message: "Cart item not found" });
  }
  const removed = cart.splice(index, 1)[0];
  res.json({ success: true, message: "Item removed from cart", item: removed });
});

// DELETE /api/cart — Clear entire cart
router.delete("/", (req, res) => {
  cart = [];
  res.json({ success: true, message: "Cart cleared" });
});

module.exports = router;
