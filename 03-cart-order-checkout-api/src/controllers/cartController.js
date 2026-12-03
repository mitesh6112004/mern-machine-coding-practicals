import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId,
    );
    const totalQty =
      (existingItem ? existingItem.quantity : 0) + Number(quantity);

    if (totalQty > product.stock) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock} left in stock`,
      });
    }

    if (existingItem) {
      existingItem.quantity = totalQty;
    } else {
      cart.items.push({
        product: productId,
        quantity: totalQty,
      });
    }

    await cart.save();
    await cart.populate("items.product", "name price stock");

    return res.status(200).json({
      success: true,
      data: cart,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId }).populate(
      "items.product",
      "name price stock",
    );

    if (!cart) {
      return res.status(200).json({
        success: true,
        data: { items: [], totalAmount: 0 },
      });
    }

    const totalAmount = cart.items.reduce((sum, item) => {
      if (!item.product) return sum;
      return sum + item.product.price * item.quantity;
    }, 0);

    return res.status(200).json({
      success: true,
      data: {
        userId: cart.userId,
        items: cart.items,
        totalAmount,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};