const express = require("express");
const app = express();

// Middleware: lets Express read JSON from request bodies
app.use(express.json());

// Routes
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const orderRoutes = require("./routes/orders");

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

// Home route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to QuickMart API 🛍️", status: "running" });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`QuickMart API is running on http://localhost:${PORT}`);
});
