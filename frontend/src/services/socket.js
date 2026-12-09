import {io} from "socket.io-client";
const socket = io(import.meta.env.VITE_SOCKET_URL, {
  withCredentials: true,});
  socket.on("connect", () => {
      console.log("Connected to server with ID:", socket.id);
    });
  
    socket.on("connect_error", (error) => {
      console.error("Connection error:", error.message);
    });
    
export default socket;