import mongoose, { Document, Schema } from "mongoose";
const orderSchema = new Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" , require:true},
  products: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" ,require:true},
      quantity:Number,
      name:String,
      description:String,
      price:Number,
      image:String,
      itemTotalPrice:Number
    }
  ],
  totalPrice: Number,
  status: { type: String, default: "pending" }
});
export default mongoose.model("Order",orderSchema)