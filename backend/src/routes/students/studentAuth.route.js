import express from "express";
import {
  studentLoginController,
  studentRegisterController,
} from "../../controllers/student/auth/studentAuth.controller.js";
import { validateData } from "../../validation/auth/auth.validation.js";
const studentAuthRouter = express.Router();

studentAuthRouter.post(
  "/students/register",
  validateData,
  studentRegisterController,
);
studentAuthRouter.post("/students/login", validateData, studentLoginController);
export default studentAuthRouter;
