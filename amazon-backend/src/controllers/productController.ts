import Product from "../models/productModel";
import { Request, Response } from "express";
import mongoose from "mongoose";
export const createProduct = async (req:Request,res:Response)=>{
    try{
        const addProduct = new Product({
     name:req.body.name,
     price:req.body.price,
     description:req.body.description,
     category:req.body.category,
     image:req.body.image
        });
        await addProduct.save();
        res.json(addProduct);
    }catch(error){
        console.error(error);
        res.status(404).json({message:"Error inserting user data"})
    }
};
export const getAllProduct = async(req:Request,res:Response)=>{
    try{
        const getProduct = await Product.find();
        res.json(getProduct);
    }catch(error){
     console.error(error);
    res.status(400).json({message:"product data not found"})}
    }
;
export const getOneProduct = async (req:Request,res:Response)=>{
    try{
        const _id = req.params.id;
    const getOneProduct = await Product.findById(_id);
    if(!getOneProduct){
     return res.status(400).json({message:`product not found with this ${_id}`})
    }
    res.json(getOneProduct);
    }catch(error){
    console.error(error);
    res.status(400).json({message:"product not found"})}
};
export const updateProduct = async (req:Request,res:Response)=>{
   try{
    const _id = req.params.id;
    const updateOneProduct = await Product.findByIdAndUpdate(_id,req.body,{new:true});
    if(!updateOneProduct){
   return res.status(404).json({message:`their is no user with this id ${_id}`});
    }
    res.json(updateOneProduct);
   }catch(error){
       res.status(400).json({message:"Error updating user data"}) 
    }
};
export const deleteProduct = async(req:Request,res:Response)=>{
    try {
    const _id = req.params.id;
    const removeProduct = await Product.findByIdAndDelete(_id);
    if(!removeProduct){
      return   res.status(500).json({message:`their is no product with this id ${_id}`});
    };
    res.json({message:"Product delted"})
    } catch (error) {
  res.status(404).json({message:"Error deleting user data"});
    }
}