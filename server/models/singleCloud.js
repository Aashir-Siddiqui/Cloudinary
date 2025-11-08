import mongoose from "mongoose";

const singleCloudFileSchema = new mongoose.Schema(
  {
    file: {
      url: String,
      id: String,
    },
  },
  {
    timestamps: true,
  }
);

export const SingleCloud = mongoose.model(
  "SinglecloudFile",
  singleCloudFileSchema
);
