import adminModel from "../../models/admin/admin.model.js";
import announceModel from "../../models/announcement/announcement.model.js";

// create new announcement
export const announcementController = async (req, res) => {
  const {
    announceTitle,
    announceDescription,
    announceFor,
    announceCreator,
    announceCreatorName,
    attatchment,
  } = req.body;
  
};

// get all announecment controller
export const getAllAnnouncementController = async (req, res) => {
  // here also I check if not student we don't sent data
  // also access announce data if teacher and admin
  const student = req.student;
  const announceItem = await announceModel.find();
  return res.status(200).json({
    message: "Successfuly fetch all announcement",
    success: true,
    announceItem,
  });
};
