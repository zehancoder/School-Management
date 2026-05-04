import mongoose from "mongoose";
const adminSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Admin name is required"],
  },
  email: {
    type: String,
    required: [true, "Admin email is required"],
    unique: [true, "Email is must be unique"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
  },
  contact: {
    type: String,
  },
  profileImg: {
    type: String,
    default: "",
  },
});
const adminModel = mongoose.model("Admin", adminSchema);
export default adminModel;
