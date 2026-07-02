import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import session from 'express-session';
import connectDB from "./config/db";
import User from "./models/userModel";
import { changePassword, deleteUser, getOneUser, getUser, loginUser, logoutUser, registerUser, updateUser } from "./controllers/userController";
import { json } from "node:stream/consumers";
import { authUser, isAdmin } from "./middleWare/authMiddleware";
import { createProduct, deleteProduct, getAllProduct, getOneProduct, updateProduct } from "./controllers/productController";
import { addToCart, decreaseQuantity, getCart, increaseQuantity, removeProduct } from "./controllers/cartController";
import { allOrders, getOneOrder, getSingleOrder, getUserOrder, order, updateStatus } from "./controllers/orderController";
import { searchBar } from "./controllers/searchController";
dotenv.config();
connectDB()

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
// app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.get('/api/getAllUser',authUser,isAdmin,getUser);
app.get('/api/getOneUser/:id',authUser,isAdmin,getOneUser);
app.post('/api/register',registerUser);
app.patch('/api/updateUser/:id',authUser,updateUser);
app.delete('/api/deleteUser/:id',authUser,deleteUser);
app.post('/api/auth/login',loginUser);
app.get('/api/profile',authUser,(req,res)=>{console.log(req.user);
 res.json(req.user)});
 app.patch("/api/changePassword", authUser, changePassword);
app.post('/api/auth/logOut',authUser,logoutUser);
app.post('/api/addProduct',authUser,isAdmin,createProduct);
app.get('/api/getAllProduct',getAllProduct);
app.get('/api/getOneProduct/:id',getOneProduct);
app.patch('/api/updateProduct/:id',authUser,isAdmin,updateProduct);
app.delete('/api/deleteProduct/:id',authUser,isAdmin,deleteProduct);
app.post('/api/cart/add', authUser, addToCart);
app.get('/api/getCart',authUser,getCart);
app.delete('/api/removeCartProduct/:productId',authUser,removeProduct);
app.patch("/api/cart/increase/:productId",authUser,increaseQuantity);
app.patch("/api/cart/decrease/:productId", authUser,decreaseQuantity);
app.post('/api/order',authUser, order);
app.get('/api/getUserOrder',authUser,getUserOrder);
app.get('/api/getOneOrder/:id',authUser,getOneOrder);
app.get('/api/allOrders',authUser,isAdmin,allOrders);
app.get('/api/oneOrder/:id',authUser,isAdmin,getSingleOrder);
app.patch('/api/updateStatus/:id',authUser,isAdmin,updateStatus);
app.get('/api/search',searchBar);
const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{console.log(`server runing on port ${PORT}`);});