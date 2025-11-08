import multer from "multer";

const storage = multer.memoryStorage();

const multipleUploadFile = multer({ storage }).array("files", 10);

export default multipleUploadFile;
