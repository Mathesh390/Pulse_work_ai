import upload from "../middleware/upload.js";
import validateSchema from "../middleware/validateSchema.js";
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  registerStudent,
  loginStudent,
  getProfile
} from "../controller/studentController.js";
import askGemini from "../controller/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router = express.Router();

router.post("/login", loginStudent);
router.post("/register", registerStudent);
// //router.post("/", authMiddleware, roleMiddleware("admin"), upload.single("File"), validateSchema, createStudent);
// router.get("/", authMiddleware, roleMiddleware("admin", "student"), getStudents);
// router.get("/profile", authMiddleware, roleMiddleware("admin", "student"), getProfile);
router.get("/profile", authMiddleware, roleMiddleware("admin", "student"), getProfile);
router.post("/ai", aiRateLimiter, askGemini);
// router.get("/:id", authMiddleware, roleMiddleware("admin", "student"), getStudentById);
// router.put("/:id", authMiddleware, roleMiddleware("admin"), validateSchema, updateStudent);
// router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteStudent);

router.post("/",createStudent);
router.get("/", getStudents);
router.put("/:id",updateStudent);
router.delete("/:id",deleteStudent);
router.get("/:id",getStudentById);

export default router;