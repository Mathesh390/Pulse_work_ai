import express from "express";
import { uploadDocument, askQuestion } from "../controllers/documentController.js";
import upload from "../middleware/upload.js";

const router = express.Router()

router.use((req,res,next) => {
    req.userId = "user_001"
    next()})

router.post("/upload",upload.single("file"),uploadDocument)
router.post("/ask",askQuestion)

export default router