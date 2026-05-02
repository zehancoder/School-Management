import { body, validationResult } from "express-validator";

const validate = (req, res, next) => {
  const error = validationResult(req);
  if (error.isEmpty()) {
    return next();
  }
  res.status(400).json({
    error: error.array(),
  });
};
export const validateData = [
  body("name")
    .isString()
    .withMessage("Name is required")
    .isLength({ min: 3, max: 20 })
    .withMessage("Name should be min 3 character and max 20 character"),
  body("email").isEmail().withMessage("Email should be valid email address"),
  body("password").custom((value) => {
    if (value.length < 8) {
      throw new Error("Password should be atleast 8 character");
    }
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).+$/;
    if (!passwordRegex.test(value)) {
      throw new Error(
        "Password must include at least one uppercase letter (A–Z) and one number (0–9).",
      );
    }
    return true;
  }),
  validate,
];
