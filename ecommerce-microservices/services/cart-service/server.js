const express = require("express");
const app = express();
app.use(express.json());

let carts = [];

app.get("/cart", (req, res) => res.json(carts));

app.post("/cart", (req, res) => {
  const cart = { id: carts.length + 1, ...req.body };
  carts.push(cart);
  res.status(201).json(cart);
});

app.listen(3003, () => console.log("Cart service running"));
