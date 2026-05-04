import mongoose from "mongoose";
const announceSchema = new mongoose.Schema({
  announceFor: {
    type: String,
    required: [true, "Please set announce for"],
    enum: ["11", "12"],
  },
  announceTitle: {
    type: String,
    required: [true, "Announce Title is required"],
  },
  announceDescription: {
    type: String,
    required: [true, "Announce Description is required"],
  },
  announceCreator: {
    type: String,
    required: [true, "Announcement creator like teacher/admin is required"],
  },
  announceCreatorName: {
    type: String,
    required: [true, "Announcement create name is required"],
  },
  attatchment: {
    type: String,
  }
});
const announceModel = mongoose.model("Announcement", announceSchema);
export default announceModel;
