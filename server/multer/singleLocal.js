import multer from "multer";

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "./uploads");
  },
  filename(req, file, cb) {
    const timestamp = Date.now();
    const extname = file.originalname.split(".").pop();
    const filename = `${timestamp}.${extname}`;
    cb(null, filename);
  },
});

export const uploadFile = multer({ storage }).single("file");
