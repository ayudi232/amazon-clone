import { Request, Response } from "express"
import Product from "../models/productModel";
export const searchBar = async(req:Request,res:Response)=>{
try {
    const {search,minPrice,maxPrice, sort, category} = req.query;
    const query:any = {};
    if(search){
        query.name ={
          $regex:search as string,
          $options:'i'   
        } };
    if(minPrice || maxPrice){ query.price = { }  };
    if(minPrice){query.price.$gte = Number(minPrice);};
    if(maxPrice){ query.price.$lte = Number(maxPrice);};
    let sortOption:any = { };
    if(sort === "low"){
     sortOption = { price: 1 };}
    if(sort === "high"){
    sortOption = { price: -1 };
    };
    if(category){
    query.category = category;
    }
    const products =  await Product.find(query).sort(sortOption);
    if(products.length === 0){
        res.status(404).json({message:"this product not found"})
    };
    res.json(products)
} catch (error) {
    console.log(error);
    
   res.status(500).json({message:"Error searching products"}) 
}
};
