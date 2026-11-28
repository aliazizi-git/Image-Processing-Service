import multer from "multer";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto"; 
import { HandleERROR } from "vanta-api";

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/jpg",
]);

const maxFileSize = 10 * 1024 * 1024;

const uploadDirectory = path.join(import.meta.dirname, "../uploads/originals");

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },
  filename: (req, file, cb) => {
    const uniqueFileName = `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`;
    cb(null, uniqueFileName);
  },
});

const fileFilter = (req, file, cb) => {
  if (!allowedMimeTypes.has(file.mimetype)) {
    return cb(
      new HandleERROR("Only JPEG, PNG, and WebP images are allowed!", 400),
      false
    );
  }
  cb(null, true);
};

const uploadConfig = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: maxFileSize,
  },
});

export default uploadConfig;