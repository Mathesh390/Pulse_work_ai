import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import studentRoutes from "./route/studentRouter.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

app.use("/api/students", studentRoutes);
app.get('/api/student',(req,res)=>{
    res.json({message:"Student API Route"})
});
app.get("/health", (req, res) => {
  res.status(200).json({ 
    success: true,
    message: "Backend is running" });
})
app.use(errorHandler);

export default app;