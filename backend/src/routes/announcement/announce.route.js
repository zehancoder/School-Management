import express from "express";
import {
  announcementController,
  getAllAnnouncementController,
} from "../../controllers/announcement/announcement.controller.js";
import studentIdentify from "../../middlewares/identifyUser/studentIdentify.js";
import teacherIdentify from "../../middlewares/identifyUser/teacherIdentify.js";
const announceRouter = express.Router();

// crate new annouce
announceRouter.post(
  "/students/announcements",
  announcementController,
);

// get all announce depend on class
announceRouter.get(
  "/students/announcements/:class",
  studentIdentify,
  getAllAnnouncementController,
);
export default announceRouter;
