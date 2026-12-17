import express from "express";
import { products } from "./data.js";

const app = express();

app.get("/api/products", (req, res) => {
  const sortedProducts = products.map(
    ({ description, reviews, ...product }) => product,
  );
  res.status(200).json({ count: sortedProducts.length, data: sortedProducts });
});

app.listen(4444, () => console.log("prg4 is running on port 4444"));