import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name:String,email:String,phone:String,password: String || Number,
  role: {
  type:String,
  enum: ['user', 'admin'],
  default: 'user'
}
});
const User = mongoose.model("User",userSchema);
export default User;
















// const userSchema = new mongoose.Schema({
//     name:String,
//     email:String,
//     password:Number,
// });
// const User = mongoose.model("User", userSchema);
// export default User;