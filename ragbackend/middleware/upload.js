import multer from "multer";

const storage = multer.memoryStorage();

const upload = multer({ storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // Limit file size to 5MB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("application/pdf")){cb(null, true);} 
        else{cb(new Error("Only PDF files are allowed"));}
    }
})

export default upload;