import express from "express";
import { products } from "./data.js";

const app = express();

app.get("/api/products", (req, res) => {
  const { search } = req.query;

  if (search !== undefined && typeof search !== "string") {
    return res.status(400).json({ message: "Search must be a string" });
  }

  const normalizedSearch =
    typeof search === "string" ? search.trim().toLowerCase() : "";
  const filteredProducts = products.filter(
    ({ name }) =>
      !normalizedSearch || name.toLowerCase().includes(normalizedSearch),
  );
  const sortedProducts = filteredProducts.map(
    ({ description, reviews, ...product }) => product,
  );
  res.status(200).json({ count: sortedProducts.length, data: sortedProducts });
});

app.get("/api/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find(({ id }) => id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.status(200).json({ data: product });
});

app.listen(4444, () => console.log("prg4 is running on port 4444"));