import mongoose from "mongoose";
const teacherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Teacher name is must be required"],
    unique: [true, "Name should be unique"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: [true, "Email should be unique"],
  },
  password: {
    type: String,
    required: [true, "password is required"],
  },
  contact: {
    type: String,
  },
  profileImg: {
    type: String,
    default: "",
  },
});
const teacherModel = mongoose.model("Teachers", teacherSchema);
export default teacherModel;