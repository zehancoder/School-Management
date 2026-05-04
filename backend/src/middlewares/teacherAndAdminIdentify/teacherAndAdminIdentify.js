const teacherAndAdminIdentify = async (req, res, next) => {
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
  // token id securely identify
  if (!decode?.id) {
    return res.status(401).json({ message: "Invalid token" });
  }
  // find in teacher
  const teacher = await teacherModel.findById(decode.id);
  if (teacher) {
    req.teacher = teacher;
    next();
    return;
  }
  // find if admin
  const admin = await adminModel.findById(decode.id);
  if (admin) {
    req.admin = admin;
    next();
    return;
  }
};
export default teacherAndAdminIdentify;