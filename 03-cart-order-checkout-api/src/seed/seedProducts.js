import config from "../config/config.js";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";

const sampleProducts = [
  { name: "Mechanical Keyboard", price: 4500, stock: 5 },
  { name: "Wireless Gaming Mouse", price: 2500, stock: 10 },
  { name: "USB-C Hub Adapter", price: 1800, stock: 2 },
  { name: "27-inch 4K Monitor", price: 28000, stock: 3 },
];

const seed = async () => {
    try {
        await connectDB();
        await Product.deleteMany();
        const created = await Product.insertMany(sampleProducts);
         console.log("Seeded Products:", created);
         process.exit(0);
    } catch (error) {
         console.error("Seed Error:", error.message);
         process.exit(1);
    }
}

seed();