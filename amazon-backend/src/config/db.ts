import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async()=>{
  try{
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log('MOngoDB connected');
  }
  catch(error){
    console.error('DB connection error');
    process.exit(1)
  }
};
export default connectDB;




















// const connectDB = async()=>{
//     try{
//         await mongoose.connect(process.env.MONGO_URI as string)
//         console.log("");
//     }catch (error){
//         console.error("");
//         
//     }
// };
// export default connectDB;