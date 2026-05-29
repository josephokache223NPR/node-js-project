const express = require("express");
const router = express.Router();

// -------------------------------------------------------
// In-memory "database" — different product catalog
// -------------------------------------------------------
let products = [
  { id: 1, name: "Gaming Chair", price: 149.99, category: "Furniture", stock: 10 },
  { id: 2, name: "Mechanical Keyboard", price: 79.99, category: "Electronics", stock: 25 },
  { id: 3, name: "Desk Lamp", price: 24.99, category: "Home Office", stock: 40 },
];

let nextId = 4;

// GET /api/products — Get all products
router.get("/", (req, res) => {
  res.json({ success: true, count: products.length, products });
});

// GET /api/products/:id — Get one product
router.get("/:id", (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }
  res.json({ success: true, product });
});

// POST /api/products — Create a product
// Body: { name, price, category, stock }
router.post("/", (req, res) => {
  const { name, price, category, stock } = req.body;

  if (!name || !price || !category || stock === undefined) {
    return res.status(400).json({
      success: false,
      message: "Please provide name, price, category, and stock",
    });
  }

  const newProduct = {
    id: nextId++,
    name,
    price: parseFloat(price),
    category,
    stock: parseInt(stock),
  };

  products.push(newProduct);
  res.status(201).json({ success: true, message: "Product created", product: newProduct });
});

// PUT /api/products/:id — Update a product
router.put("/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }
  products[index] = { ...products[index], ...req.body, id: products[index].id };
  res.json({ success: true, message: "Product updated", product: products[index] });
});

// DELETE /api/products/:id — Delete a product
router.delete("/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }
  const deleted = products.splice(index, 1)[0];
  res.json({ success: true, message: "Product deleted", product: deleted });
});

module.exports = router;
