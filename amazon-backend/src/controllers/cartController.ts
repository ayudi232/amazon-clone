import { Request, Response } from "express";
import Cart from "../models/cartModel";
export const addToCart = async (req:Request,res:Response)=>{
    try {
        const userId = req.user._id;
        const {productId} = req.body;
        let cart = await Cart.findOne({user:userId});
        if(!cart){
            cart = new Cart({
                user:userId,
                products:[{product: productId}]
            });
        }else{
        const existingProduct = cart.products.find( (item) => item.product.toString() === productId );
        if(existingProduct){
         existingProduct.quantity += 1;
        }else{
       cart.products.push({ product: productId, quantity: 1 });
        }
        };
        await cart.save();
        res.json({ message: "Product added to cart", cart });
    } catch (error) {
     res.status(500).json({ message: "Error adding to cart" });
    }
};
export const getCart = async (req:Request,res:Response)=>{
try{
    const userId = req.user._id;
    const cart = await Cart.findOne({user:userId}).populate("products.product");
   if (!cart) {
  return res.status(200).json({
    products: []
  });
}
    res.json(cart)
}catch(error){
     res.status(500).json({ message: "Error getting cart" });
}
};
export const removeProduct = async (req:Request,res:Response)=>{
    try {
     const userId = req.user._id;
     const {productId} = req.params;
     const cart = await Cart.findOne({user:userId});
     if (!cart) {
  return res.status(404).json({ message: "Cart not found" });
};
    const item = cart.products.find((i)=> i.product.toString() === productId);
    if(!item){
       return res.status(404).json({ message: "Product not in cart" });
    };
    if(item.quantity > 1){
        item.quantity -= 1
    }else{
     cart.products = cart.products.filter((i)=> i.product.toString() !== productId)
    };
 
     await cart.save();
    res.json({ message: "Cart updated", cart });
    } catch (error) {
     res.status(500).json({ message: "Error removing product" });
    }
};
export const increaseQuantity = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const item = cart.products.find(
      (p) => p.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart",
      });
    }

    item.quantity += 1;

    await cart.save();

    res.json({
      message: "Quantity increased",
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};
export const decreaseQuantity = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const itemIndex = cart.products.findIndex(
      (p) => p.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    if (cart.products[itemIndex].quantity === 1) {
      cart.products.splice(itemIndex, 1);
    } else {
      cart.products[itemIndex].quantity -= 1;
    }

    await cart.save();

    res.json({
      message: "Quantity decreased",
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};