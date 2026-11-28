import mongoose from "mongoose";

const imageSchema = new mongoose.Schema({
  originalName: {
    type: String,
  },
  fileName: {
    type: String,
  },
  mimetype: {
    type: String,
  },
  width: {
    type: Number,
  },
  height: {
    type: Number,
  },
  size: {
    type: Number,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  transformations: [
    {
      action: { type: String },
      fileName: { type: String, required: true }, 
      path: { type: String, required: true },
      width: { type: Number },
      height: { type: Number },
      mimetype: { type: String },
      size: { type: Number },
      createdAt: { type: Date, default: Date.now },
    },
  ],
},{timestamps:true});
imageSchema.index({ userId: 1, createdAt: -1 });
const Image = mongoose.model("Image", imageSchema);
export default Image;
