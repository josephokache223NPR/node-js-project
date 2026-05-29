# QuickMart API 🛍️

A beginner-friendly e-commerce REST API built with Node.js and Express.

**Author:** Joseph Okache  
**Matric:** 24/SCI01/143  
**Course:** Computer Science 200L — API Project

---

## 🚀 Getting Started

```bash
npm install
npm start
```

Server runs on **http://localhost:3000**

---

## 📦 Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get one product |
| POST | /api/products | Create a product |
| PUT | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |

### Create Product Body
```json
{
  "name": "Monitor Stand",
  "price": 34.99,
  "category": "Home Office",
  "stock": 60
}
```

---

## 🛒 Cart

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/cart | View cart |
| POST | /api/cart | Add item |
| PUT | /api/cart/:cartItemId | Update quantity |
| DELETE | /api/cart/:cartItemId | Remove item |
| DELETE | /api/cart | Clear cart |

### Add to Cart Body
```json
{
  "productId": 1,
  "name": "Gaming Chair",
  "price": 149.99,
  "quantity": 1
}
```

---

## 📋 Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/orders | Get all orders |
| GET | /api/orders/:id | Get one order |
| POST | /api/orders | Place an order |
| PUT | /api/orders/:id/status | Update status |
| DELETE | /api/orders/:id | Delete an order |

### Place Order Body
```json
{
  "customerName": "Joseph Okache",
  "customerEmail": "joseph@example.com",
  "items": [
    {
      "productId": 2,
      "name": "Mechanical Keyboard",
      "price": 79.99,
      "quantity": 1
    }
  ]
}
```

---

## 🗂️ Project Structure

```
quickmart-api/
├── index.js
├── package.json
├── README.md
└── routes/
    ├── products.js
    ├── cart.js
    └── orders.js
```

## 🛠️ Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Storage:** In-memory (arrays)
- **Testing:** Postman
