import Student from "../model/Student.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import logger from "../config/logger.js";
import { uploadToCloudinary } from "../middleware/upload.js";

// get all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    logger.info("Fetched all students successfully");
    res.json(students);
  } catch (err) {
    logger.error(`Error fetching students: ${err.message}`);
    res.status(500).json({ message: err.message });
  }
};

// add a new student
export const createStudent = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }

    const student = await Student.create(data);
    res.status(201).json({
      message: "Student created successfully",
      student,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// post - add image to student
export const addStudent = async (req, res) => {
  try {
    let imageUrl = "";
    let imagePublicId = "";

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
    } else {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      password: await bcrypt.hash(req.body.password, 10),
      imageUrl,
      imagePublicId,
    });

    logger.info(`Student created successfully: ${student._id}`);
    return res.status(201).json({
      message: "Student created successfully",
      student,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// get student by id
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json(student);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// update student by id
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
    });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json(student);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// delete student by id
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    logger.info(`Student deleted successfully: ${student._id}`);
    return res.status(200).json({ message: "Student deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// register student
export const registerStudent = async (req, res, next) => {
  try {
    const hashPassword = await bcrypt.hash(req.body.password, 10);
    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      password: hashPassword,
      role: "admin",
    });

    logger.info(`Student registered successfully: ${student._id}`);
    return res.status(201).json({
      message: "Student registered successfully",
      student,
    });
  } catch (err) {
    next(err);
  }
};

// login student
export const loginStudent = async (req, res, next) => {
  try {
    const student = await Student.findOne({ email: req.body.email }).select("+password");
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const isMatch = await bcrypt.compare(req.body.password, student.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: student._id, role: student.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const isProduction = process.env.NODE_ENV === "production";
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    logger.info(`Student logged in successfully: ${student._id}`);
    return res.status(200).json({
      message: "Login successful",
      student,
    });
  } catch (error) {
    next(error);
  }
};

// get logged-in student profile
export const getProfile = async (req, res, next) => {
  try {
    const student = await Student.findById(req.user.id).select("-password");
    return res.json({
      success: true,
      student,
    });
  } catch (err) {
    next(err);
  }
};