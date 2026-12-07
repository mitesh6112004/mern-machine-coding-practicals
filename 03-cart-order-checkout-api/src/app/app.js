import express from "express";
import Product from "../models/Product.js";
import cartRoutes from "../routes/cartRoutes.js";
import orderRoutes from "../routes/orderRoutes.js"

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res
    .status(200)
    .json({ success: true, message: "Cart & Order API is running" });
});

app.get("/api/products", async (req, res) => {
  const products = await Product.find().lean();
  res.status(200).json({
    success: true,
    data: products,
  });
});

app.use("/api/cart", cartRoutes);

app.use("/api/orders", orderRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

export default app;
