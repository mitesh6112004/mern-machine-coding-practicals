import { Router } from "express";
import { addToCart, getCart, updateCartItem } from "../controllers/cartController.js";

const router = Router();

router.post("/items",addToCart);

router.get("/:userId", getCart);

router.patch("/:userId/items/:productId", updateCartItem);

router.delete("/:userId/items/:productId", removeCartItem);

export default router; 