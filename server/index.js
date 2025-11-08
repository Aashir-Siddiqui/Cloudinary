import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import singleUpload from "./router/singleUpload.js";
import multipleUploads from "./router/multipleUploads.js";
import cloudinary from "cloudinary";
import cors from "cors";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API,
  api_secret: process.env.CLOUD_SECRET,
});

const app = express();
app.use(cors());

app.use("/api/single", singleUpload);
app.use("/api/multiple", multipleUploads);
app.use("/uploads", express.static("uploads"));

const PORT = 3000;
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listen on post:3000`);
    });
  })
  .catch((err) => {
    console.log("Failed To Connecte To MongoDB", err);
  });
