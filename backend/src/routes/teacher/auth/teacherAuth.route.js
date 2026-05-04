import express from 'express';
import { getAllTeacherController } from '../../../controllers/teacher/teacher.controller.js';
const teacherRouter = express.Router();

// create new teacher
teacherRouter.get("/teachers", getAllTeacherController);


// get all teacher


export default teacherRouter;