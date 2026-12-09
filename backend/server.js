import dns from "dns";
import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";
import { createServer } from "node:http";
import { Server } from "socket.io";

dotenv.config();

dns.setDefaultResultOrder("ipv4first");

const PORT = process.env.PORT;

// Create HTTP server
const httpServer = createServer(app);

// Attach Socket.IO to HTTP server
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true,
  },
});
io.use(socketAuth); // Use the socketAuth middleware for authentication

io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

async function startServer() {
  try {
    await connectDB();

    httpServer.listen(PORT,"0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
}

startServer();