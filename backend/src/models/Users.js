import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  avatar: {
    type: String,
    default: "",
  },
  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user",
  },
 accountStatus : {
  type :String,
  enum : ['active','inactive'],
  default : 'active'
 },
},{timestamps: true});

export default mongoose.model("User", userSchema);


