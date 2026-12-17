import express from "express";
import { products } from "./data.js";

const app = express();

const parsePrice = (value) => {
  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? price : null;
};

app.get("/api/products", (req, res) => {
  const { search } = req.query;
  const minimumPrice = parsePrice(req.query.minPrice);
  const maximumPrice = parsePrice(req.query.maxPrice);

  if (search !== undefined && typeof search !== "string") {
    return res.status(400).json({ message: "Search must be a string" });
  }

  if (minimumPrice === null || maximumPrice === null) {
    return res
      .status(400)
      .json({ message: "Price filters must be non-negative numbers" });
  }

  if (
    minimumPrice !== undefined &&
    maximumPrice !== undefined &&
    minimumPrice > maximumPrice
  ) {
    return res
      .status(400)
      .json({ message: "Minimum price cannot exceed maximum price" });
  }

  const normalizedSearch =
    typeof search === "string" ? search.trim().toLowerCase() : "";
  const filteredProducts = products.filter(
    ({ name, price }) =>
      (!normalizedSearch || name.toLowerCase().includes(normalizedSearch)) &&
      (minimumPrice === undefined || price >= minimumPrice) &&
      (maximumPrice === undefined || price <= maximumPrice),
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