import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import studentRoutes from "./route/studentRouter.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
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
app.use(errorHandler);

export default app;