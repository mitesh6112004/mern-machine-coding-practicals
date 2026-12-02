import express from "express";
import Product from "../models/Product.js";
import cartRoutes from "../routes/cartRoutes.js";

const app = express();

app.use(express.json());

app.get("/api/products", async(req,res)=>{
    const products = await Product.find().lean();
    res.status(200).json({
        success: true,
        data: products
    })
})

app.use("/api/cart", cartRoutes);

export default app;