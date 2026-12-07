import express from "express";
import {
  checkoutOrder,
  getUserOrders,
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/checkout", checkoutOrder);
router.get("/:userId", getUserOrders);

export default router;

