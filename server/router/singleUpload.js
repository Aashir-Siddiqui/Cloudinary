import { Router } from "express";
import { SingleLocal } from "../models/singleLocal.js";
import { SingleCloud } from "../models/singleCloud.js";
import { uploadFile } from "../multer/singleLocal.js";
import getDataUrl from "../bufferGenerator.js";
import cloudinary from "cloudinary";
import singleUploadFile from "../multer/singleCloud.js";

const singleUpload = Router();

singleUpload.post("/local", uploadFile, async (req, res) => {
  try {
    const file = req.file;
    await SingleLocal.create({
      file: file?.path,
    });
    res.json({ message: "File Uploaded Locally." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

singleUpload.post("/cloud", singleUploadFile, async (req, res) => {
  try {
    const file = req.file;
    const fileBuffer = getDataUrl(file);

    const cloud = await cloudinary.v2.uploader.upload(fileBuffer.content);

    await SingleCloud.create({
      file: {
        url: cloud.secure_url,
        id: cloud.public_id,
      },
    });

    res.json({
      message: "File Uploaded to Cloudinary.",
      url: cloud.secure_url,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

singleUpload.get("/local/all", async (req, res) => {
  try {
    const files = await SingleLocal.find().sort({ createdAt: -1 });
    res.json(files);
  } catch (error) {
    console.error("Error fetching files:", error);
    res
      .status(500)
      .json({ message: "Error fetching files", error: error.message });
  }
});

singleUpload.get("/cloud/all", async (req, res) => {
  try {
    const files = await SingleCloud.find().sort({ createdAt: -1 });
    res.json(files);
  } catch (error) {
    console.error("Error fetching files:", error);
    res
      .status(500)
      .json({ message: "Error fetching files", error: error.message });
  }
});

export default singleUpload;
