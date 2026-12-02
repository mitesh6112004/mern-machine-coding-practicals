import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const  addToCart = async (req,res) => {
        try {
          const {userId, productId, quantity = 1} = req.body;

          const product = await Product.findById(productId);

          if(!product){
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
          }

          let cart = await Cart.findOne({userId});

          if(!cart){
            cart = new Cart({userId, items: []});
          }

          const existingItem = cart.items.find((item) => item.product.toString() === productId);
          const totalQty = (existingItem ? existingItem.quantity: 0) + Number(quantity);

          if(totalQty > product.stock) {
            return res.status(400).json({
                success: false, 
                message: `Only ${product.stock} left in stock`
            });
          }

          if(existingItem){
            existingItem.quantity = totalQty;
          } else {
            cart.items.push({
                product: productId,
                quantity: totalQty
            });
          }

          await cart.save();
          await cart.populate("items.product","name price stock");

          return res.status(200).json({
            success: true, 
            data: cart
          });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
}