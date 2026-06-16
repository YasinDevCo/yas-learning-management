import mongoose from "mongoose";

export const connectDB = async () => {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in .env file");
  }

  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("✅ MongoDB connected successfully!");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw error;
  }
};