import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import studentRoutes from "./route/studentRouter.js";
import errorHandler from "./middleware/errorHandler.js";

export const allowedOrigins = [
  "http://localhost:5173",
  "https://pulse-work-ai-omega.vercel.app",
  process.env.CLIENT_URL,
].filter(Boolean);

const app = express();
app.use(cors({ origin: allowedOrigins, credentials: true }));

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