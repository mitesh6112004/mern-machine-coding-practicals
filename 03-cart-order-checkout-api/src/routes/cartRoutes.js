import { Router } from "express";
import { addToCart, getCart } from "../controllers/cartController.js";

const router = Router();

router.post("/items",addToCart);

router.get("/:userId", getCart);

export default router; 