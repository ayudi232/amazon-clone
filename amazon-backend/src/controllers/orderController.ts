import { request, Request,Response } from "express"
import Cart from "../models/cartModel";
import Order from "../models/orderModel";
export const  order = async(req:Request,res:Response)=>{
try {
    const userId = req.user._id;
    const cart = await Cart.findOne({user:userId}).populate("products.product");
    if(!cart || cart.products.length === 0){
     return res.status(404).json({ message: "Cart is empty" });
    };
    let totalPrice = 0;
    cart.products.forEach((i:any)=>{ totalPrice += i.quantity * i.product.price});
   const products = cart.products.map((i:any)=>({
   product: i.product._id,
   name: i.product.name,
   description: i.product.description,
   quantity: i.quantity,
   price:i.product.price,
   image:i.product.image,
   itemTotalPrice: i.quantity * i.product.price
}));
const order = await Order.create({
  user: userId,
  products: products,
  totalPrice,
});
    cart.products = [];
    await cart.save();
    res.json({
  message: "Order created successfully",
  order,
});
    
} catch (error) {
  res.status(500).json({message: "Error creating order",});
}
};
export const getUserOrder = async (req:Request,res:Response)=>{
try {
  const userId = req.user._id;
  const order = await Order.find({user:userId}).populate("products.product");
  if (!order) {
  return res.status(404).json({
    message: "Order not found"
  });
}
  res.json(order)
} catch (error) {
  res.status(500).json({message: "Error getting orders",});
}
};
export const getOneOrder = async (req:Request,res:Response)=>{
  try {
    const { id }  = req.params;
    const order = await Order.findById(id).populate("products.product");
    if (!order) {
  return res.status(404).json({
    message: "Order not found"
  });
}
    res.json(order)
  } catch (error) {
     res.status(500).json({message: "Error getting orders",});
  }
};
export const allOrders = async (req:Request,res:Response)=>{
  try {
    const query: any = {};
    const {status} = req.query;
      if(typeof status === "string" && status.trim() !== ""){
      query.status = status
    }
    const orders = await Order.find(query).populate("user").populate("products.product");
  
    if (!orders) {
  return res.status(404).json({
    message: "Order not found"
  });
}
    res.json(orders);
  } catch (error) {
    res.status(500).json({message: "Error getting orders"});
  }
};
export const getSingleOrder = async(req:Request,res:Response)=>{
try {
  const { id } = req.params;
  const order = await Order.findById(id).populate("user").populate("products.product");
  if (!order) {
  return res.status(404).json({
    message: "Order not found"
  });
}
  res.json(order);
} catch (error) {
  res.status(500).json({message: "Error getting orders"});
}
};
export const updateStatus = async(req:Request,res:Response)=>{
  try {
    const { id } = req.params;
    const {status} = req.body;
    const order = await Order.findByIdAndUpdate(id,{status},{new:true});
    if(!order){
      return res.status(404).json({message:"Order not found!"})
    }
    res.json(order)
  } catch (error) {
    res.status(500).json({message:"Error updating order"})
  }
}