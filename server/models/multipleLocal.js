import mongoose from "mongoose";

const multipleFileSchema = new mongoose.Schema(
  {
    files: {
      type: [String],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const MultipleLocal = mongoose.model(
  "Multiplefiles",
  multipleFileSchema
);
