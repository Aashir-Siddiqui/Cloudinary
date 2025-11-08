import { Router } from "express";
import { MultipleLocal } from "../models/multipleLocal.js";
import { uploadFiles } from "../multer/multipleLocal.js";
import getDataUrl from "../bufferGenerator.js";
import cloudinary from "cloudinary";
import { MultipleCloud } from "../models/multipleCloud.js";
import multipleUploadFile from "../multer/multipleCloud.js";

const multipleUploads = Router();

multipleUploads.post("/local", uploadFiles, async (req, res) => {
  try {
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const filesPath = files.map((file) => file.path);
    await MultipleLocal.create({ files: filesPath });
    res.json({ message: "Files Uploaded Successfully.", paths: filesPath });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

multipleUploads.post("/cloud", multipleUploadFile, async (req, res) => {
  try {
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const fileUploadPromise = files.map(async (file) => {
      const fileBuffer = getDataUrl(file);
      const result = await cloudinary.v2.uploader.upload(fileBuffer.content);
      return {
        url: result.secure_url,
        id: result.public_id,
      };
    });

    const uploadedFiles = await Promise.all(fileUploadPromise);

    await MultipleCloud.create({ files: uploadedFiles });

    res.status(200).json({
      message: "Files Uploaded Successfully to Cloudinary.",
      files: uploadedFiles,
    });
  } catch (error) {
    console.error("Cloud Upload Error:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
});

multipleUploads.get("/local/all", async (req, res) => {
  try {
    const files = await MultipleLocal.find().sort({ createdAt: -1 });
    res.json(files);
  } catch (error) {
    console.error("Error fetching files:", error);
    res
      .status(500)
      .json({ message: "Error fetching files", error: error.message });
  }
});

multipleUploads.get("/cloud/all", async (req, res) => {
  try {
    const files = await MultipleCloud.find().sort({ createdAt: -1 });
    res.json(files);
  } catch (error) {
    console.error("Error fetching files:", error);
    res
      .status(500)
      .json({ message: "Error fetching files", error: error.message });
  }
});

export default multipleUploads;
