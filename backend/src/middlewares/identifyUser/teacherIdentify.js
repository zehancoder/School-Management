import jwt from "jsonwebtoken";
import teacherModel from "../../models/teacher/teacher.model.js";
const teacherIdentify = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(400).json({
      message: "Invalid Creadential",
    });
  }
  let decode;
  try {
    decode = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
  const teacher = await teacherModel.findById(decode.id);
  if (!teacher) {
    res.status(404).json({
      message: "This teacher does not exist",
    });
  }
  req.teacher = teacher;
  next();
};
export default teacherIdentify;
