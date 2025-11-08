import multer from "multer";

const storage = multer.memoryStorage();

const singleUploadFile = multer({ storage }).single("file");

export default singleUploadFile;
