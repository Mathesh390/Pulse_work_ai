import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import studentRoutes from "./route/studentRouter.js";
import errorHandler from "./middleware/errorHandler.js";

const normalizeOrigin = (origin) => {
  if (!origin || typeof origin !== "string") return null;
  return origin.trim().replace(/\/+$/, "");
};

const envOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map(normalizeOrigin)
  .filter(Boolean);

export const allowedOrigins = Array.from(
  new Set(
    [
      "http://localhost:5173",
      "http://localhost:5174",
      "https://pulse-work-ai-omega.vercel.app",
      "https://pulse-work-ai-git-main-mathesh390.vercel.app",
      ...envOrigins,
    ]
      .map(normalizeOrigin)
      .filter(Boolean)
  )
);

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser requests (curl, Postman, server-to-server) with no Origin header
      if (!origin) return callback(null, true);

      const cleanOrigin = normalizeOrigin(origin);
      if (allowedOrigins.includes(cleanOrigin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

app.use("/api/students", studentRoutes);

app.get("/api/student", (req, res) => {
  res.json({ message: "Student API Route" });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running",
  });
});

app.use(errorHandler);

export default app;