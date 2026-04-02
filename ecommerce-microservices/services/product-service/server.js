const express = require("express");
const app = express();
app.use(express.json());

let products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 }
];

app.get("/products", (req, res) => res.json(products));

app.post("/products", (req, res) => {
  const product = { id: products.length + 1, ...req.body };
  products.push(product);
  res.status(201).json(product);
});

app.listen(3001, () => console.log("Product service running"));
