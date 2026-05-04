import jwt from "jsonwebtoken";
import studentRegisterModel from "../../models/students/auth/auth.model.js";
const studentIdentify = async (req, res, next) => {
  const token = req.cookies.token;
  let decode;
  try {
    decode = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    res.status(400).json({ message: "Invalid creandential!" });
  }
  const student = await studentRegisterModel.findById(decode.id);
  if (!student) {
    return res.status(400).json({
      message: "Student not found",
    });
  }
  req.student = student;
  next();
};
export default studentIdentify;
