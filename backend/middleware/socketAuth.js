import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try{
        const cookieHeader = socket.handshake.headers.cookie;
        const token = cookieHeader?.split(';').find(cookie => cookie.trim().startsWith('token='))?.split('=')[1];
        if (!token) {
            const error = new Error("Authentication token not found");
            error.statusCode = 401;
            return next(error);
        }
        const decoded = jwt.verify(decodeURIComponent(token), process.env.JWT_SECRET);
        socket.user = decoded; // Attach user info to socket object
        next();
    }catch (error) {
        
        next(new Error ("invalid or expired token"));
    }
}
export default socketAuth;