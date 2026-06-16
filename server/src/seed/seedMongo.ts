// src/seed.ts

import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import fs from "fs";
import Course from "../models/courseModel";
import Transaction from "../models/transactionModel";
import UserCourseProgress from "../models/userCourseProgressModel";

// مدل‌ها


dotenv.config();

async function connectDB() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in .env file");
  }

  await mongoose.connect(process.env.DATABASE_URL);
  console.log("✅ Connected to MongoDB successfully");
}

async function clearDatabase() {
  console.log("🗑️  Clearing old data...");
  await Promise.all([
    Course.deleteMany({}),
    Transaction.deleteMany({}),
    UserCourseProgress.deleteMany({}),
  ]);
  console.log("✅ Database cleared");
}

async function seedCourses() {
  const filePath = path.join(__dirname, "data", "courses.json");

  if (!fs.existsSync(filePath)) {
    console.warn("⚠️  courses.json not found – skipping courses seed");
    return;
  }

  const rawData = fs.readFileSync(filePath, "utf-8");
  const courses = JSON.parse(rawData);

  if (!Array.isArray(courses) || courses.length === 0) {
    console.warn("⚠️  No courses data to seed");
    return;
  }

  const inserted = await Course.insertMany(courses);
  console.log(`📚 ${inserted.length} courses seeded successfully`);
}

async function seedOtherModels() {
  // اگر بعداً فایل‌های transaction.json یا userCourseProgress.json داشتی، اینجا اضافه کن

  // مثال:
  // const transactionsPath = path.join(__dirname, "data", "transactions.json");
  // if (fs.existsSync(transactionsPath)) {
  //   const transactions = JSON.parse(fs.readFileSync(transactionsPath, "utf-8"));
  //   await Transaction.insertMany(transactions);
  //   console.log(`💸 ${transactions.length} transactions seeded`);
  // }

  // همین‌طور برای progress
}

async function main() {
  try {
    await connectDB();
    await clearDatabase();
    await seedCourses();
    await seedOtherModels();

    console.log("🎉 All seeding completed successfully!");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

// اجرا وقتی مستقیم ران می‌شه (مثل node src/seed.ts یا npm run seed)
if (require.main === module) {
  main();
}

export default main;