import mongoose from "mongoose";

const multipleCloudFileSchema = new mongoose.Schema(
  {
    files: [
      {
        url: String,
        id: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const MultipleCloud = mongoose.model(
  "MultiplecloudFiles",
  multipleCloudFileSchema
);
