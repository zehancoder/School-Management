import mongoose from "mongoose";
const registerSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, "email must be unique"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    name: {
      type: String,
      required: [true, "name is required"],
    },
    roll: {
      type: Number,
      required: [true, "roll is must be required"],
      unique: [true, "Roll number is must be unique"]
    },
    class: {
      type: String,
      required: [],
      enum: [11, 12],
    },
    contact: {
      type: String,
    },
    profileImg: {
      type: String,
      default: "/image/studentDefault.png",
    },
    guardianContact: {
      type: String,
    },
  },
  { timestamps: true },
);

const studentRegisterModel = mongoose.model("Student Auth", registerSchema);
export default studentRegisterModel;
