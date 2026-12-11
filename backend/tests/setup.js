import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Connect to MongoDB test database
export const connectTestDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error("MONGO_URI is missing");
  }

  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 20000,
    });
  }

  console.log("Test database connected");
};

// Clear test data before each test
export const clearTestDB = async () => {
  const collections = mongoose.connection.collections;
  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
};

// Disconnect after all tests
export const closeTestDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  console.log("Test database disconnected");
};