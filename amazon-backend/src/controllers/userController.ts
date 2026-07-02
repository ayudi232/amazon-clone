import User from "../models/userModel";
import { Request, Response } from "express";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
export const getUser = async (req: Request, res: Response) => {
  try {
    const query: any = {};
    const { search } = req.query;

    if (search) {
      query.name = {
        $regex: search,
        $options: "i",
      };
    }

    const findAllUser = await User.find(query);

    res.json(findAllUser);
  } catch (error) {
    console.error(error);
    res.status(400).json({
      message: "user data not found",
    });
  }
};
export const getOneUser = async(req:Request,res:Response)=>{
    try{
        const _id =  req.params.id;
        const  getOne = await User.findById(_id);
        if(!getOne){
            return res.status(400).json({message:`user not found with this ${_id}`})
        }
        res.json(getOne)
    }
    catch(error){
    console.error(error);
    res.status(400).json({message:"user data not found"})}
};
export const registerUser = async(req:Request,res:Response)=>{
    try{
        const user = await User.findOne({email:req.body.email});
        if(user){
         return res.status(404).send({message:"this user is already exist"})
        }
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(req.body.password,salt)
         const newUser = new User({
            name:req.body.name,
            email:req.body.email,
            phone:req.body.phone,
            role:req.body.role,
            password:hashedPassword
         });
         const result = await newUser.save();
         const { password, ...data} = result.toJSON()
         
         res.json(data);
    }catch(error){
        return res.status(401).send({message:'register failed'})
    }
};
export const updateUser = async(req:Request,res:Response)=>{
    try{
        const _id = req.params.id;
        if (
  req.user.role !== "admin" &&
  req.user._id.toString() !== req.params.id
) {
  return res.status(403).json({
    message: "Access denied"
  });
}
        const updateOne = await User.findByIdAndUpdate(_id,
          req.body,
        {new:true})
       if(!updateOne){
       return res.status(404).json({message:`their is no user with this id ${_id}`});
       }
        res.json(updateOne);
    }catch(error){
       res.status(400).json({message:"Error updating user data"}) 
    }
};
export const deleteUser = async(req:Request,res:Response)=>{
    try{
        const _id = req.params.id;
        if (
  req.user.role !== "admin" &&
  req.user._id.toString() !== req.params.id
) {
  return res.status(403).json({
    message: "Access denied"
  });
}
        const deleteOne = await User.findByIdAndDelete(_id);
        if(!deleteOne){
         return   res.status(500).json({message:`their is no user with this id ${_id}`})
        }
        res.json({ message: "User deleted" });
    }catch(error){
       res.status(404).json({message:"Error deleting user data"}) 
    }
};

export const loginUser = async(req:Request,res:Response)=>{
    try{
        const checkEmail = await User.findOne({email:req.body.email});
        if(!checkEmail){
            return res.status(404).send({message:"User not found"})
        };
        if(!await bcryptjs.compare(req.body.password,checkEmail.password as string)){
        return res.status(400).send({message:"Invalid credentials"})
        };
        const token = jwt.sign({_id:checkEmail._id},'secret');
        res.cookie('jwt',token,{httpOnly:true,maxAge:24*60*60*1000});
        res.send({  message: "login success",
  user: {
    _id: checkEmail._id,
    role: checkEmail.role,
    email: checkEmail.email,
    name:checkEmail.name
  }});
    }catch(error){
        res.status(402).send({message:"error happend when loging"})
    }
};
export const logoutUser = (req: Request, res: Response) => {
  res.clearCookie("jwt");
  res.json({ message: "Logged out successfully" });
};
export const changePassword = async (req: Request, res: Response) => {
  try {
    const userId = req.user._id;
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // check current password
    const isMatch = await bcryptjs.compare(
      currentPassword,
      user.password as string
    );

    if (!isMatch) {
      return res.status(400).json({ message: "Current password is wrong" });
    }

    // hash new password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(newPassword, salt);

    user.password = hashedPassword;

    await user.save();

    res.json({ message: "Password updated successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
// export  const createUser = async(req:Request,res:Response)=>{
//         try{
//         const addUser = new User({
//             name:req.body.name,
//             phone:req.body.phone,
//             email:req.body.email,
//             password:req.body.password
//         });
//         await addUser.save();
//         res.json(addUser);
//     }catch(error){
//         console.error(error);
//         res.status(404).json({message:"Error inserting user data"})
//     };
// };
