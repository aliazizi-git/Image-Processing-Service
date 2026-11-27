import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "username is required"],
    maxlength: [20, "max length is 20 characters"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "email is required"],
    trim: true,
    match: [/[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/, "invalid Email"],
  },
  password: {
    type: String,
    required: [true, "password is required"],
  },
  role:{
    type:String,
    enum:['user','admin','superAdmin'],
    default: 'user'
  },
},{timestamps:true});
const User = mongoose.model("User",userSchema)
export default User