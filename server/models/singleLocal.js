import mongoose from "mongoose";

const singleFileSchema = new mongoose.Schema(
  {
    file: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const SingleLocal = mongoose.model("Singlefile", singleFileSchema);
