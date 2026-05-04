import studentRegisterModel from "../../../models/students/auth/auth.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
// student register controller
export const studentRegisterController = async (req, res) => {
  try {
    const {
      email,
      name,
      password,
      roll,
      className,
      contact,
      profilePicture,
      guardianContact,
    } = req.body;

    // find already register student with same email
    const isEmailExist = await studentRegisterModel.findOne({ email });
    if (isEmailExist) {
      return res.status(409).json({
        message: "User already exist with this Email",
      });
    }

    // find student with same roll number
    const isStudentExistWithSameRoll = await studentRegisterModel.findOne({
      roll,
    });
    if (isStudentExistWithSameRoll) {
      return res.status(409).json({
        message: "This student is already exist with  this roll  number",
      });
    }

    // password hashing
    const hashPassword = await bcrypt.hash(password, 10);

    // create new student
    const newStudent = await studentRegisterModel.create({
      email,
      name,
      password: hashPassword,
      roll,
      contact,
      class: className,
      profileImg: profilePicture,
      guardianContact,
    });
    const token = jwt.sign({ id: newStudent._id }, process.env.JWT_SECRET);
    res.cookie("token", token);
    // sent data in response
    res.status(201).json({
      message: "Successfully register as a student",
      success: true,
      newStudent,
      token,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};

// student login controller
export const studentLoginController = async (req, res) => {
  const { email, password, name } = req.body;
  const student = await studentRegisterModel.findOne({ email });
  if (!student) {
    return res.status(400).json({
      message: "Invalid Creadiantail",
    });
  }
  const isPasswordMatch = await bcrypt.compare(password, student.password);
  if (!isPasswordMatch) {
    return res.status(400).json({
      message: "Invalid Creadential",
    });
  }
  const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET);
  // remove password from student
  const studentObj = student.toObject();
  delete studentObj.password;
  // set cookie
  res.cookie("token", token);
  res.status(200).json({
    message: "Successfuly login as a student",
    success: true,
    studentObj,
    token,
  });
};

// student get me api
export const studentGetMeController = async (req, res) => {};
