const products = require("./products.js");

const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Got the request");
});

app.get("/products", (req, res) => {
  res.send(products);
});
app.listen(PORT, () => {
  console.log("server is running on the port", PORT);
});
