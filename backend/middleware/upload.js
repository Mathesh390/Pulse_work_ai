import path from 'path';
import multer from 'multer';
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";


const storage = multer.memoryStorage();



const fileFilter = (req, file, cb) => {
  const allowedFileTypes = ['.jpeg', '.jpg', '.png', '.gif', '.pdf'];
  if(allowedFileTypes.includes(path.extname(file.originalname).toLowerCase())) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG and GIF file are allowed.'), false);
  }
}

const upload = multer({ 
  storage:storage,
  fileFilter: fileFilter,
  limits: { fileSize: 1024 * 1024 * 5 } // 5MB limit
});
export const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "students",
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
};

export default upload;