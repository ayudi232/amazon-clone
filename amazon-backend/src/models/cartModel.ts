import mongoose, { Document, Schema } from "mongoose";
interface ICart extends Document {
  user: mongoose.Types.ObjectId;
  products: {
    product: mongoose.Types.ObjectId;
    quantity: number;
  }[];
}
const cartSchema = new mongoose.Schema<ICart>({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    products:[{
        product:{
            type:mongoose.Types.ObjectId,
            ref:"Product",
             required:true
        },
        quantity: {
        type: Number,
       default: 1,
         },
}]
},{timestamps:true});
export default mongoose.model("Cart",cartSchema);
 