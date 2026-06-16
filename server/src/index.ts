import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { connectDB } from "./db";

import courseRoutes from "./routes/courseRoutes";
import userClerkRoutes from "./routes/userClerkRoutes";
import {
  clerkMiddleware,
  createClerkClient,
  requireAuth,
} from "@clerk/express";
import transactionRoutes from "./routes/transactionRoutes";

//------------- active .env ---------------
dotenv.config();

const isProduction = process.env.NODE_ENV === "production";
if (isProduction) console.log("Running in production mode ✅");

//------------- Clerk ------------------------------
export const clerkClient = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY as string,
});

//------------- build express sever ----------------
const app = express();

//---------------- Middleware setup -----------------
app.use(express.json()); //read JSON bodies and makes them available under req.body
app.use(express.urlencoded({ extended: false })); // read URL-encoded bodies (from HTML forms) and makes them available under req.body

// Security middleware
app.use(
  helmet({
    crossOriginEmbedderPolicy: { policy: "credentialless" },
  }),
);

app.use(morgan(isProduction ? "combined" : "dev"));

// controll api and how have access
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  }),
);

// Clerk middleware: enables authentication, session management, and protects routes
app.use(clerkMiddleware());

//---------------- routes -------------------
//TODO:requireAuth(),
app.use("/courses", courseRoutes);

app.use("/users/clerk", userClerkRoutes);
app.use("/transactions", transactionRoutes);

//----------------- start server ---------------------
const PORT = process.env.PORT;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
