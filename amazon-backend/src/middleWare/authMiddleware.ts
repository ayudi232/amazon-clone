import { NextFunction, Request, Response } from 'express';
import  User from '../models/userModel';
import jwt from "jsonwebtoken";
export const authUser = async(req:Request,res:Response,next:NextFunction)=>{
   try{
    const token = req.cookies.jwt;
    if(!token){
      return res.status(401).send({ message: "Unauthenticated user" });
    };
    const claims:any = jwt.verify(token,'secret');
    if(!claims){
      return res.status(401).send({ message: "Invalid token" });
    };
    const user = await User.findById(claims._id);
    if(!user){
        return res.status(401).send({message:"user not found"})
    };
    req.user = user;
    next()
   }
    catch(error){
    return res.status(401).send({message:"unauthenticated user error"})
 }
  
};
export const isAdmin = async(req:any,res:any,next:any)=>{
 if(req.user.role !== 'admin'){
  return res.status(403).json({ message: 'Access denied (admin only)' });
 }
 next()
};